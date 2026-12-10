import * as THREE from 'three';
import { Block, BLOCKS } from '../shared/blocks.js';
import type { BlockId } from '../shared/blocks.js';
import { AVENUE, isInsideWorld, readVoxel, WORLD_DEPTH, WORLD_HEIGHT, WORLD_WIDTH } from '../shared/tokyoWorld.js';

const GRID_X = WORLD_WIDTH >> 1;
const GRID_Y = WORLD_HEIGHT >> 1;
const GRID_Z = WORLD_DEPTH >> 1;
const CELL_COUNT = GRID_X * GRID_Y * GRID_Z;
const BOUNCE_STEPS = [1, 1, 2, 1, 2] as const;
const BOUNCE_REACH = BOUNCE_STEPS.reduce<number>((total, step) => total + step, 0);
const EDIT_RADIUS = 2 * BOUNCE_REACH;

type Bounds = readonly [x0: number, x1: number, y0: number, y1: number, z0: number, z1: number];

function emissionOf(block: BlockId): readonly [number, number, number] | null {
  switch (block) {
    case Block.NeonPink: return [1.45, 0.24, 0.92];
    case Block.NeonCyan: return [0.16, 1.18, 1.42];
    case Block.NeonGold: return [1.35, 0.88, 0.22];
    case Block.NeonEmerald: return [0.18, 1.24, 0.72];
    case Block.LanternRed: return [1.48, 0.42, 0.14];
    case Block.WarmWindow:
    case Block.ShojiWall: return [0.85, 0.58, 0.26];
    case Block.CoolWindow: return [0.42, 0.62, 0.88];
    default: return null;
  }
}

function cellIndex(gx: number, gy: number, gz: number): number {
  return gx + GRID_X * (gz + GRID_Z * gy);
}

/**
 * Downsampled 2x 3D RGB light propagation & sky-visibility field for bounce GI and puddle neon reflections.
 */
export class VoxelLightField {
  readonly data = new Uint8Array(CELL_COUNT * 4);
  readonly texture: THREE.Data3DTexture;
  private readonly solidity = new Float32Array(CELL_COUNT);
  private readonly emission = new Float32Array(CELL_COUNT * 3);
  private readonly rgbA = new Float32Array(CELL_COUNT * 3);
  private readonly rgbB = new Float32Array(CELL_COUNT * 3);
  private readonly skyA = new Float32Array(CELL_COUNT);
  private readonly skyB = new Float32Array(CELL_COUNT);

  constructor(world: Uint8Array) {
    // The packed array advances along X, then Z, then Y.
    this.texture = new THREE.Data3DTexture(this.data, GRID_X, GRID_Z, GRID_Y);
    this.texture.format = THREE.RGBAFormat;
    this.texture.type = THREE.UnsignedByteType;
    this.texture.minFilter = THREE.LinearFilter;
    this.texture.magFilter = THREE.LinearFilter;
    this.texture.wrapS = THREE.ClampToEdgeWrapping;
    this.texture.wrapT = THREE.ClampToEdgeWrapping;
    this.texture.wrapR = THREE.ClampToEdgeWrapping;
    this.texture.generateMipmaps = false;
    this.rebuild(world);
  }

  rebuild(world: Uint8Array): void {
    this.computeBounds(world, [0, GRID_X - 1, 0, GRID_Y - 1, 0, GRID_Z - 1], 0);
  }

  updateRegion(world: Uint8Array, wx: number, wy: number, wz: number): void {
    const gx = Math.floor(wx / 2);
    const gy = Math.floor(wy / 2);
    const gz = Math.floor(wz / 2);
    // Recompute the affected cells with a halo wide enough to reproduce a full rebuild.
    this.computeBounds(world, [
      Math.max(0, gx - EDIT_RADIUS), Math.min(GRID_X - 1, gx + EDIT_RADIUS),
      Math.max(0, gy - EDIT_RADIUS), Math.min(GRID_Y - 1, gy + EDIT_RADIUS),
      Math.max(0, gz - EDIT_RADIUS), Math.min(GRID_Z - 1, gz + EDIT_RADIUS),
    ], BOUNCE_REACH);
  }

  private computeBounds(
    world: Uint8Array,
    bounds: Bounds,
    halo: number,
  ): void {
    const [x0, x1, y0, y1, z0, z1] = bounds;
    // Seed cell solidity and colored emitters in the region
    for (let gy = y0; gy <= y1; gy++) {
      const wyBase = gy * 2;
      for (let gz = z0; gz <= z1; gz++) {
        const wzBase = gz * 2;
        for (let gx = x0; gx <= x1; gx++) {
          const wxBase = gx * 2;
          let solidCount = 0;
          let sr = 0;
          let sg = 0;
          let sb = 0;
          for (let dy = 0; dy < 2; dy++) {
            for (let dz = 0; dz < 2; dz++) {
              for (let dx = 0; dx < 2; dx++) {
                const wx = wxBase + dx;
                const wy = wyBase + dy;
                const wz = wzBase + dz;
                if (!isInsideWorld(wx, wy, wz)) continue;
                const block = readVoxel(world, wx, wy, wz);
                if (block === Block.Air) continue;
                if (wy === 2 && block === Block.Concrete && readVoxel(world, wx, 1, wz) === Block.SidewalkTile) {
                  const dx = wx === AVENUE.min - 1 ? 1 : wx === AVENUE.max + 1 ? -1 : 0;
                  const dz = wz === AVENUE.min - 1 ? 1 : wz === AVENUE.max + 1 ? -1 : 0;
                  if ((dx || dz) && readVoxel(world, wx, 3, wz) === Block.DarkSteel
                    && readVoxel(world, wx + 2 * dx, 6, wz + 2 * dz) === Block.NeonGold) {
                    // Downward spill under the existing sodium fixture, reinforced at the curb.
                    sr += 0.44;
                    sg += 0.25;
                    sb += 0.075;
                  }
                }
                const def = BLOCKS[block];
                if (!def.transparent && !def.emissive && block !== Block.TrackRail) solidCount++;
                const emit = emissionOf(block);
                if (emit) {
                  sr += emit[0];
                  sg += emit[1];
                  sb += emit[2];
                }
              }
            }
          }
          const idx = cellIndex(gx, gy, gz);
          this.solidity[idx] = solidCount / 8;
          const scale = Math.min(0.44, 2.6 / Math.max(sr, sg, sb));
          const rgb = idx * 3;
          this.rgbA[rgb] = this.emission[rgb] = sr * scale;
          this.rgbA[rgb + 1] = this.emission[rgb + 1] = sg * scale;
          this.rgbA[rgb + 2] = this.emission[rgb + 2] = sb * scale;
        }
      }
    }

    // Downward sky-visibility pass over full column height in [x0..x1, z0..z1]
    for (let gz = z0; gz <= z1; gz++) {
      for (let gx = x0; gx <= x1; gx++) {
        let sky = 1.0;
        for (let gy = GRID_Y - 1; gy >= 0; gy--) {
          const idx = cellIndex(gx, gy, gz);
          const occ = this.solidity[idx];
          sky *= 1.0 - occ * 0.44;
          this.skyA[idx] = Math.max(0.16, sky);
        }
      }
    }

    // Smooth and repack entire columns so a roof edit updates the street below it.
    this.diffuseScalarX(this.skyA, this.skyB, x0, x1, 0, GRID_Y - 1, z0, z1, 0.28);
    this.diffuseScalarZ(this.skyB, this.skyA, x0, x1, 0, GRID_Y - 1, z0, z1, 0.28);

    let rgb = this.rgbA;
    let scratch = this.rgbB;
    for (const step of BOUNCE_STEPS) {
      this.diffuseRgbPass(rgb, scratch, bounds, step);
      [rgb, scratch] = [scratch, rgb];
    }

    const packX0 = x0 === 0 ? x0 : x0 + halo;
    const packX1 = x1 === GRID_X - 1 ? x1 : x1 - halo;
    const packY0 = y0 === 0 ? y0 : y0 + halo;
    const packY1 = y1 === GRID_Y - 1 ? y1 : y1 - halo;
    const packZ0 = z0 === 0 ? z0 : z0 + halo;
    const packZ1 = z1 === GRID_Z - 1 ? z1 : z1 - halo;
    for (let gy = 0; gy < GRID_Y; gy++) {
      const packRgb = gy >= packY0 && gy <= packY1;
      for (let gz = packZ0; gz <= packZ1; gz++) {
        for (let gx = packX0; gx <= packX1; gx++) {
          const idx = cellIndex(gx, gy, gz);
          const p = idx * 4;
          if (packRgb) {
            const r = rgb[idx * 3];
            const g = rgb[idx * 3 + 1];
            const b = rgb[idx * 3 + 2];
            // Compress the peak channel and scale all three equally to preserve hue.
            const maxC = Math.max(r, g, b);
            const scale = 1 / (1 + maxC * 0.44);
            const byteScale = 255 * Math.min(scale, 1 / maxC);
            this.data[p] = Math.round(r * byteScale);
            this.data[p + 1] = Math.round(g * byteScale);
            this.data[p + 2] = Math.round(b * byteScale);
          }
          this.data[p + 3] = Math.min(255, Math.round(255 * this.skyA[idx]));
        }
      }
    }
    this.texture.needsUpdate = true;
  }

  private diffuseScalarX(
    src: Float32Array, dst: Float32Array,
    x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, mixRate: number,
  ): void {
    const keep = 1 - mixRate;
    const share = mixRate * 0.5;
    for (let gy = y0; gy <= y1; gy++) {
      for (let gz = z0; gz <= z1; gz++) {
        for (let gx = x0; gx <= x1; gx++) {
          const idx = cellIndex(gx, gy, gz);
          const left = gx > x0 ? src[idx - 1] : src[idx];
          const right = gx < x1 ? src[idx + 1] : src[idx];
          dst[idx] = src[idx] * keep + (left + right) * share;
        }
      }
    }
  }

  private diffuseScalarZ(
    src: Float32Array, dst: Float32Array,
    x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, mixRate: number,
  ): void {
    const keep = 1 - mixRate;
    const share = mixRate * 0.5;
    const stride = GRID_X;
    for (let gy = y0; gy <= y1; gy++) {
      for (let gz = z0; gz <= z1; gz++) {
        for (let gx = x0; gx <= x1; gx++) {
          const idx = cellIndex(gx, gy, gz);
          const prev = gz > z0 ? src[idx - stride] : src[idx];
          const next = gz < z1 ? src[idx + stride] : src[idx];
          dst[idx] = src[idx] * keep + (prev + next) * share;
        }
      }
    }
  }

  private diffuseRgbPass(src: Float32Array, dst: Float32Array, bounds: Bounds, step: number): void {
    this.diffuseRgbAxis(src, dst, bounds, step, 'x');
    this.diffuseRgbAxis(dst, src, bounds, step, 'z');
    this.diffuseRgbAxis(src, dst, bounds, step, 'y');
  }

  private diffuseRgbAxis(
    src: Float32Array, dst: Float32Array,
    [x0, x1, y0, y1, z0, z1]: Bounds, step: number, axis: 'x' | 'y' | 'z',
  ): void {
    const vertical = axis === 'y';
    const stride = step * 3 * (axis === 'x' ? 1 : vertical ? GRID_X * GRID_Z : GRID_X);
    const min = axis === 'x' ? x0 : vertical ? y0 : z0;
    const max = axis === 'x' ? x1 : vertical ? y1 : z1;
    const spread = vertical ? (step === 1 ? 0.22 : 0.17) : (step === 1 ? 0.32 : 0.36);
    const keep = 0.99 - 2 * spread;
    const occlusion = vertical ? 0.80 : 0.74;
    const emission = this.emission;

    for (let gy = y0; gy <= y1; gy++) {
      for (let gz = z0; gz <= z1; gz++) {
        for (let gx = x0; gx <= x1; gx++) {
          const idx = cellIndex(gx, gy, gz);
          const rgb = idx * 3;
          const coordinate = axis === 'x' ? gx : vertical ? gy : gz;
          const prev = coordinate - step >= min ? rgb - stride : rgb;
          const next = coordinate + step <= max ? rgb + stride : rgb;
          const share = spread * (1 - this.solidity[idx] * occlusion);
          const r = src[rgb] * keep + (src[prev] + src[next]) * share;
          const g = src[rgb + 1] * keep + (src[prev + 1] + src[next + 1]) * share;
          const b = src[rgb + 2] * keep + (src[prev + 2] + src[next + 2]) * share;

          // Refresh the emitters after a full bounce to sustain nearby colored light.
          dst[rgb] = vertical ? Math.max(r, emission[rgb] * 0.62) : r;
          dst[rgb + 1] = vertical ? Math.max(g, emission[rgb + 1] * 0.62) : g;
          dst[rgb + 2] = vertical ? Math.max(b, emission[rgb + 2] * 0.62) : b;
        }
      }
    }
  }

  dispose(): void {
    this.texture.dispose();
  }
}

export interface CityShaderUniforms {
  uCityLightField: { value: THREE.Data3DTexture };
  uCityGiIntensity: { value: number };
  uCitySkyOcc: { value: number };
  uCityWetness: { value: number };
  uCityTime: { value: number };
  uCitySkyTop: { value: THREE.Color };
  uCitySkyHorizon: { value: THREE.Color };
  uCityWeathering: { value: number };
}

const cityFieldSampling = `
  uniform highp sampler3D uCityLightField;
  vec3 cityFieldUVW(vec3 worldPos) {
    return worldPos.xzy / vec3(${WORLD_WIDTH.toFixed(1)}, ${WORLD_DEPTH.toFixed(1)}, ${WORLD_HEIGHT.toFixed(1)});
  }
`;

export function attachCityMaterialEnhancements(
  materials: { opaque: THREE.MeshStandardMaterial; transparent: THREE.MeshStandardMaterial },
  lightField: VoxelLightField,
): CityShaderUniforms {
  const uniforms: CityShaderUniforms = {
    uCityLightField: { value: lightField.texture },
    uCityGiIntensity: { value: 1.3 },
    uCitySkyOcc: { value: 0.66 },
    uCityWetness: { value: 0.0 },
    uCityTime: { value: 0.0 },
    uCitySkyTop: { value: new THREE.Color(0x090c1c) },
    uCitySkyHorizon: { value: new THREE.Color(0x2a2346) },
    uCityWeathering: { value: 1.0 },
  };

  materials.opaque.customProgramCacheKey = () => 'voxel-tokyo-opaque-v9';
  materials.opaque.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vCityPos;\nvarying vec3 vCityNormal;')
      .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nvCityNormal = normalize(mat3(modelMatrix) * objectNormal);')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvCityPos = (modelMatrix * vec4(transformed, 1.0)).xyz;');

    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `
        #include <common>
        ${cityFieldSampling}
        uniform float uCityGiIntensity;
        uniform float uCitySkyOcc;
        uniform float uCityWetness;
        uniform float uCityTime;
        uniform vec3 uCitySkyTop;
        uniform vec3 uCitySkyHorizon;
        uniform float uCityWeathering;
        varying vec3 vCityPos;
        varying vec3 vCityNormal;
        float cityHash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }
        float cityNoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(cityHash(i), cityHash(i + vec2(1.0, 0.0)), u.x),
            mix(cityHash(i + vec2(0.0, 1.0)), cityHash(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }
        float cityPuddleMask(vec2 xz) {
          float n = cityNoise(xz * 0.14 + 4.3) * 0.56 + cityNoise(xz * 0.37 - 1.7) * 0.30 + cityNoise(xz * 0.88 + 9.1) * 0.14;
          return smoothstep(0.46, 0.69, n);
        }
        vec3 sampleCityRefl(vec3 worldPos) {
          vec3 uvw = cityFieldUVW(worldPos);
          vec3 edge = smoothstep(vec3(0.0), vec3(0.02), min(uvw, 1.0 - uvw));
          return texture(uCityLightField, uvw).rgb * (edge.x * edge.y * edge.z);
        }
        vec3 sampleCityReflTap(vec3 origin, vec3 ray, vec3 across, float distance, float jitter) {
          vec3 center = origin + ray * (distance + jitter);
          vec3 light = sampleCityRefl(center);
          if (uCityWeathering < 0.5) return light;
          // Stretch rain reflections softly down the view ray while keeping lateral spread crisp.
          vec3 offset = ray * (0.65 + distance * 0.06) + across * (0.22 + distance * 0.018);
          return light * 0.52 + (sampleCityRefl(center - offset) + sampleCityRefl(center + offset)) * 0.24;
        }
      `)
      .replace('#include <color_fragment>', `
        #include <color_fragment>
        float verticalWall = 1.0 - abs(normalize(vCityNormal).y);
        float groundContact = smoothstep(1.85, 2.03, vCityPos.y) * (1.0 - smoothstep(2.08, 2.65, vCityPos.y));
        diffuseColor.rgb *= 1.0 - 0.15 * verticalWall * groundContact;
        if (uCityWeathering > 0.01) {
          float upward = smoothstep(0.55, 0.95, vCityNormal.y);
          float macroTex = cityNoise(vCityPos.xz * 0.24 + vCityPos.y * 0.09);
          float streak = cityNoise(vec2(vCityPos.x + vCityPos.z, vCityPos.y * 0.32) * 1.15);
          float groundGrime = verticalWall * (1.0 - smoothstep(1.8, 5.2, vCityPos.y)) * (0.10 + 0.08 * macroTex);
          float wallWeather = verticalWall * (streak - 0.5) * 0.0425;
          float roofWear = upward * (macroTex - 0.5) * 0.055;
          float shadeShift = 1.0 - groundGrime + wallWeather + roofWear;
          diffuseColor.rgb *= mix(1.0, shadeShift, uCityWeathering);
          if (uCityWetness > 0.01 && upward > 0.5) {
            float puddle = cityPuddleMask(vCityPos.xz);
            diffuseColor.rgb *= mix(1.0, 0.48, uCityWetness * (0.35 + 0.65 * puddle));
          }
        }
      `)
      .replace('#include <roughnessmap_fragment>', `
        #include <roughnessmap_fragment>
        float cityPuddle = 0.0;
        if (uCityWetness > 0.01 && vCityNormal.y > 0.72) {
          cityPuddle = cityPuddleMask(vCityPos.xz);
          float wetRough = mix(0.38, 0.21, cityPuddle);
          roughnessFactor = mix(roughnessFactor, wetRough, uCityWetness);
        }
      `)
      .replace('#include <lights_fragment_end>', `
        #include <lights_fragment_end>
        vec3 cityFieldCoord = cityFieldUVW(vCityPos + vCityNormal * 0.68);
        vec4 cityLf = texture(uCityLightField, cityFieldCoord);
        reflectedLight.indirectDiffuse *= mix(1.0, 0.28 + 0.72 * cityLf.a, uCitySkyOcc);
        float normalLift = 0.72 + 0.28 * max(0.0, vCityNormal.y);
        reflectedLight.indirectDiffuse += cityLf.rgb * diffuseColor.rgb * uCityGiIntensity * normalLift;
        if (uCityWetness > 0.01 && vCityNormal.y > 0.72) {
          float wetStreetMask = uCityWetness * smoothstep(0.72, 0.92, vCityNormal.y);
          // Tame harsh blue rimLight/envMap GGX mirror hotspots on wet flat asphalt so colorful neon pops cleanly.
          reflectedLight.directSpecular *= mix(1.0, 0.30, wetStreetMask);
          reflectedLight.indirectSpecular *= mix(1.0, 0.35, wetStreetMask);
          vec3 cityN = normalize(vCityNormal);
          vec3 cityV = normalize(cameraPosition - vCityPos);
          float fresnel = pow(1.0 - clamp(dot(cityN, cityV), 0.0, 1.0), 4.0);
          vec3 refl = reflect(-cityV, cityN);
          float ripple = sin(dot(vCityPos.xz, vec2(0.58, 0.92)) - uCityTime * 2.1);
          float crossRipple = sin(dot(vCityPos.xz, vec2(-0.96, 0.41)) + uCityTime * 1.6);
          float microDrop = cityNoise(vCityPos.xz * 2.1 + vec2(uCityTime * 0.9, -uCityTime * 0.7)) - 0.5;
          refl.xz += (vec2(ripple, crossRipple) + vec2(microDrop, -microDrop) * 1.4) * mix(0.036, 0.014, cityPuddle);
          refl.y = max(refl.y, 0.17);
          refl = normalize(refl);
          vec3 reflNeon = vec3(0.0);
          float street = 1.0 - smoothstep(4.0, 12.0, vCityPos.y);
          if (street > 0.0) {
            vec3 across = vec3(-refl.z, 0.0, refl.x);
            vec3 origin = vCityPos + cityN * 0.3;
            reflNeon = sampleCityReflTap(origin, refl, across, 5.5, ripple * 0.35) * 0.46
              + sampleCityReflTap(origin, refl, across, 13.0, crossRipple * 0.55) * 0.34
              + sampleCityReflTap(origin, refl, across, 23.0, ripple * 0.72) * 0.20;
          }
          vec3 skyRefl = mix(uCitySkyHorizon, uCitySkyTop, 0.42 + 0.44 * fresnel);
          // Physical Fresnel keeps top-down puddles deep wet charcoal while glazing reflections at low angles.
          float glance = 0.24 + 0.76 * fresnel;
          float sheen = uCityWetness * mix(0.22, 0.86, cityPuddle) * glance;
          float neonReflScale = street * uCityGiIntensity * mix(0.32, 1.35, cityPuddle);
          // Emphasize colorful neon chroma and soft-compress below bloom threshold so puddles never turn milky.
          float neonLuma = dot(reflNeon, vec3(0.299, 0.587, 0.114));
          vec3 chromaNeon = mix(vec3(neonLuma), reflNeon, 1.28);
          vec3 rawSpec = skyRefl * (0.08 + 0.26 * fresnel) + max(chromaNeon, vec3(0.0)) * neonReflScale;
          vec3 boundedSpec = rawSpec / (vec3(1.0) + rawSpec * 1.15);
          reflectedLight.indirectSpecular += boundedSpec * sheen;
        }
      `);
  };

  materials.transparent.customProgramCacheKey = () => 'voxel-tokyo-transparent-v7';
  materials.transparent.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vCityPos;\nvarying vec3 vCityNormal;')
      .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nvCityNormal = normalize(mat3(modelMatrix) * objectNormal);')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvCityPos = (modelMatrix * vec4(transformed, 1.0)).xyz;');

    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `
        #include <common>
        ${cityFieldSampling}
        uniform float uCityGiIntensity;
        uniform float uCityTime;
        uniform vec3 uCitySkyTop;
        uniform vec3 uCitySkyHorizon;
        varying vec3 vCityPos;
        varying vec3 vCityNormal;
      `)
      .replace('#include <lights_fragment_end>', `
        #include <lights_fragment_end>
        vec3 waterFieldCoord = cityFieldUVW(vCityPos + vec3(0.0, 0.6, 0.0));
        vec4 waterLf = texture(uCityLightField, waterFieldCoord);
        if (vCityNormal.y > 0.78) {
          vec3 vDir = normalize(cameraPosition - vCityPos);
          float fresnel = pow(1.0 - clamp(dot(normalize(vCityNormal), vDir), 0.0, 1.0), 3.6);
          float waveA = sin(vCityPos.x * 1.45 + uCityTime * 1.3 + vCityPos.z * 0.6);
          float waveB = cos(vCityPos.z * 1.85 - uCityTime * 1.05 + vCityPos.x * 0.5);
          float crest = smoothstep(0.55, 1.0, (waveA + waveB) * 0.5);
          vec3 skyEnv = mix(uCitySkyHorizon, uCitySkyTop, 0.25 + 0.5 * fresnel);
          reflectedLight.indirectSpecular += skyEnv * (0.28 + 0.72 * fresnel) + crest * 0.10 * uCitySkyHorizon;
          reflectedLight.indirectSpecular += waterLf.rgb * (0.55 + 0.95 * uCityGiIntensity) * (0.45 + 0.55 * fresnel);
        } else {
          reflectedLight.indirectDiffuse += waterLf.rgb * 0.35 * uCityGiIntensity;
        }
      `);
  };

  materials.opaque.needsUpdate = true;
  materials.transparent.needsUpdate = true;
  return uniforms;
}
