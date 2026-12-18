import { Geometry as e, Mesh as t } from "../assets/vendor/pixi-8.23.0/pixi.min.mjs";
import { t as n } from "./pixi-background-mesh-DasfvQEx.js";
// scripts/visual-dialog/visual-effects/atmosphere/systems/effects/rain-glass-pixi-mesh.ts
var r = [48, 45], i = [132, 156], a = .061, o = 2.8, s = `#version 300 es
    in vec2 aCorner;
    in vec3 aCell;
    uniform vec2 uSize;
    uniform float uTime;
    out vec2 vPoint;
    out vec2 vLocal;
    flat out vec4 vDrop;
    flat out float vBend;

    vec3 hash(vec3 p) {
        p = fract(p * vec3(0.1031, 0.1030, 0.0973));
        p += dot(p, p.yxz + 33.33);
        return fract((p.xxy + p.yxx) * p.zyx);
    }

    void main() {
        bool runs = aCell.z > 0.5;
        vec3 seed = hash(aCell + 8.71);
        float clock = uTime / mix(7.0, 13.0, seed.x) + seed.y;
        float age = fract(clock);
        vec3 random = hash(aCell + vec3(seed.z, 13.24, floor(clock)));
        vec2 spacing = runs ? vec2(${i.join(", ")}) : vec2(${r.join(", ")});
        vec2 center = uSize * 0.5 + (aCell.xy + (random.xy - 0.5) * 0.9) * spacing;
        float opacity = smoothstep(0.03, 0.20, age) * (1.0 - smoothstep(0.77, 0.98, age));
        float radius = mix(2.0, 5.3, random.z * random.z) * mix(0.72, 1.0, smoothstep(0.0, 0.75, age));
        float height = radius * mix(1.0, 1.30, seed.z);
        float tail = 0.0;
        float bend = 0.0;
        if (runs) {
            float progress = smoothstep(0.12, 0.91, age);
            float fall = mix(116.0, 220.0, seed.z) * (progress - 0.5);
            bend = seed.x * 6.283 + fall * ${a};
            center += vec2(sin(bend) * ${o}, fall);
            opacity = smoothstep(0.10, 0.24, age) * (1.0 - smoothstep(0.73, 0.93, age));
            radius = mix(4.4, 8.2, random.z);
            height = radius * mix(1.38, 1.7, seed.y);
            tail = mix(23.0, 61.0, seed.x) * smoothstep(0.14, 0.46, age);
        }
        vDrop = vec4(radius, height, tail, opacity);
        vBend = bend;
        float halfWidth = max(radius + 2.0, step(0.01, tail) * (${2 * o} + radius * 0.33 + 0.65));
        vLocal = vec2(aCorner.x * halfWidth,
            mix(-max(height + 2.0, tail), height + 2.0, aCorner.y));
        vPoint = center + vLocal;
        gl_Position = vec4(vPoint / uSize * vec2(2.0, -2.0) + vec2(-1.0, 1.0), 0.0, 1.0);
    }
`, c = `#version 300 es
    in vec2 vPoint;
    in vec2 vLocal;
    flat in vec4 vDrop;
    flat in float vBend;
    uniform sampler2D uTexture;
    uniform vec4 uCover;
    out vec4 color;

    vec4 photo(vec2 point) {
        return texture(uTexture, (point - uCover.xy) * uCover.zw);
    }

    void main() {
        float radius = vDrop.x;
        float height = vDrop.y;
        float tail = vDrop.z;
        // The lower half of a running drop bulges as the upper half pulls into the trail.
        vec2 lens = vLocal / vec2(radius, height);
        lens.x /= 1.0 + step(0.01, tail) * 0.32 * clamp(lens.y, -1.0, 1.0);
        float edge = length(lens);
        float feather = 0.70 / radius;
        float mask = 1.0 - smoothstep(1.0 - feather, 1.0 + feather, edge);
        float trail = 0.0;
        float trailX = 0.0;
        if (tail > 0.0 && vLocal.y < 0.0) {
            float along = clamp(-vLocal.y / tail, 0.0, 1.0);
            float bend = sin(vBend + vLocal.y * ${a}) - sin(vBend);
            trailX = vLocal.x - bend * ${o};
            float width = mix(radius * 0.33, 0.45, along);
            trail = (1.0 - smoothstep(width * 0.37, width + 0.65, abs(trailX)))
                * (1.0 - smoothstep(0.14, 1.0, along)) * 0.74 * (1.0 - mask);
        }
        if (mask + trail < 0.004 || vDrop.w < 0.004) discard;

        // Sample the actual scene through a curved lens. Opposite rims catch light and shade.
        float dome = sqrt(max(0.0, 1.0 - edge * edge));
        vec2 displacement = -lens * radius * (0.80 + 2.65 * dome);
        float rim = smoothstep(0.67, 1.0, edge);
        float light = dot(lens, vec2(-0.58, -0.81));
        float glint = 1.0 - smoothstep(0.03, 0.27, length((lens - vec2(-0.30, -0.54)) * vec2(1.0, 1.55)));
        vec4 throughDrop = photo(vPoint + displacement);
        vec3 highlight = vec3(0.70, 0.82, 0.95)
            * (0.28 * glint + 0.25 * rim * max(light, 0.0));
        throughDrop.rgb = throughDrop.rgb * (0.92 - 0.35 * rim * max(-light, 0.0)) + highlight;
        throughDrop.a += (1.0 - throughDrop.a) * highlight.b;

        color = throughDrop * mask * 0.94;
        if (trail > 0.004) {
            vec4 throughTrail = photo(vPoint + vec2(-trailX * 2.1, 0.8));
            float sheen = 1.0 - smoothstep(0.0, 1.2, abs(trailX + 0.6));
            throughTrail.rgb = throughTrail.rgb * 0.83 + vec3(0.12, 0.17, 0.21) * sheen;
            throughTrail.a += (1.0 - throughTrail.a) * 0.21 * sheen;
            color += throughTrail * trail;
        }
        color *= vDrop.w;
    }
`;
function l(t, n) {
	let a = [], o = [], s = [];
	for (let [e, [c, l]] of [r, i].entries()) {
		let r = Math.ceil(t / (2 * c)), i = Math.ceil(n / (2 * l)) + e;
		for (let t = -i; t <= i; t++) for (let n = -r; n <= r; n++) {
			let r = o.length / 3;
			a.push(-1, 0, 1, 0, 1, 1, -1, 1), o.push(n, t, e, n, t, e, n, t, e, n, t, e), s.push(r, r + 1, r + 2, r, r + 2, r + 3);
		}
	}
	return new e({
		attributes: {
			aCorner: {
				buffer: new Float32Array(a),
				format: "float32x2"
			},
			aCell: {
				buffer: new Float32Array(o),
				format: "float32x3"
			}
		},
		indexBuffer: new Uint32Array(s)
	});
}
var u = class extends n {
	async init(e, t, n) {
		await super.init(e, t, n, {
			vertex: s,
			fragment: c,
			name: "vn-rain-glass",
			uniforms: { uTime: {
				value: 0,
				type: "f32"
			} }
		});
	}
	resize(e) {
		super.resize(e), this.clearGeometry(), this.stage.addChild(new t({
			geometry: l(e.width, e.height),
			shader: this.shader
		}));
	}
	render(e) {
		this.uniforms.uTime = e, super.render();
	}
};
export { u as RainGlassPixiMesh };
