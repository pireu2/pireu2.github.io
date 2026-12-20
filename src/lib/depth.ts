// WebGL2 3D depth-map parallax layer (ported from charles-hero-effects/kit/depth.js)

const VERT = `#version 300 es
in vec2 p;
out vec2 uv;
void main() {
  uv = p * 0.5 + 0.5;
  gl_Position = vec4(p, 0., 1.);
}`;

const FRAG = `#version 300 es
precision highp float;
uniform sampler2D u_tex, u_litTex, u_depth;
uniform vec2 u_res, u_img, u_pos, u_shift, u_anchor, u_move;
uniform vec4 u_rect;
uniform float u_focus, u_zoom, u_scale, u_lit, u_opacity, u_clamp;
in vec2 uv;
out vec4 o;

vec2 fit(vec2 q) {
  if (u_rect.z > 0.) return (q - u_rect.xy) / u_rect.zw;
  float ia = u_img.x / u_img.y;
  float ca = u_res.x / u_res.y;
  vec2 t = q;
  if (ca > ia) {
    float v = ia / ca;
    t.y = u_pos.y * (1. - v) + q.y * v;
  } else {
    float v = ca / ia;
    t.x = u_pos.x * (1. - v) + q.x * v;
  }
  return t;
}

void main() {
  vec2 q = vec2(uv.x, 1. - uv.y);
  vec2 p = (q - u_anchor - u_move / u_res) / u_scale + u_anchor;
  vec2 k = u_shift / u_res;
  vec2 s = p;
  for (int i = 0; i < 12; i++) {
    float d = texture(u_depth, fit(s)).r - u_focus;
    s = u_anchor + (p - k * d - u_anchor) / (1. + u_zoom * d);
  }
  vec2 t = fit(s);
  float inside = u_clamp > .5 ? 1. : step(0., t.x) * step(t.x, 1.) * step(0., t.y) * step(t.y, 1.);
  t = clamp(t, vec2(0.0005), vec2(0.9995));
  vec4 c = mix(texture(u_tex, t), texture(u_litTex, t), u_lit);
  o = vec4(c.rgb * c.a, c.a) * u_opacity * inside;
}`;

export interface DepthLayerOptions {
  src: string;
  depth: string;
  lit?: string | null;
  position?: [number, number];
  shift?: [number, number];
  focus?: number;
  zoom?: number;
  scale?: number;
  anchor?: [number, number];
  move?: [number, number];
  rect?: [number, number, number, number] | ((w: number, h: number) => [number, number, number, number]) | null;
  litAmount?: number;
  opacity?: number;
  edge?: 'clamp' | 'clear';
}

export interface DepthLayerHandle {
  canvas: HTMLCanvasElement;
  image: HTMLImageElement;
  set: (patch: Partial<DepthLayerState>) => void;
  draw: () => void;
}

interface DepthLayerState {
  shift: [number, number];
  focus: number;
  zoom: number;
  scale: number;
  anchor: [number, number];
  move: [number, number];
  position: [number, number];
  rect: [number, number, number, number] | ((w: number, h: number) => [number, number, number, number]) | null;
  lit: number;
  opacity: number;
  edge: 'clamp' | 'clear';
}

async function loadImage(src: string): Promise<HTMLImageElement> {
  const im = new Image();
  im.crossOrigin = 'anonymous';
  im.src = src;
  await im.decode();
  return im;
}

export async function depthLayer(el: HTMLElement, opts: DepthLayerOptions): Promise<DepthLayerHandle> {
  const [im, dm, li] = await Promise.all([
    loadImage(opts.src),
    loadImage(opts.depth),
    opts.lit ? loadImage(opts.lit) : Promise.resolve(null),
  ]);

  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;';
  el.append(canvas);

  const gl = canvas.getContext('webgl2', {
    premultipliedAlpha: true,
    alpha: true,
    antialias: false,
    preserveDrawingBuffer: false,
  });
  if (!gl) {
    canvas.remove();
    throw new Error('WebGL2 unavailable');
  }

  const compile = (type: number, source: string) => {
    const shader = gl.createShader(type);
    if (!shader) throw new Error('Shader creation failed');
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      throw new Error(gl.getShaderInfoLog(shader) || 'Shader compile error');
    }
    return shader;
  };

  const prog = gl.createProgram();
  if (!prog) throw new Error('Program creation failed');
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  gl.useProgram(prog);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const bindTex = (unit: number, image: HTMLImageElement, mips: boolean) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    if (mips) gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mips ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  };

  bindTex(0, im, true);
  bindTex(1, li || im, true);
  bindTex(2, dm, false);

  const U = (name: string) => gl.getUniformLocation(prog, name);
  const st: DepthLayerState = {
    shift: opts.shift ?? [0, 0],
    focus: opts.focus ?? 0.12,
    zoom: opts.zoom ?? 0,
    scale: opts.scale ?? 1,
    anchor: opts.anchor ?? [0.5, 0.85],
    move: opts.move ?? [0, 0],
    position: opts.position ?? [0.5, 0.92],
    rect: opts.rect ?? null,
    lit: opts.litAmount ?? 0,
    opacity: opts.opacity ?? 1,
    edge: opts.edge ?? 'clamp',
  };

  const iw = im.naturalWidth || im.width;
  const ih = im.naturalHeight || im.height;

  const resize = () => {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.max(1, Math.round(el.clientWidth * dpr));
    canvas.height = Math.max(1, Math.round(el.clientHeight * dpr));
  };

  const draw = () => {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1i(U('u_tex'), 0);
    gl.uniform1i(U('u_litTex'), 1);
    gl.uniform1i(U('u_depth'), 2);
    gl.uniform2f(U('u_res'), el.clientWidth, el.clientHeight);
    gl.uniform2f(U('u_img'), iw, ih);
    gl.uniform2f(U('u_pos'), st.position[0], st.position[1]);
    const r = typeof st.rect === 'function' ? st.rect(el.clientWidth, el.clientHeight) : st.rect;
    gl.uniform4f(U('u_rect'), ...(r || [0, 0, 0, 0]));
    gl.uniform2f(U('u_shift'), st.shift[0], st.shift[1]);
    gl.uniform2f(U('u_anchor'), st.anchor[0], st.anchor[1]);
    gl.uniform2f(U('u_move'), st.move[0], st.move[1]);
    gl.uniform1f(U('u_focus'), st.focus);
    gl.uniform1f(U('u_zoom'), st.zoom);
    gl.uniform1f(U('u_scale'), st.scale);
    gl.uniform1f(U('u_lit'), li ? st.lit : 0);
    gl.uniform1f(U('u_opacity'), st.opacity);
    gl.uniform1f(U('u_clamp'), st.edge === 'clamp' ? 1 : 0);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  resize();
  draw();
  new ResizeObserver(() => requestAnimationFrame(() => { resize(); draw(); })).observe(el);

  return {
    canvas,
    image: im,
    set(patch) {
      Object.assign(st, patch);
      draw();
    },
    draw,
  };
}
