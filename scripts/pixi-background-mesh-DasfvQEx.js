import { CanvasSource as e, Container as t, ImageSource as n, Shader as r, VideoSource as i, WebGLRenderer as a } from "../assets/vendor/pixi-8.23.0/pixi.min.mjs";
// scripts/visual-dialog/visual-effects/atmosphere/systems/effects/background/pixi-background-mesh.ts
var o = class {
	depth = !1;
	context;
	renderer;
	stage;
	shader;
	video;
	svg;
	source;
	uniforms;
	present;
	videoTime;
	frameRequest;
	async init(o, s, c, { vertex: l, fragment: u, name: d, uniforms: f, depth: p = !1 }) {
		this.depth = p;
		let m = o.getContext("webgl2", {
			alpha: !0,
			depth: p,
			stencil: !0,
			antialias: !1
		});
		if (this.context = m, !m || p && !m.getContextAttributes()?.depth) throw Error("Required WebGL 2 capabilities are unavailable");
		if (this.renderer = new a(), await this.renderer.init({
			canvas: o,
			context: m,
			backgroundAlpha: 0,
			depth: p,
			resolution: window.devicePixelRatio
		}), this.stage = new t(), c === "video") {
			if (!(s instanceof HTMLVideoElement)) throw TypeError("Expected a video texture");
			this.video = s;
			let e = new i({
				resource: this.video,
				autoLoad: !1,
				autoPlay: !1
			});
			e.autoUpdate = !1, this.source = e;
		} else if (s instanceof HTMLImageElement) c === "svg" ? (this.svg = s, this.source = new e({ resource: document.createElement("canvas") })) : this.source = new n({ resource: s });
		else throw TypeError("Expected an image texture");
		this.shader = r.from({
			gl: {
				vertex: l,
				fragment: u,
				name: d,
				preferredFragmentPrecision: "highp"
			},
			resources: {
				uTexture: this.source,
				scene: {
					uSize: {
						value: /* @__PURE__ */ new Float32Array(2),
						type: "vec2<f32>"
					},
					uCover: {
						value: /* @__PURE__ */ new Float32Array(4),
						type: "vec4<f32>"
					},
					...f
				}
			}
		}), this.uniforms = this.shader.resources.scene.uniforms;
	}
	resize({ width: e, height: t }, ...n) {
		let r = window.devicePixelRatio;
		this.renderer.resize(e, t, r), this.uniforms.uSize.set([e, t]);
		let i = this.svg?.naturalWidth ?? this.source.width, a = this.svg?.naturalHeight ?? this.source.height, o = Math.max(e / i, t / a), s = i * o, c = a * o;
		if (this.svg) {
			let e = this.source.resource;
			this.source.resize(Math.ceil(s * r), Math.ceil(c * r)), e.getContext("2d").drawImage(this.svg, 0, 0, e.width, e.height), this.source.update();
		}
		this.uniforms.uCover.set([
			(e - s) / 2,
			(t - c) / 2,
			1 / s,
			1 / c
		]);
	}
	render(...e) {
		this.video && this.video.readyState >= 2 && !this.video.requestVideoFrameCallback && this.video.currentTime !== this.videoTime && (this.videoTime = this.video.currentTime, this.source.update()), this.present ? this.present(this.renderer, this.stage) : this.renderer.render({ container: this.stage });
	}
	checkUpload() {
		let e = this.renderer.gl, t = e.getError();
		if (t !== e.NO_ERROR) throw Error(`Background texture upload failed (WebGL ${t})`);
	}
	watchVideo(e) {
		let t = this.video;
		if (!t?.requestVideoFrameCallback) return;
		let n = () => {
			this.source.update(), e?.(), this.source.destroyed || (this.frameRequest = t.requestVideoFrameCallback(n));
		};
		this.frameRequest = t.requestVideoFrameCallback(n);
	}
	clearGeometry() {
		for (let e of this.stage?.removeChildren() ?? []) e.geometry?.destroy(!0), e.destroy();
	}
	destroy() {
		this.frameRequest != null && this.video?.cancelVideoFrameCallback(this.frameRequest), this.clearGeometry(), this.stage?.destroy(), this.shader?.destroy(), this.video && (this.source.resource = null), this.source?.destroy(), this.renderer?.gl ? this.renderer.destroy() : this.context?.getExtension("WEBGL_lose_context")?.loseContext();
	}
};
export { o as t };
