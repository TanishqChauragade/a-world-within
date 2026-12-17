export const waterVertexShader = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;
  varying float vElevation;

  void main() {
    vUv = uv;
    vec4 modelPosition = modelMatrix * vec4(position, 1.0);
    float wave = sin(modelPosition.x * 0.65 + uTime * 1.4) * 0.12
               + cos(modelPosition.z * 0.55 + uTime * 1.1) * 0.10;
    modelPosition.y += wave;
    vElevation = wave;
    gl_Position = projectionMatrix * viewMatrix * modelPosition;
  }
`;

export const waterFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform vec3 uDeepColor;
  uniform vec3 uShallowColor;
  uniform vec3 uSunColor;
  varying vec2 vUv;
  varying float vElevation;

  void main() {
    float ripple = sin(vUv.x * 42.0 + uTime * 2.0) * sin(vUv.y * 42.0 - uTime * 1.5);
    float mixFactor = smoothstep(-0.18, 0.22, vElevation);
    vec3 color = mix(uDeepColor, uShallowColor, mixFactor);
    float glint = smoothstep(0.86, 1.0, ripple) * 0.35;
    color += uSunColor * glint;
    gl_FragColor = vec4(color, 0.88);
  }
`;
