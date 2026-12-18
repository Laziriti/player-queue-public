import { Mesh as e, Shader as t } from "../assets/vendor/pixi-8.23.0/pixi.min.mjs";
import { t as n } from "./pixi-scene-surface-C_FxGIxs.js";
// scripts/visual-dialog/visual-effects/atmosphere/systems/effects/glass/glass-surface.ts
var r = class extends n {
	program;
	uniforms;
	build;
	meshWidth;
	meshHeight;
	time;
	values;
	shader;
	mesh;
	constructor(e, t, n) {
		super(), this.program = e, this.uniforms = {
			uSize: {
				value: /* @__PURE__ */ new Float32Array(2),
				type: "vec2<f32>"
			},
			uTime: {
				value: 0,
				type: "f32"
			},
			...t
		}, this.build = n;
	}
	resize(e, t) {
		(this.renderer.width !== Math.max(1, e) || this.renderer.height !== Math.max(1, t) || this.meshWidth !== this.width || this.meshHeight !== this.height) && (super.resize(e, t), this.time !== void 0 && this.draw(this.time));
	}
	draw(e) {
		this.time = e, this.width && this.height && ((this.meshWidth !== this.width || this.meshHeight !== this.height) && this.#e(), this.values.uTime = e, this.present());
	}
	#e() {
		let { width: n, height: r } = this;
		this.#t(), this.shader ??= t.from({
			gl: this.program,
			resources: { glass: this.uniforms }
		}), this.values = this.shader.resources.glass.uniforms, this.values.uSize.set([n, r]), this.mesh = new e({
			geometry: this.build(n, r, this.values),
			shader: this.shader
		}), this.stage.addChild(this.mesh), this.meshWidth = n, this.meshHeight = r;
	}
	#t() {
		this.mesh &&= (this.stage.removeChild(this.mesh), this.mesh.geometry.destroy(!0), this.mesh.destroy(), null);
	}
	destroy() {
		this.#t(), this.shader?.destroy(), this.shader = null, super.destroy();
	}
};
export { r as t };
