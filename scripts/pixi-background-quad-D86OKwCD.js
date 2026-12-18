import { Geometry as e, Mesh as t } from "../assets/vendor/pixi-8.23.0/pixi.min.mjs";
import { t as n } from "./pixi-background-mesh-DasfvQEx.js";
// scripts/visual-dialog/visual-effects/atmosphere/systems/effects/background/pixi-background-quad.ts
var r = "#version 300 es\n    in vec2 aPosition;\n    uniform vec2 uSize;\n    out vec2 vPoint;\n    void main() {\n        vPoint = aPosition * uSize;\n        gl_Position = vec4(aPosition.x * 2.0 - 1.0, 1.0 - aPosition.y * 2.0, 0.0, 1.0);\n    }\n";
function i() {
	return new e({
		attributes: { aPosition: {
			buffer: new Float32Array([
				0,
				0,
				1,
				0,
				1,
				1,
				0,
				1
			]),
			format: "float32x2"
		} },
		indexBuffer: new Uint16Array([
			0,
			1,
			2,
			0,
			2,
			3
		])
	});
}
var a = class extends n {
	async init(e, n, a, { fragment: o, name: s, uniforms: c }) {
		await super.init(e, n, a, {
			vertex: r,
			fragment: o,
			name: s,
			uniforms: c
		}), this.stage.addChild(new t({
			geometry: i(),
			shader: this.shader
		}));
	}
};
export { i as n, r, a as t };
