import { t as e } from "./pixi-background-quad-D86OKwCD.js";
import { t } from "./easing-clG9C_9h.js";
// scripts/visual-dialog/visual-effects/atmosphere/systems/effects/kaleidoscope-pixi-mesh.ts
var n = 6, r = 6, i = 32, a = 60;
function o(e, t) {
	let i = Math.PI / n, a = r * Math.PI / 180, o = e / 2, s = t / 2, c = Math.hypot(o, s), l = 1;
	for (let e = 0; e <= 24; e++) {
		let t = -i + 2 * i * e / 24;
		for (let e of [a, -a]) {
			let n = c * Math.cos(t), r = c * Math.sin(t), i = n * Math.cos(e) + r * Math.sin(e), a = -n * Math.sin(e) + r * Math.cos(e);
			l = Math.max(l, Math.abs(i) / o, Math.abs(a) / s);
		}
	}
	return Math.max(1.05, l * 1.06);
}
var s = 2 * Math.PI, c = r * Math.PI / 180, l = `#version 300 es
    in vec2 vPoint;
    uniform sampler2D uTexture;
    uniform vec2 uSize;
    uniform vec4 uCover;
    uniform float uZoom;
    uniform float uSpin;
    uniform float uSway;
    out vec4 color;
    void main() {
        const float segment = ${s / n};
        vec2 polarPoint = vPoint - uSize * 0.5;
        float angle = atan(polarPoint.y, polarPoint.x) - uSpin;
        float wedge = floor(angle / segment + 0.5);
        float localAngle = angle - wedge * segment;
        // Consecutive wedges sample the same edge from opposite directions.
        localAngle = (mod(wedge, 2.0) < 1.0 ? localAngle : -localAngle) - uSway;
        vec2 p = uSize * 0.5 + length(polarPoint) / uZoom * vec2(cos(localAngle), sin(localAngle));
        color = texture(uTexture, (p - uCover.xy) * uCover.zw);
    }
`, u = [
	.42,
	0,
	.58,
	1
], d = class extends e {
	async init(e, t, n) {
		await super.init(e, t, n, {
			fragment: l,
			name: "vn-kaleidoscope",
			uniforms: {
				uZoom: {
					value: 1,
					type: "f32"
				},
				uSpin: {
					value: 0,
					type: "f32"
				},
				uSway: {
					value: 0,
					type: "f32"
				}
			}
		});
	}
	resize(e) {
		super.resize(e), this.uniforms.uZoom = o(e.width, e.height);
	}
	render(e) {
		let n = e % i / i, r = 1 - Math.abs(2 * n - 1);
		this.uniforms.uSpin = e % a / a * s, this.uniforms.uSway = c * (2 * t(u, r) - 1), super.render();
	}
};
export { d as KaleidoscopePixiMesh };
