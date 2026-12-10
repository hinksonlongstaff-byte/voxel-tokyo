import * as THREE from 'three';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

export interface PostFxOptions {
  focusY: number;
  blurStrength: number;
  vignette: number;
  chroma: number;
  grain: number;
  saturation: number;
  contrast: number;
  gradeTint: number;
  shadowTint: number;
  sunScreenPos: THREE.Vector2;
  shaftStrength: number;
  shaftColor: number;
  time: number;
}

const TiltShiftHorizontalShader = {
  uniforms: {
    tDiffuse: { value: null },
    uResolution: { value: new THREE.Vector2(1280, 720) },
    uFocusY: { value: 0.5 },
    uFocusBand: { value: 0.14 },
    uBlurFalloff: { value: 0.28 },
    uBlurStrength: { value: 1.0 },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform vec2 uResolution;
    uniform float uFocusY;
    uniform float uFocusBand;
    uniform float uBlurFalloff;
    uniform float uBlurStrength;
    varying vec2 vUv;

    void main() {
      if (uBlurStrength <= 0.001) {
        gl_FragColor = texture2D(tDiffuse, vUv);
        return;
      }
      float dist = abs(vUv.y - uFocusY);
      float blur = smoothstep(uFocusBand, uFocusBand + uBlurFalloff, dist) * uBlurStrength;
      if (blur <= 0.01) {
        gl_FragColor = texture2D(tDiffuse, vUv);
        return;
      }
      vec2 stepX = vec2(blur * 2.1 / max(1.0, uResolution.x), 0.0);
      vec4 center = texture2D(tDiffuse, vUv) * 0.227027
        + (texture2D(tDiffuse, vUv + stepX * 1.3846) + texture2D(tDiffuse, vUv - stepX * 1.3846)) * 0.316216
        + (texture2D(tDiffuse, vUv + stepX * 3.2308) + texture2D(tDiffuse, vUv - stepX * 3.2308)) * 0.070270;
      gl_FragColor = center;
    }
  `,
};

const TiltShiftVerticalGradeShader = {
  uniforms: {
    tDiffuse: { value: null },
    uResolution: { value: new THREE.Vector2(1280, 720) },
    uFocusY: { value: 0.5 },
    uFocusBand: { value: 0.14 },
    uBlurFalloff: { value: 0.28 },
    uBlurStrength: { value: 1.0 },
    uVignette: { value: 0.28 },
    uChroma: { value: 0.0011 },
    uGrain: { value: 0.018 },
    uSaturation: { value: 1.12 },
    uContrast: { value: 1.05 },
    uGradeTint: { value: new THREE.Color(0xfff4ff) },
    uShadowTint: { value: new THREE.Color(0x0b0e20) },
    uSunScreenPos: { value: new THREE.Vector2(0.5, 0.5) },
    uShaftStrength: { value: 0 },
    uShaftColor: { value: new THREE.Color(0xffb375) },
    uTime: { value: 0.0 },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform vec2 uResolution;
    uniform float uFocusY;
    uniform float uFocusBand;
    uniform float uBlurFalloff;
    uniform float uBlurStrength;
    uniform float uVignette;
    uniform float uChroma;
    uniform float uGrain;
    uniform float uSaturation;
    uniform float uContrast;
    uniform vec3 uGradeTint;
    uniform vec3 uShadowTint;
    uniform vec2 uSunScreenPos;
    uniform float uShaftStrength;
    uniform vec3 uShaftColor;
    uniform float uTime;
    varying vec2 vUv;

    float filmHash(vec2 p) {
      return fract(sin(dot(p, vec2(12.9898, 78.233)) + uTime * 19.3) * 43758.5453);
    }

    void main() {
      vec2 centered = vUv - 0.5;
      float r2 = dot(centered, centered);
      vec2 ca = centered * (r2 * uChroma * 4.0);

      vec4 color = texture2D(tDiffuse, vUv);
      if (uBlurStrength > 0.001) {
        float dist = abs(vUv.y - uFocusY);
        float blur = smoothstep(uFocusBand, uFocusBand + uBlurFalloff, dist) * uBlurStrength;
        if (blur > 0.01) {
          vec2 stepY = vec2(0.0, blur * 2.1 / max(1.0, uResolution.y));
          color = texture2D(tDiffuse, vUv) * 0.227027
            + (texture2D(tDiffuse, vUv + stepY * 1.3846) + texture2D(tDiffuse, vUv - stepY * 1.3846)) * 0.316216
            + (texture2D(tDiffuse, vUv + stepY * 3.2308) + texture2D(tDiffuse, vUv - stepY * 3.2308)) * 0.070270;
        }
      }

      if (uChroma > 0.00001) {
        float rChan = texture2D(tDiffuse, clamp(vUv + ca, 0.001, 0.999)).r;
        float bChan = texture2D(tDiffuse, clamp(vUv - ca, 0.001, 0.999)).b;
        color.r = mix(color.r, rChan, 0.48);
        color.b = mix(color.b, bChan, 0.48);
      }

      // Split-tone grade + contrast + vibrance
      vec3 rgb = color.rgb;
      float luma = dot(rgb, vec3(0.2126, 0.7152, 0.0722));
      rgb = mix(vec3(luma), rgb, uSaturation);
      rgb = (rgb - 0.5) * uContrast + 0.5;
      rgb = mix(rgb + uShadowTint * 0.08, rgb * uGradeTint, smoothstep(0.18, 0.85, luma));

      if (uShaftStrength > 0.001) {
        vec2 ray = uSunScreenPos - vUv;
        vec2 aspect = vec2(uResolution.x / max(1.0, uResolution.y), 1.0);
        float spread = 1.0 - smoothstep(0.10, 0.66, length(ray * aspect));
        if (spread > 0.0) {
          float light = 0.0;
          for (int i = 1; i <= 8; i++) {
            float t = float(i) / 8.0;
            vec2 sampleUv = vUv + ray * (t * 0.92);
            vec2 edge = smoothstep(vec2(0.0), vec2(0.04), min(sampleUv, 1.0 - sampleUv));
            vec3 sampleColor = texture2D(tDiffuse, clamp(sampleUv, 0.001, 0.999)).rgb;
            float brightness = dot(sampleColor, vec3(0.2126, 0.7152, 0.0722));
            light += smoothstep(0.23, 0.76, brightness) * edge.x * edge.y;
          }
          float halo = exp(-12.0 * dot(ray * aspect, ray * aspect)) * smoothstep(0.12, 0.45, luma);
          rgb += uShaftColor * (light * 0.125 + halo * 0.17) * spread * uShaftStrength;
        }
      }

      // Optical vignette + subtle grain
      float vig = 1.0 - smoothstep(0.26, 0.82, r2 * 1.55) * uVignette;
      rgb *= vig;
      if (uGrain > 0.0005) {
        rgb += (filmHash(vUv * uResolution) - 0.5) * uGrain;
      }

      gl_FragColor = vec4(clamp(rgb, 0.0, 1.0), color.a);
    }
  `,
};

export interface CityPostFx {
  tiltShiftH: ShaderPass;
  tiltShiftVGrade: ShaderPass;
  setSize(width: number, height: number): void;
  update(options: Partial<PostFxOptions>): void;
}

export function createPostFxPasses(): CityPostFx {
  const tiltShiftH = new ShaderPass(TiltShiftHorizontalShader);
  const tiltShiftVGrade = new ShaderPass(TiltShiftVerticalGradeShader);
  const gradeColor = new THREE.Color();
  const shadowColor = new THREE.Color();
  const shaftColor = new THREE.Color();

  return {
    tiltShiftH,
    tiltShiftVGrade,
    setSize(width, height) {
      tiltShiftH.uniforms.uResolution.value.set(width, height);
      tiltShiftVGrade.uniforms.uResolution.value.set(width, height);
    },
    update(options) {
      if (options.focusY !== undefined) {
        tiltShiftH.uniforms.uFocusY.value = options.focusY;
        tiltShiftVGrade.uniforms.uFocusY.value = options.focusY;
      }
      if (options.blurStrength !== undefined) {
        tiltShiftH.uniforms.uBlurStrength.value = options.blurStrength;
        tiltShiftVGrade.uniforms.uBlurStrength.value = options.blurStrength;
      }
      if (options.vignette !== undefined) tiltShiftVGrade.uniforms.uVignette.value = options.vignette;
      if (options.chroma !== undefined) tiltShiftVGrade.uniforms.uChroma.value = options.chroma;
      if (options.grain !== undefined) tiltShiftVGrade.uniforms.uGrain.value = options.grain;
      if (options.saturation !== undefined) tiltShiftVGrade.uniforms.uSaturation.value = options.saturation;
      if (options.contrast !== undefined) tiltShiftVGrade.uniforms.uContrast.value = options.contrast;
      if (options.gradeTint !== undefined) {
        tiltShiftVGrade.uniforms.uGradeTint.value.lerp(gradeColor.setHex(options.gradeTint), 0.14);
      }
      if (options.shadowTint !== undefined) {
        tiltShiftVGrade.uniforms.uShadowTint.value.lerp(shadowColor.setHex(options.shadowTint), 0.14);
      }
      if (options.sunScreenPos) tiltShiftVGrade.uniforms.uSunScreenPos.value.copy(options.sunScreenPos);
      if (options.shaftStrength !== undefined) tiltShiftVGrade.uniforms.uShaftStrength.value = options.shaftStrength;
      if (options.shaftColor !== undefined) {
        tiltShiftVGrade.uniforms.uShaftColor.value.lerp(shaftColor.setHex(options.shaftColor), 0.14);
      }
      if (options.time !== undefined) tiltShiftVGrade.uniforms.uTime.value = options.time;
    },
  };
}
