import { GlProgram as e, Mesh as t, Shader as n, UniformGroup as r } from "../assets/vendor/pixi-8.23.0/pixi.min.mjs";
import { n as i, r as a } from "./pixi-background-quad-D86OKwCD.js";
// scripts/visual-dialog/visual-effects/atmosphere/systems/effects/timed-scene-mesh.ts
var o = class {
	uniforms;
	shader;
	mesh;
	constructor(o, { name: s, fragment: c, uniforms: l }) {
		this.uniforms = new r({
			...l,
			uSize: {
				value: /* @__PURE__ */ new Float32Array(2),
				type: "vec2<f32>"
			},
			uTime: {
				value: 0,
				type: "f32"
			}
		}), this.shader = new n({
			glProgram: e.from({
				vertex: a,
				fragment: c,
				name: s
			}),
			resources: { scene: this.uniforms }
		}), this.mesh = new t({
			geometry: i(),
			shader: this.shader
		}), o.addChild(this.mesh);
	}
	render(e, t) {
		let { uniforms: n } = this.uniforms;
		n.uSize[0] = e.renderer.width, n.uSize[1] = e.renderer.height, n.uTime = t, e.present();
	}
	destroy() {
		this.mesh.geometry.destroy(!0), this.mesh.destroy(), this.shader.destroy();
	}
};
export { o as t };
