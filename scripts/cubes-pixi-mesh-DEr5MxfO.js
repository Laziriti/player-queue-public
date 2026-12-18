import { Buffer as e, BufferUsage as t, Geometry as n, Mesh as r, State as i } from "../assets/vendor/pixi-8.23.0/pixi.min.mjs";
import { t as a } from "./pixi-background-mesh-DasfvQEx.js";
// scripts/visual-dialog/visual-effects/atmosphere/systems/effects/cubes/cubes-pixi-mesh.ts
var o = 1100, s = 50, c = `#version 300 es
    in vec2 aPosition;
    in vec4 aFace; // peak depth, delay, front/back vertex, material
    in vec2 aLocal;
    in vec3 aColor;
    in float aPeriod;
    uniform vec2 uSize;
    uniform vec2 uOrigin;
    uniform float uTime;
    out vec2 vPoint;
    out vec2 vLocal;
    out vec3 vColor;
    out float vHole;
    flat out float vMaterial;

    float bezier(float t, vec2 control) {
        float s = 1.0 - t;
        return 3.0 * s * t * (s * control.x + t * control.y) + t * t * t;
    }
    float ease(float x, vec4 curve) {
        float lo = 0.0, hi = 1.0;
        for (int i = 0; i < 10; i++) {
            float t = (lo + hi) * 0.5;
            if (bezier(t, curve.xz) < x) lo = t;
            else hi = t;
        }
        return bezier((lo + hi) * 0.5, curve.yw);
    }
    void main() {
        float phase = fract(max(0.0, uTime - aFace.y) / aPeriod);
        float push = 0.0;
        vHole = 0.0;
        if (phase >= 0.16 && phase < 0.34) {
            float rise = (phase - 0.16) / 0.18;
            push = ease(rise, vec4(0.25, 1.2, 0.4, 1.0));
            vHole = ease(rise, vec4(0.0, 0.0, 0.58, 1.0));
        } else if (phase >= 0.34 && phase < 0.84) {
            push = 1.0;
            if (phase > 0.64) push -= ease((phase - 0.64) / 0.20, vec4(0.42, 0.0, 0.58, 1.0));
            vHole = push;
        }
        float depth = aFace.z * mix(0.1, aFace.x, push);
        // CSS perspective is a scale about the mouse-controlled origin. Clip W also
        // makes the depth interpolation of intersecting side faces perspective-correct.
        float w = 1.0 - depth / ${o.toFixed(1)};
        vec2 point = aPosition - uOrigin * (1.0 - w);
        gl_Position = vec4(point.x / uSize.x * 2.0 - w, w - point.y / uSize.y * 2.0, -depth / 250.0, w);
        vPoint = aPosition;
        vLocal = aLocal;
        vColor = aColor;
        vMaterial = aFace.w;
    }
`, l = `#version 300 es
    in vec2 vPoint;
    in vec2 vLocal;
    in vec3 vColor;
    in float vHole;
    flat in float vMaterial;
    uniform sampler2D uTexture;
    uniform vec4 uCover;
    uniform float uCell;
    out vec4 color;
    void main() {
        if (vMaterial == 1.0) {
            vec2 edge = min(vLocal, uCell - vLocal);
            float distance = length(max(-edge, 0.0));
            float shadow = 0.7 * (1.0 - smoothstep(0.0, ${s.toFixed(1)}, distance));
            float inside = smoothstep(-0.5, 0.5, min(edge.x, edge.y));
            float alpha = vHole * mix(shadow, 1.0, inside);
            color = vec4(vec3(0.024, 0.020, 0.016) * alpha, alpha);
        } else if (vMaterial == 2.0) {
            color = vec4(vColor, 1.0);
        } else {
            color = texture(uTexture, (vPoint - uCover.xy) * uCover.zw);
        }
    }
`;
function u(e, t, n, r) {
	return [
		[e, t],
		[e + n, t],
		[e + n, t + r],
		[e, t + r]
	];
}
function d(e, t, n) {
	let r = [], i = [], { size: a, ox: o, top: s, width: c, height: l } = e, d = u(-50, -50, a + 100, a + 100), p = [
		0,
		0,
		0
	], m = [
		[
			11,
			9,
			7
		],
		[
			8,
			6,
			5
		],
		[
			6,
			5,
			4
		],
		[
			8,
			6,
			5
		]
	], h = [
		[
			74,
			65,
			54
		],
		[
			56,
			47,
			39
		],
		[
			36,
			30,
			24
		],
		[
			56,
			47,
			39
		]
	], g = (e, t, n, r, i, a, o, s, c) => {
		for (let l = 0; l < t.length; l++) e.push(...t[l], r, i, o[l], s, ...n[l], ...c[l].map((e) => e / 255), a);
	}, _ = [
		0,
		0,
		0,
		0
	], v = [
		1,
		1,
		1,
		1
	], y = [
		0,
		0,
		1,
		1
	], b = [
		p,
		p,
		p,
		p
	];
	if (n) {
		let e = u(0, 0, c, l);
		g(r, e, e, 0, 0, 1, _, 0, b);
	}
	let x = u(0, 0, a, a);
	for (let { col: e, row: n, push: c, delay: l, duration: f } of t) {
		let t = o + e * a, p = s + n * a, S = Math.round(c), C = u(t, p, a, a);
		g(r, d.map(([e, n]) => [t + e, p + n]), d, S, l, f, _, 1, b);
		for (let e = 0; e < C.length; e++) {
			let t = C[e], n = C[(e + 1) % C.length];
			g(i, [
				t,
				n,
				n,
				t
			], x, S, l, f, y, 2, [
				m[e],
				m[e],
				h[e],
				h[e]
			]);
		}
		g(i, C, x, S, l, f, v, 0, b);
	}
	return [f(r), f(i)];
}
function f(r) {
	let i = 12 * Float32Array.BYTES_PER_ELEMENT, a = new e({
		data: new Float32Array(r),
		usage: t.VERTEX
	}), o = new Uint16Array(r.length / 48 * 6);
	for (let e = 0; e < o.length / 6; e++) {
		let t = e * 4;
		o.set([
			t,
			t + 1,
			t + 2,
			t,
			t + 2,
			t + 3
		], e * 6);
	}
	let s = (e, t) => ({
		buffer: a,
		format: e,
		stride: i,
		offset: t
	});
	return new n({
		attributes: {
			aPosition: s("float32x2", 0),
			aFace: s("float32x4", 8),
			aLocal: s("float32x2", 24),
			aColor: s("float32x3", 32),
			aPeriod: s("float32", 44)
		},
		indexBuffer: o
	});
}
var p = class extends a {
	depthState;
	async init(e, t, n) {
		await super.init(e, t, n, {
			vertex: c,
			fragment: l,
			name: "vn-cubes",
			depth: !0,
			uniforms: {
				uOrigin: {
					value: /* @__PURE__ */ new Float32Array(2),
					type: "vec2<f32>"
				},
				uCell: {
					value: 0,
					type: "f32"
				},
				uTime: {
					value: 0,
					type: "f32"
				}
			}
		}), this.depthState = i.for2d(), this.depthState.depthTest = !0, this.depthState.depthMask = !0;
	}
	resize(e, t) {
		super.resize(e), this.uniforms.uCell = e.size, this.clearGeometry();
		let [n, i] = d(e, t, !!this.video);
		this.stage.addChild(new r({
			geometry: n,
			shader: this.shader
		}), new r({
			geometry: i,
			shader: this.shader,
			state: this.depthState
		}));
	}
	render(e, t, n) {
		this.uniforms.uTime = e, this.uniforms.uOrigin[0] = this.uniforms.uSize[0] * t, this.uniforms.uOrigin[1] = this.uniforms.uSize[1] * n, super.render();
	}
};
export { p as CubesPixiMesh };
