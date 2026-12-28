import { c as e, t } from "./pixi-ghost-trails-DHiYerH2.js";
// scripts/visual-dialog/visual-effects/atmosphere/systems/canvas/pixi-quad-batch.ts
var n = 12, r = Float32Array.BYTES_PER_ELEMENT, i = class {
	mesh;
	geometry;
	shader;
	instances;
	data;
	count = 0;
	constructor(e, t, i, a, o) {
		let { Buffer: s, BufferUsage: c, Geometry: l, Mesh: u } = e;
		this.data = new Float32Array(n * i), this.instances = new s({
			data: this.data,
			usage: c.VERTEX | c.COPY_DST
		});
		let d = (e, t) => ({
			buffer: this.instances,
			format: e,
			offset: t * r,
			stride: n * r,
			instance: !0
		});
		this.geometry = new l({
			attributes: {
				aPosition: {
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
				},
				aOrigin: d("float32x2", 0),
				aAxes: d("float32x4", 2),
				[a]: d("float32x4", 6),
				[o]: d("float32x2", 10)
			},
			indexBuffer: new Uint16Array([
				0,
				1,
				2,
				0,
				2,
				3
			])
		}), this.shader = t, this.mesh = new u({
			geometry: this.geometry,
			shader: t
		});
	}
	addQuad(e, t, r, i, a) {
		let o = this.count++ * n;
		if (o === this.data.length) {
			let e = new Float32Array(this.data.length * 2);
			e.set(this.data), this.data = e;
		}
		let { a: s, b: c, c: l, d: u, tx: d, ty: f } = e, p = this.data;
		return p[o] = d + s * t + l * r, p[o + 1] = f + c * t + u * r, p[o + 2] = s * i, p[o + 3] = c * i, p[o + 4] = l * a, p[o + 5] = u * a, o + 6;
	}
	upload() {
		this.mesh.visible = this.count > 0, this.count && (this.geometry.instanceCount = this.count, this.instances.setDataWithSize(this.data, this.count * n, !0));
	}
	destroy() {
		this.mesh.removeFromParent(), this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy();
	}
}, a = "#version 300 es\n    in vec2 aPosition;\n    in vec2 aOrigin;\n    in vec4 aAxes;\n    in vec4 aFrames;\n    in vec2 aBlend;\n    uniform mat3 uProjectionMatrix;\n    uniform mat3 uWorldTransformMatrix;\n    uniform vec2 uTile;\n    out vec2 vFirst;\n    out vec2 vNext;\n    flat out vec2 vBlend;\n\n    void main() {\n        vec2 point = aOrigin + aPosition.x * aAxes.xy + aPosition.y * aAxes.zw;\n        vec3 projected = uProjectionMatrix * uWorldTransformMatrix * vec3(point, 1.0);\n        gl_Position = vec4(projected.xy, 0.0, 1.0);\n        vec2 local = aPosition * uTile;\n        vFirst = aFrames.xy + local;\n        vNext = aFrames.zw + local;\n        vBlend = aBlend;\n    }\n", o = "#version 300 es\n    precision mediump float;\n    uniform sampler2D uAtlas;\n    in vec2 vFirst;\n    in vec2 vNext;\n    flat in vec2 vBlend;\n    out vec4 color;\n\n    void main() {\n        // Atlas texels are premultiplied. Blend color and coverage together before compositing the puff.\n        color = mix(texture(uAtlas, vFirst), texture(uAtlas, vNext), vBlend.x) * vBlend.y;\n    }\n", s = class extends i {
	uvX;
	uvY;
	constructor(e, t, n) {
		let r = 1 / t.width, i = 1 / t.height, s = e.Shader.from({
			gl: {
				vertex: a,
				fragment: o,
				name: "vn-puff-blend"
			},
			resources: {
				uAtlas: t,
				puff: { uTile: {
					value: new Float32Array([(n.width - 1) * r, (n.height - 1) * i]),
					type: "vec2<f32>"
				} }
			}
		});
		super(e, s, 32, "aFrames", "aBlend"), this.uvX = r, this.uvY = i;
	}
	add(e, t, n, r, i, a, o, s, c) {
		let l = this.addQuad(e, a, o, s, c), u = this.data;
		u[l] = (n.x + .5) * this.uvX, u[l + 1] = (n.y + .5) * this.uvY, u[l + 2] = (r.x + .5) * this.uvX, u[l + 3] = (r.y + .5) * this.uvY, u[l + 4] = i, u[l + 5] = t;
	}
}, c = "#version 300 es\n    in vec2 aPosition;\n    in vec2 aOrigin;\n    in vec4 aAxes;\n    in vec4 aLight;\n    in vec2 aPath;\n    uniform mat3 uProjectionMatrix;\n    uniform mat3 uWorldTransformMatrix;\n    out vec2 vUV;\n    flat out vec4 vLight;\n    flat out vec2 vPath;\n\n    void main() {\n        vec2 point = aOrigin + aPosition.x * aAxes.xy + aPosition.y * aAxes.zw;\n        vec3 projected = uProjectionMatrix * uWorldTransformMatrix * vec3(point, 1.0);\n        gl_Position = vec4(projected.xy, 0.0, 1.0);\n        vUV = aPosition;\n        vLight = aLight;\n        vPath = aPath;\n    }\n", l = "#version 300 es\n    precision highp float;\n    in vec2 vUV;\n    flat in vec4 vLight;\n    flat in vec2 vPath;\n    out vec4 color;\n\n    float glow(float distance, float width) {\n        float d = distance / width;\n        return exp(-d * d);\n    }\n\n    float thinGlow(float distance, float width, float pixelWidth) {\n        float filteredWidth = length(vec2(width, 0.5 * pixelWidth));\n        return (width / filteredWidth) * glow(distance, filteredWidth);\n    }\n\n    float hash(float n) {\n        return fract(sin(n * 127.1) * 43758.5453);\n    }\n\n    float noise(float x, float seed) {\n        float cell = floor(x);\n        float f = fract(x);\n        return mix(hash(cell + seed), hash(cell + seed + 1.0), f * f * (3.0 - 2.0 * f));\n    }\n\n    // Same normalized distance profile as meteor() in particle-motion.ts.\n    const float startSpeed = 0.78;\n    const float accelerationTerm = 1.0 - startSpeed;\n\n    float distanceAt(float age) {\n        return age * (startSpeed + accelerationTerm * age);\n    }\n\n    float ageAt(float distance) {\n        return 2.0 * distance / (startSpeed + sqrt(startSpeed * startSpeed + 4.0 * accelerationTerm * distance));\n    }\n\n    void main() {\n        float age = vLight.y;\n        float seed = vLight.z;\n        bool comet = vLight.w > 0.5;\n        // Local distances are fractions of the quad width. The head sits on the path.\n        vec2 p = vec2(vUV.x - 0.83, (vUV.y - 0.5) * 0.46);\n        float curvature = vPath.x;\n        float along = clamp(-p.x, 0.0, 0.83);\n        float sine = along * curvature;\n        float cosine = sqrt(1.0 - sine * sine);\n        // Project backward along the circle in the head's tangent frame.\n        float arc = asin(sine) / curvature;\n        float crossPath = p.y - along * sine / (1.0 + cosine);\n        float pixelWidth = fwidth(crossPath);\n        float travelled = distanceAt(age);\n        float emitted = ageAt(max(0.0, travelled - arc / vPath.y));\n        float lag = age - emitted;\n        float grain = noise(34.0 * emitted, seed * 111.0);\n        float veil = noise(12.0 * emitted + 17.0, seed * 63.0);\n        float tip = (1.0 - smoothstep(0.0, 0.018, p.x)) * (1.0 - smoothstep(0.49, 0.82, along));\n        float radius = length(vec2(p.x * 0.79, p.y));\n        vec3 light;\n\n        if (comet) {\n            vec3 ice = mix(vec3(0.35, 0.91, 0.95), vec3(0.53, 0.72, 1.0), seed);\n            vec3 mist = mix(vec3(0.40, 0.49, 0.82), vec3(0.63, 0.49, 0.82), seed);\n            float emission = smoothstep(0.01, 0.23, emitted) * (1.0 - smoothstep(0.58, 0.88, emitted));\n            float spread = smoothstep(0.0, 0.36, lag);\n            float sway = (veil - 0.5) * 0.045 * spread;\n            float dust = glow(crossPath + sway + 0.039 * spread, 0.014 + 0.046 * spread);\n            float ion = thinGlow(crossPath - sway - 0.014 * spread, 0.0045 + 0.009 * spread, pixelWidth);\n            float ribbon = thinGlow(crossPath + 0.028 * spread - sway * 0.6, 0.004 + 0.012 * spread, pixelWidth);\n            float persistence = 1.0 - smoothstep(0.06, 0.42, lag);\n            light = tip * emission * (mist * dust * (0.16 + 0.30 * veil) * persistence\n                + ice * (0.44 + 0.33 * grain) * ion * persistence * persistence\n                + ice * 0.24 * ribbon * veil * spread * persistence);\n\n            for (int i = 0; i < 7; i++) {\n                float key = seed * 101.0 + float(i) * 7.3;\n                float birth = 0.18 + 0.56 * (float(i) + hash(key)) / 7.0;\n                float sparkAge = max(0.0, age - birth);\n                float sparkArc = (travelled - distanceAt(birth)) * vPath.y + sparkAge * 0.09;\n                float spreadY = (hash(key + 5.0) - 0.52) * sparkAge * 0.51;\n                float speck = glow(arc - sparkArc, 0.006 + 0.007 * hash(key + 8.0))\n                    * thinGlow(crossPath - spreadY, 0.0026, pixelWidth);\n                float life = smoothstep(0.01, 0.065, sparkAge) * (1.0 - smoothstep(0.08, 0.31, sparkAge));\n                light += ice * speck * life * (0.16 + 0.44 * hash(key + 2.0)) * tip;\n            }\n            float head = smoothstep(0.025, 0.28, age) * (1.0 - smoothstep(0.49, 0.78, age));\n            light += head * (ice * (0.34 * glow(radius, 0.043) + 0.66 * glow(radius, 0.015))\n                + vec3(1.0, 0.99, 0.94) * 2.65 * glow(radius, 0.0068));\n        } else {\n            vec3 halo = mix(vec3(0.40, 0.64, 1.0), vec3(0.86, 0.59, 0.98), seed);\n            vec3 wake = mix(vec3(0.86, 0.94, 1.0), vec3(1.0, 0.71, 0.50), smoothstep(0.01, 0.24, lag));\n            float peakAge = 0.32 + 0.18 * seed;\n            float emission = glow(emitted - peakAge, 0.14 + 0.052 * seed) * smoothstep(0.0, 0.09, emitted);\n            float persistence = pow(1.0 - smoothstep(0.01, 0.35, lag), 1.5);\n            float thread = thinGlow(crossPath, mix(0.0048, 0.0016, smoothstep(0.0, 0.30, lag)), pixelWidth);\n            float vapor = glow(crossPath - (veil - 0.5) * 0.008, 0.012 + 0.036 * lag);\n            light = tip * emission * persistence * (wake * thread * (0.53 + 0.59 * grain) + halo * vapor * 0.19);\n            float head = glow(age - peakAge, 0.094 + 0.032 * seed);\n            light += head * (vec3(1.0, 0.99, 0.94) * 3.15 * glow(radius, 0.007)\n                + halo * (0.53 * glow(radius, 0.020) + 0.12 * glow(radius, 0.047)));\n        }\n\n        // Premultiplied emission and coverage for the transparent particle layer and its tint filter.\n        float peak = max(light.r, max(light.g, light.b));\n        float edge = smoothstep(0.0, 0.08, min(vUV.x, 1.0 - vUV.x))\n            * smoothstep(0.0, 0.12, min(vUV.y, 1.0 - vUV.y));\n        float alpha = (1.0 - exp(-peak)) * edge * vLight.x;\n        color = vec4(light * (alpha / max(peak, 0.0001)), alpha);\n    }\n", u = class extends i {
	constructor(e) {
		let t = e.Shader.from({ gl: {
			vertex: c,
			fragment: l,
			name: "vn-meteor-light"
		} });
		super(e, t, 16, "aLight", "aPath");
	}
	add(e, t, n, r, i, a, o) {
		let s = this.addQuad(e, -.83 * t, -.5 * n, t, n), c = this.data;
		c[s] = r, c[s + 1] = i.frame, c[s + 2] = a, c[s + 3] = +!!o, c[s + 4] = i.curvature, c[s + 5] = i.pathLength;
	}
}, d = "WorkerGlobalScope" in self && typeof document > "u", f = d ? await import("../assets/vendor/pixi-8.23.0/webworker.min.mjs") : await import("../assets/vendor/pixi-8.23.0/pixi.min.mjs"), { CanvasSource: p, Container: m, Filter: h, GlProgram: g, ImageSource: _, Matrix: v, Rectangle: y, Sprite: b, Texture: x, UniformGroup: S, WebGLRenderer: C, defaultFilterVert: w } = f;
d && f.DOMAdapter.set(f.WebWorkerAdapter);
var T = "\n    in vec2 vTextureCoord;\n    uniform sampler2D uTexture;\n    uniform vec4 uTint;\n    out vec4 finalColor;\n\n    void main() {\n        vec4 source = texture(uTexture, vTextureCoord);\n        // The texture is premultiplied, so the peak channel already includes alpha.\n        float value = max(max(source.r, source.g), source.b);\n        finalColor = vec4(mix(source.rgb, value * uTint.rgb, uTint.a), source.a);\n    }\n", E = class {
	transform;
	spriteTransform;
	solidTexture;
	globalAlpha;
	used;
	sprites;
	textures;
	puffs;
	ghostTrails;
	meteors;
	context;
	renderer;
	stage;
	abort;
	tintFilter;
	tintUniforms;
	destroyed;
	constructor(e = !1) {
		this.transform = new v(), this.spriteTransform = new v(), this.sprites = [], this.textures = /* @__PURE__ */ new Map(), this.puffs = /* @__PURE__ */ new Map(), this.solidTexture = e, this.globalAlpha = 1, this.used = 0;
	}
	async init(e, t) {
		let n = e.getContext("webgl2", {
			alpha: !0,
			depth: !1,
			stencil: !0,
			antialias: !1
		});
		if (!n) throw Error("WebGL 2 unavailable for particles");
		this.context = n, this.renderer = new C(), await this.renderer.init({
			canvas: e,
			context: n,
			backgroundAlpha: 0
		}), this.stage = new m(), this.stage.filterArea = new y(0, 0, this.renderer.width, this.renderer.height), this.abort = new AbortController(), e.addEventListener("webglcontextlost", t, { signal: this.abort.signal });
	}
	resize(e, t) {
		this.renderer.resize(Math.max(1, e), Math.max(1, t)), this.stage.filterArea.width = this.renderer.width, this.stage.filterArea.height = this.renderer.height;
	}
	clearRect() {
		this.used = 0, this.ghostTrails && (this.ghostTrails.used = 0), this.meteors && (this.meteors.count = 0);
		for (let e of this.puffs.values()) e.count = 0;
	}
	setGhostTrailCapacity(e) {
		this.ghostTrails?.destroy(), this.ghostTrails = e ? new t(f, e) : null, this.ghostTrails && this.stage.addChildAt(this.ghostTrails.mesh, 0);
	}
	setTransform(...e) {
		this.transform.set(...e);
	}
	translate(e, t) {
		let { a: n, b: r, c: i, d: a } = this.transform;
		this.transform.tx += n * e + i * t, this.transform.ty += r * e + a * t;
	}
	rotate(e) {
		let { a: t, b: n, c: r, d: i, tx: a, ty: o } = this.transform, s = Math.sin(e), c = Math.cos(e);
		this.transform.set(t * c + r * s, n * c + i * s, r * c - t * s, i * c - n * s, a, o);
	}
	scale(e, t) {
		this.transform.a *= e, this.transform.b *= e, this.transform.c *= t, this.transform.d *= t;
	}
	#e(t) {
		let n = this.textures.get(t);
		if (!n) {
			let r = this.solidTexture ? e(t) : t;
			n = new x({ source: new ("getContext" in r ? p : _)({ resource: r }) }), this.textures.set(t, n);
		}
		return n;
	}
	setSolidTexture(e) {
		this.solidTexture !== e && (this.solidTexture = e, this.resetTextures());
	}
	setTint(e, t) {
		t ? (this.tintFilter ||= (this.tintUniforms = new S({ uTint: {
			value: /* @__PURE__ */ new Float32Array(4),
			type: "vec4<f32>"
		} }), new h({
			glProgram: g.from({
				vertex: w,
				fragment: T,
				name: "vn-particle-tint"
			}),
			resources: { tintUniforms: this.tintUniforms }
		})), this.tintUniforms.uniforms.uTint.set([
			parseInt(e.slice(1, 3), 16) / 255,
			parseInt(e.slice(3, 5), 16) / 255,
			parseInt(e.slice(5, 7), 16) / 255,
			t / 100
		]), this.stage.filters || (this.stage.filters = [this.tintFilter])) : this.tintFilter && (this.stage.filters = null);
	}
	drawImage(e, t, n, r = e.width, i = e.height) {
		this.#t(this.#e(e), t, n, r, i);
	}
	drawPuff(e, t, n, r, i, a, o, c) {
		let l = this.puffs.get(e);
		l || (l = new s(f, this.#e(e).source, t), this.puffs.set(e, l), this.stage.addChild(l.mesh)), l.add(this.transform, this.globalAlpha, t, n, r, i, a, o, c);
	}
	drawMeteor(e, t, n, r, i) {
		this.meteors || (this.meteors = new u(f), this.stage.addChild(this.meteors.mesh)), this.meteors.add(this.transform, e, t, this.globalAlpha, n, r, i);
	}
	#t(e, t, n, r, i) {
		let a = this.sprites[this.used];
		a || (a = new b(), this.sprites.push(a), this.stage.addChild(a)), this.used++, a.visible = !0, a.texture = e, a.alpha = this.globalAlpha;
		let { a: o, b: s, c, d: l, tx: u, ty: d } = this.transform, f = r / e.width, p = i / e.height;
		this.spriteTransform.set(o * f, s * f, c * p, l * p, u + o * t + c * n, d + s * t + l * n), a.setFromMatrix(this.spriteTransform);
	}
	present() {
		for (let e = this.used; e < this.sprites.length; e++) this.sprites[e].visible = !1;
		this.ghostTrails?.upload(), this.meteors?.upload();
		for (let e of this.puffs.values()) e.upload();
		this.renderer.render({ container: this.stage });
	}
	resetTextures() {
		for (let e of this.sprites) e.texture = x.EMPTY;
		for (let e of this.puffs.values()) e.destroy();
		this.puffs.clear();
		for (let e of this.textures.values()) e.destroy(!0);
		this.textures.clear();
	}
	destroy() {
		this.destroyed || (this.destroyed = !0, this.abort?.abort(), this.ghostTrails?.destroy(), this.meteors?.destroy(), this.resetTextures(), this.stage?.destroy({ children: !0 }), this.tintFilter?.destroy(), this.renderer?.gl ? this.renderer.destroy() : this.context?.getExtension("WEBGL_lose_context")?.loseContext());
	}
};
export { E as t };
