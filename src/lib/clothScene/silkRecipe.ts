import type { SceneFrame } from "./sceneDirector";

export const HOUSE_LAMP = {
  direction: [-0.34, 0.52, 0.78] as const,
  color: [1.0, 0.95, 0.86] as const,
};

export interface SilkPalette {
  warp: [number, number, number];
  weft: [number, number, number];
  gold: [number, number, number];
  opacity: number;
  lightMode: number;
  prevWarp?: [number, number, number];
  prevWeft?: [number, number, number];
  wipePos?: number;
  wipeDir?: number;
}

export const SILK_VERTEX_SHADER = `
attribute vec2 aPosition;
varying vec2 vUv;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

export const SILK_FRAGMENT_SHADER = `
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uPointer;
uniform float uScrollProgress;
uniform float uQuality;
uniform vec3 uLampDir;
uniform vec3 uLampColor;
uniform vec3 uWarpColor;
uniform vec3 uWeftColor;
uniform vec3 uPrevWarpColor;
uniform vec3 uPrevWeftColor;
uniform vec3 uGoldColor;
uniform float uOpacity;
uniform float uLightMode;
uniform float uWipePos;
uniform float uWipeDir;

float foldHeight(vec2 p) {
  float sway = uTime * 0.42 + uScrollProgress * 1.8;
  float pointerPull = (p.x - 0.5) * uPointer.x * 0.55 + (p.y - 0.5) * uPointer.y * 0.3;
  float f1 = sin(p.x * 6.5 + sway + p.y * 1.4 + pointerPull * 2.0) * 0.42;
  float f2 = sin(p.x * 13.0 - sway * 0.65 + p.y * 2.8) * 0.16;
  float f3 = cos(p.x * 23.0 + p.y * 4.2 + sway * 0.35) * 0.055;
  float rollingFold = 0.0;
  if (uWipePos > -0.05 && uWipePos < 1.05) {
    float dist = p.x - uWipePos;
    rollingFold = exp(-(dist * dist) / 0.0055) * 0.85;
  }
  return f1 + f2 + f3 + rollingFold;
}

void main() {
  vec2 aspect = vec2(uResolution.x / max(1.0, uResolution.y), 1.0);
  vec2 p = vUv * aspect;
  float eps = 0.004;
  float hC = foldHeight(vUv);
  float hX = foldHeight(vUv + vec2(eps, 0.0));
  float hY = foldHeight(vUv + vec2(0.0, eps));
  float dhdx = (hX - hC) / eps;
  float dhdy = (hY - hC) / eps;
  vec3 N = normalize(vec3(-dhdx * 0.28, -dhdy * 0.18, 1.0));
  vec3 V = normalize(vec3(uPointer.x * 0.18, uPointer.y * 0.12, 1.0));
  vec3 L = normalize(uLampDir);
  vec3 H = normalize(L + V);

  vec2 gatheredUv = p + vec2(dhdx * 0.022, dhdy * 0.022 * 0.35);

  vec3 activeWarp = uWarpColor;
  vec3 activeWeft = uWeftColor;
  if (uWipePos > -0.05 && uWipePos < 1.05) {
    float isNewSide = uWipeDir >= 0.0
      ? smoothstep(uWipePos + 0.015, uWipePos - 0.015, vUv.x)
      : smoothstep(uWipePos - 0.015, uWipePos + 0.015, vUv.x);
    activeWarp = mix(uPrevWarpColor, uWarpColor, isNewSide);
    activeWeft = mix(uPrevWeftColor, uWeftColor, isNewSide);
  }

  float ndotv = clamp(dot(N, V), 0.0, 1.0);
  vec3 silkBase = mix(activeWeft, activeWarp, smoothstep(0.32, 0.94, ndotv));

  float weaveScale = uQuality > 0.5 ? 160.0 : 95.0;
  float weave = 0.94 + 0.06 * (sin(gatheredUv.x * weaveScale) * 0.5 + sin(gatheredUv.y * weaveScale) * 0.5);
  silkBase *= weave;

  float ndotl = clamp(dot(N, L) * 0.55 + 0.45, 0.0, 1.0);
  float silkSpec = pow(max(dot(N, H), 0.0), 10.0) * 0.22;

  float motifGrid = sin(gatheredUv.x * 24.0) * cos(gatheredUv.y * 24.0);
  float butti = smoothstep(0.76, 0.92, motifGrid);
  float zariBorder = smoothstep(0.14, 0.04, abs(vUv.y - 0.11));
  float goldMask = clamp(max(butti * 0.55, zariBorder * 0.85), 0.0, 1.0);

  float metalFacing = max(dot(N, L), 0.0);
  float metalSpec = pow(max(dot(N, H), 0.0), 36.0);
  vec3 dullGold = uGoldColor * (0.28 + 0.42 * metalFacing);
  vec3 brightGold = mix(dullGold, vec3(1.0, 0.94, 0.76), clamp(metalSpec * 1.45, 0.0, 1.0));

  vec3 litSilk = silkBase * (0.45 + 0.55 * ndotl) * uLampColor + uLampColor * silkSpec;
  vec3 color = mix(litSilk, brightGold, goldMask);
  color *= mix(0.76, 1.06, smoothstep(-0.6, 0.55, hC));

  gl_FragColor = vec4(color, uOpacity);
}
`;

export interface SilkProgramState {
  program: WebGLProgram;
  buffer: WebGLBuffer;
  aPosition: number;
  uTime: WebGLUniformLocation | null;
  uResolution: WebGLUniformLocation | null;
  uPointer: WebGLUniformLocation | null;
  uScrollProgress: WebGLUniformLocation | null;
  uQuality: WebGLUniformLocation | null;
  uLampDir: WebGLUniformLocation | null;
  uLampColor: WebGLUniformLocation | null;
  uWarpColor: WebGLUniformLocation | null;
  uWeftColor: WebGLUniformLocation | null;
  uPrevWarpColor: WebGLUniformLocation | null;
  uPrevWeftColor: WebGLUniformLocation | null;
  uGoldColor: WebGLUniformLocation | null;
  uOpacity: WebGLUniformLocation | null;
  uLightMode: WebGLUniformLocation | null;
  uWipePos: WebGLUniformLocation | null;
  uWipeDir: WebGLUniformLocation | null;
}

function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("Unable to create WebGL shader");
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const info = gl.getShaderInfoLog(shader) || "Shader compile error";
    gl.deleteShader(shader);
    throw new Error(info);
  }
  return shader;
}

export function createSilkProgram(gl: WebGLRenderingContext): SilkProgramState {
  const vs = compileShader(gl, gl.VERTEX_SHADER, SILK_VERTEX_SHADER);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, SILK_FRAGMENT_SHADER);
  const program = gl.createProgram();
  if (!program) throw new Error("Unable to create WebGL program");
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const info = gl.getProgramInfoLog(program) || "Program link error";
    gl.deleteProgram(program);
    throw new Error(info);
  }
  const buffer = gl.createBuffer();
  if (!buffer) throw new Error("Unable to create WebGL vertex buffer");
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
    gl.STATIC_DRAW
  );
  return {
    program,
    buffer,
    aPosition: gl.getAttribLocation(program, "aPosition"),
    uTime: gl.getUniformLocation(program, "uTime"),
    uResolution: gl.getUniformLocation(program, "uResolution"),
    uPointer: gl.getUniformLocation(program, "uPointer"),
    uScrollProgress: gl.getUniformLocation(program, "uScrollProgress"),
    uQuality: gl.getUniformLocation(program, "uQuality"),
    uLampDir: gl.getUniformLocation(program, "uLampDir"),
    uLampColor: gl.getUniformLocation(program, "uLampColor"),
    uWarpColor: gl.getUniformLocation(program, "uWarpColor"),
    uWeftColor: gl.getUniformLocation(program, "uWeftColor"),
    uPrevWarpColor: gl.getUniformLocation(program, "uPrevWarpColor"),
    uPrevWeftColor: gl.getUniformLocation(program, "uPrevWeftColor"),
    uGoldColor: gl.getUniformLocation(program, "uGoldColor"),
    uOpacity: gl.getUniformLocation(program, "uOpacity"),
    uLightMode: gl.getUniformLocation(program, "uLightMode"),
    uWipePos: gl.getUniformLocation(program, "uWipePos"),
    uWipeDir: gl.getUniformLocation(program, "uWipeDir"),
  };
}

export function drawSilkFrame(
  gl: WebGLRenderingContext,
  state: SilkProgramState,
  frame: SceneFrame,
  palette: SilkPalette
) {
  gl.useProgram(state.program);
  gl.bindBuffer(gl.ARRAY_BUFFER, state.buffer);
  gl.enableVertexAttribArray(state.aPosition);
  gl.vertexAttribPointer(state.aPosition, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  gl.uniform1f(state.uTime, frame.time);
  gl.uniform2f(state.uResolution, frame.canvas.width, frame.canvas.height);
  gl.uniform2f(state.uPointer, frame.pointer.smoothX, frame.pointer.smoothY);
  gl.uniform1f(state.uScrollProgress, frame.sectionProgress);
  gl.uniform1f(state.uQuality, frame.qualityTier > 0 ? 1.0 : 0.0);
  gl.uniform3f(state.uLampDir, ...HOUSE_LAMP.direction);
  gl.uniform3f(state.uLampColor, ...HOUSE_LAMP.color);
  gl.uniform3f(state.uWarpColor, ...palette.warp);
  gl.uniform3f(state.uWeftColor, ...palette.weft);
  gl.uniform3f(state.uPrevWarpColor, ...(palette.prevWarp ?? palette.warp));
  gl.uniform3f(state.uPrevWeftColor, ...(palette.prevWeft ?? palette.weft));
  gl.uniform3f(state.uGoldColor, ...palette.gold);
  gl.uniform1f(state.uOpacity, palette.opacity);
  gl.uniform1f(state.uLightMode, palette.lightMode);
  gl.uniform1f(state.uWipePos, palette.wipePos ?? -1.0);
  gl.uniform1f(state.uWipeDir, palette.wipeDir ?? 1.0);
  gl.drawArrays(gl.TRIANGLES, 0, 6);
}

export function disposeSilkProgram(gl: WebGLRenderingContext, state: SilkProgramState) {
  gl.deleteBuffer(state.buffer);
  gl.deleteProgram(state.program);
}
