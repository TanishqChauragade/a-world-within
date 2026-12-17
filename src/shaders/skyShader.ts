export const skyVertexShader = /* glsl */ `
  varying vec3 vWorldPosition;
  void main() {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

export const skyFragmentShader = /* glsl */ `
  uniform vec3 uTopColor;
  uniform vec3 uHorizonColor;
  uniform vec3 uBottomColor;
  varying vec3 vWorldPosition;

  void main() {
    float h = normalize(vWorldPosition).y;
    vec3 col = mix(uHorizonColor, uTopColor, smoothstep(0.0, 0.72, max(h, 0.0)));
    col = mix(col, uBottomColor, smoothstep(0.0, -0.4, min(h, 0.0)));
    gl_FragColor = vec4(col, 1.0);
  }
`;
