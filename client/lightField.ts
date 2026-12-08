import * as THREE from 'three';
import { Block, BLOCKS } from '../shared/blocks.js';
import type { BlockId } from '../shared/blocks.js';
import { isInsideWorld, readVoxel, WORLD_DEPTH, WORLD_HEIGHT, WORLD_WIDTH } from '../shared/tokyoWorld.js';

const GRID_X = WORLD_WIDTH >> 1;
const GRID_Y = WORLD_HEIGHT >> 1;
const GRID_Z = WORLD_DEPTH >> 1;
const CELL_COUNT = GRID_X * GRID_Y * GRID_Z;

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
  private readonly redA = new Float32Array(CELL_COUNT);
  private readonly greenA = new Float32Array(CELL_COUNT);
  private readonly blueA = new Float32Array(CELL_COUNT);
  private readonly redB = new Float32Array(CELL_COUNT);
  private readonly greenB = new Float32Array(CELL_COUNT);
  private readonly blueB = new Float32Array(CELL_COUNT);
  private readonly skyA = new Float32Array(CELL_COUNT);
  private readonly skyB = new Float32Array(CELL_COUNT);

  constructor(world: Uint8Array) {
    this.texture = new THREE.Data3DTexture(this.data, GRID_X, GRID_Y, GRID_Z);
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
    this.computeBounds(world, 0, GRID_X - 1, 0, GRID_Y - 1, 0, GRID_Z - 1);
  }

  updateRegion(world: Uint8Array, wx: number, wy: number, wz: number): void {
    const gx = Math.floor(wx / 2);
    const gy = Math.floor(wy / 2);
    const gz = Math.floor(wz / 2);
    this.computeBounds(
      world,
      Math.max(0, gx - 9), Math.min(GRID_X - 1, gx + 9),
      Math.max(0, gy - 9), Math.min(GRID_Y - 1, gy + 9),
      Math.max(0, gz - 9), Math.min(GRID_Z - 1, gz + 9),
    );
  }

  private computeBounds(
    world: Uint8Array,
    x0: number, x1: number,
    y0: number, y1: number,
    z0: number, z1: number,
  ): void {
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
          this.redA[idx] = Math.min(2.6, sr * 0.38);
          this.greenA[idx] = Math.min(2.6, sg * 0.38);
          this.blueA[idx] = Math.min(2.6, sb * 0.38);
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

    // Smooth sky visibility slightly so alleys get soft ambient transition
    this.diffuseScalarX(this.skyA, this.skyB, x0, x1, y0, y1, z0, z1, 0.28);
    this.diffuseScalarZ(this.skyB, this.skyA, x0, x1, y0, y1, z0, z1, 0.28);

    // 4 separable 3D RGB bounce passes (X -> Z -> Y -> X -> Z)
    this.diffuseRgbPass(x0, x1, y0, y1, z0, z1);
    this.diffuseRgbPass(x0, x1, y0, y1, z0, z1);

    // Pack RGBA8 into Data3DTexture
    for (let gy = y0; gy <= y1; gy++) {
      for (let gz = z0; gz <= z1; gz++) {
        for (let gx = x0; gx <= x1; gx++) {
          const idx = cellIndex(gx, gy, gz);
          const p = idx * 4;
          const r = this.redA[idx];
          const g = this.greenA[idx];
          const b = this.blueA[idx];
          // Soft Reinhard-like compression so HDR emitters keep color without clipping hard
          this.data[p] = Math.min(255, Math.round(255 * (r / (1 + r * 0.42))));
          this.data[p + 1] = Math.min(255, Math.round(255 * (g / (1 + g * 0.42))));
          this.data[p + 2] = Math.min(255, Math.round(255 * (b / (1 + b * 0.42))));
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
          const left = gx > 0 ? src[idx - 1] : src[idx];
          const right = gx < GRID_X - 1 ? src[idx + 1] : src[idx];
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
          const prev = gz > 0 ? src[idx - stride] : src[idx];
          const next = gz < GRID_Z - 1 ? src[idx + stride] : src[idx];
          dst[idx] = src[idx] * keep + (prev + next) * share;
        }
      }
    }
  }

  private diffuseRgbPass(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number): void {
    const strideZ = GRID_X;
    const strideY = GRID_X * GRID_Z;

    // X diffusion
    for (let gy = y0; gy <= y1; gy++) {
      for (let gz = z0; gz <= z1; gz++) {
        for (let gx = x0; gx <= x1; gx++) {
          const idx = cellIndex(gx, gy, gz);
          const atten = 1 - this.solidity[idx] * 0.58;
          const prev = gx > 0 ? idx - 1 : idx;
          const next = gx < GRID_X - 1 ? idx + 1 : idx;
          const keep = 0.54;
          const spread = 0.27 * atten;
          this.redB[idx] = Math.max(this.redA[idx] * keep + (this.redA[prev] + this.redA[next]) * spread, this.redA[idx] * 0.78);
          this.greenB[idx] = Math.max(this.greenA[idx] * keep + (this.greenA[prev] + this.greenA[next]) * spread, this.greenA[idx] * 0.78);
          this.blueB[idx] = Math.max(this.blueA[idx] * keep + (this.blueA[prev] + this.blueA[next]) * spread, this.blueA[idx] * 0.78);
        }
      }
    }

    // Z diffusion (B -> A)
    for (let gy = y0; gy <= y1; gy++) {
      for (let gz = z0; gz <= z1; gz++) {
        for (let gx = x0; gx <= x1; gx++) {
          const idx = cellIndex(gx, gy, gz);
          const atten = 1 - this.solidity[idx] * 0.58;
          const prev = gz > 0 ? idx - strideZ : idx;
          const next = gz < GRID_Z - 1 ? idx + strideZ : idx;
          const spread = 0.27 * atten;
          this.redA[idx] = this.redB[idx] * 0.54 + (this.redB[prev] + this.redB[next]) * spread;
          this.greenA[idx] = this.greenB[idx] * 0.54 + (this.greenB[prev] + this.greenB[next]) * spread;
          this.blueA[idx] = this.blueB[idx] * 0.54 + (this.blueB[prev] + this.blueB[next]) * spread;
        }
      }
    }

    // Y diffusion (A -> B) and copy back to A
    for (let gy = y0; gy <= y1; gy++) {
      for (let gz = z0; gz <= z1; gz++) {
        for (let gx = x0; gx <= x1; gx++) {
          const idx = cellIndex(gx, gy, gz);
          const atten = 1 - this.solidity[idx] * 0.62;
          const down = gy > 0 ? idx - strideY : idx;
          const up = gy < GRID_Y - 1 ? idx + strideY : idx;
          const spread = 0.26 * atten;
          this.redB[idx] = this.redA[idx] * 0.56 + (this.redA[down] + this.redA[up]) * spread;
          this.greenB[idx] = this.greenA[idx] * 0.56 + (this.greenA[down] + this.greenA[up]) * spread;
          this.blueB[idx] = this.blueA[idx] * 0.56 + (this.blueA[down] + this.blueA[up]) * spread;
        }
      }
    }

    for (let gy = y0; gy <= y1; gy++) {
      for (let gz = z0; gz <= z1; gz++) {
        for (let gx = x0; gx <= x1; gx++) {
          const idx = cellIndex(gx, gy, gz);
          this.redA[idx] = this.redB[idx];
          this.greenA[idx] = this.greenB[idx];
          this.blueA[idx] = this.blueB[idx];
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

export function attachCityMaterialEnhancements(
  materials: { opaque: THREE.MeshStandardMaterial; transparent: THREE.MeshStandardMaterial },
  lightField: VoxelLightField,
): CityShaderUniforms {
  const uniforms: CityShaderUniforms = {
    uCityLightField: { value: lightField.texture },
    uCityGiIntensity: { value: 1.3 },
    uCitySkyOcc: { value: 0.45 },
    uCityWetness: { value: 0.0 },
    uCityTime: { value: 0.0 },
    uCitySkyTop: { value: new THREE.Color(0x090c1c) },
    uCitySkyHorizon: { value: new THREE.Color(0x2a2346) },
    uCityWeathering: { value: 1.0 },
  };

  materials.opaque.customProgramCacheKey = () => 'voxel-tokyo-opaque-v7b';
  materials.opaque.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vCityPos;\nvarying vec3 vCityNormal;')
      .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nvCityNormal = normalize(mat3(modelMatrix) * objectNormal);')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvCityPos = (modelMatrix * vec4(transformed, 1.0)).xyz;');

    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `
        #include <common>
        uniform sampler3D uCityLightField;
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
          float n = cityNoise(xz * 0.16 + 4.3) * 0.65 + cityNoise(xz * 0.44 - 1.7) * 0.35;
          return smoothstep(0.40, 0.66, n);
        }
        vec3 sampleCityRefl(vec3 worldPos) {
          vec3 uvw = worldPos / vec3(${WORLD_WIDTH.toFixed(1)}, ${WORLD_HEIGHT.toFixed(1)}, ${WORLD_DEPTH.toFixed(1)});
          if (any(lessThan(uvw, vec3(0.0))) || any(greaterThan(uvw, vec3(1.0)))) return vec3(0.0);
          return texture(uCityLightField, clamp(uvw, 0.002, 0.998)).rgb;
        }
      `)
      .replace('#include <color_fragment>', `
        #include <color_fragment>
        if (uCityWeathering > 0.01) {
          float upward = smoothstep(0.55, 0.95, vCityNormal.y);
          float verticalWall = 1.0 - abs(vCityNormal.y);
          float macroTex = cityNoise(vCityPos.xz * 0.24 + vCityPos.y * 0.09);
          float streak = cityNoise(vec2(vCityPos.x + vCityPos.z, vCityPos.y * 0.32) * 1.15);
          float groundGrime = verticalWall * (1.0 - smoothstep(1.8, 5.2, vCityPos.y)) * (0.10 + 0.08 * macroTex);
          float wallWeather = verticalWall * (streak - 0.5) * 0.085;
          float roofWear = upward * (macroTex - 0.5) * 0.11;
          float shadeShift = 1.0 - groundGrime + wallWeather + roofWear;
          diffuseColor.rgb *= mix(1.0, shadeShift, uCityWeathering);
          if (uCityWetness > 0.01 && upward > 0.5) {
            float puddle = cityPuddleMask(vCityPos.xz);
            diffuseColor.rgb *= mix(1.0, 0.62, uCityWetness * (0.40 + 0.60 * puddle));
          }
        }
      `)
      .replace('#include <roughnessmap_fragment>', `
        #include <roughnessmap_fragment>
        float cityPuddle = 0.0;
        if (uCityWetness > 0.01 && vCityNormal.y > 0.72) {
          cityPuddle = cityPuddleMask(vCityPos.xz);
          float wetRough = mix(0.26, 0.06, cityPuddle);
          roughnessFactor = mix(roughnessFactor, wetRough, uCityWetness);
        }
      `)
      .replace('#include <lights_fragment_end>', `
        #include <lights_fragment_end>
        vec3 cityFieldCoord = clamp((vCityPos + vCityNormal * 0.48) / vec3(${WORLD_WIDTH.toFixed(1)}, ${WORLD_HEIGHT.toFixed(1)}, ${WORLD_DEPTH.toFixed(1)}), 0.002, 0.998);
        vec4 cityLf = texture(uCityLightField, cityFieldCoord);
        reflectedLight.indirectDiffuse *= mix(1.0, 0.42 + 0.58 * cityLf.a, uCitySkyOcc);
        float normalLift = 0.72 + 0.28 * max(0.0, vCityNormal.y);
        reflectedLight.indirectDiffuse += cityLf.rgb * diffuseColor.rgb * uCityGiIntensity * normalLift;
        if (uCityWetness > 0.01 && vCityNormal.y > 0.72) {
          vec3 cityN = normalize(vCityNormal);
          vec3 cityV = normalize(cameraPosition - vCityPos);
          float fresnel = pow(1.0 - clamp(dot(cityN, cityV), 0.0, 1.0), 4.0);
          vec3 refl = reflect(-cityV, cityN);
          refl.xz += vec2(sin(vCityPos.x * 4.5 + uCityTime * 6.5), cos(vCityPos.z * 4.5 - uCityTime * 5.8)) * (0.045 + 0.03 * cityPuddle);
          refl.y = max(refl.y, 0.22);
          refl = normalize(refl);
          vec3 reflNeon = sampleCityRefl(vCityPos + refl * 6.0) * 0.50
            + sampleCityRefl(vCityPos + refl * 14.0) * 0.35
            + sampleCityRefl(vCityPos + refl * 24.0) * 0.25;
          vec3 skyRefl = mix(uCitySkyHorizon, uCitySkyTop, 0.30 + 0.40 * fresnel);
          float sheen = uCityWetness * (0.35 + 0.65 * cityPuddle);
          float neonReflScale = clamp(uCityGiIntensity, 0.15, 1.5);
          reflectedLight.indirectSpecular += (skyRefl * (0.28 + 0.52 * fresnel) + reflNeon * neonReflScale * (0.85 + 1.45 * cityPuddle)) * sheen;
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
        uniform sampler3D uCityLightField;
        uniform float uCityGiIntensity;
        uniform float uCityTime;
        uniform vec3 uCitySkyTop;
        uniform vec3 uCitySkyHorizon;
        varying vec3 vCityPos;
        varying vec3 vCityNormal;
      `)
      .replace('#include <lights_fragment_end>', `
        #include <lights_fragment_end>
        vec3 waterFieldCoord = clamp((vCityPos + vec3(0.0, 0.6, 0.0)) / vec3(${WORLD_WIDTH.toFixed(1)}, ${WORLD_HEIGHT.toFixed(1)}, ${WORLD_DEPTH.toFixed(1)}), 0.002, 0.998);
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
