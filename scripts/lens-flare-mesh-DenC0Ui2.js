import { GlProgram as e, Mesh as t, Shader as n, UniformGroup as r } from "../assets/vendor/pixi-8.23.0/pixi.min.mjs";
import { n as i, r as a } from "./pixi-background-quad-D86OKwCD.js";
import { t as o } from "./shader-noise-DYzmbQDo.js";
// scripts/visual-dialog/visual-effects/atmosphere/systems/effects/lens-flare-mesh.ts
var s = `#version 300 es
precision highp float;
in vec2 vPoint;
uniform vec2 uSize;
uniform vec2 uSun;
uniform float uTime;
uniform vec3 uSunColor;
uniform vec3 uStreakColor;
uniform vec4 uLook;
uniform vec4 uShape;
out vec4 outColor;

${o}

// uLook:  x veil, y diffraction spikes, z horizontal streak, w ghost chain.
// uShape: x halo ring, y ghost stretch, z hexagonal aperture, w streak length.
const float GHOSTS = 6.0;

float hexDistance(vec2 p) {
    p = abs(p);
    return max(dot(p, vec2(0.8660254, 0.5)), p.y);
}

// One lens reflection: a soft disc with a brighter rim, lit on the side that faces the sun.
vec3 ghost(vec2 q, vec2 center, vec2 toSun, float radius, vec3 tint, float fill, float rim) {
    vec2 v = (q - center) / radius;
    v.x /= uShape.y;
    float d = mix(length(v), hexDistance(v), uShape.z);
    float disc = 1.0 - smoothstep(0.78, 1.0, d);
    float edge = smoothstep(0.7, 0.97, d) * (1.0 - smoothstep(1.0, 1.14, d));
    float facing = 0.62 + 0.38 * clamp(dot(v, toSun), -1.0, 1.0);
    return tint * (fill * disc + rim * edge) * facing;
}

void main() {
    float aspect = uSize.x / uSize.y;
    vec2 q = vPoint / uSize.y;
    vec2 middle = vec2(0.5 * aspect, 0.5);
    float time = uTime;

    // A slow hand-held sway keeps the sun and every reflection alive without moving the picture.
    vec2 sway = vec2(sin(time * 0.31) * 0.0045, cos(time * 0.27 + 1.1) * 0.0035);
    vec2 sun = uSun * vec2(aspect, 1.0) + sway;
    vec2 d = q - sun;
    float r = length(d);

    // The light opens up when the scene appears, overshoots a little and then settles.
    float ramp = smoothstep(0.0, 1.5, time);
    float peak = exp(-pow((time - 0.95) / 0.6, 2.0));
    float breath = 1.0 + 0.045 * sin(time * 0.7) + 0.025 * sin(time * 1.9 + 1.3);
    float exposure = ramp * (1.0 + 0.4 * peak) * breath;

    // Bloom: a white-hot disc, a warm falloff and a long veil that washes the whole frame.
    float disc = 1.0 - smoothstep(0.011, 0.024, r);
    float core = exp(-r * r / 0.0011);
    float glow = 0.95 * exp(-r * 8.5) + 0.5 * exp(-r * 3.1);
    float wash = exp(-r * 1.05);
    vec3 hot = vec3(1.0, 0.985, 0.94);
    vec3 deep = uSunColor * vec3(1.0, 0.74, 0.5);
    vec3 energy = hot * (5.5 * disc + 3.2 * core)
        + uSunColor * glow
        + deep * uLook.x * (0.2 + 0.8 * wash);

    // Diffraction spikes from the aperture blades: thin rays with a slow shimmer.
    float angle = atan(d.y, d.x) + time * 0.012;
    float rays = pow(abs(cos(angle * 4.0)), 110.0) * exp(-r * 3.2);
    float minor = pow(abs(cos(angle * 6.0 + 0.5)), 220.0) * exp(-r * 6.5);
    float shimmer = 0.82 + 0.18 * sin(time * 2.3 + angle * 5.0);
    energy += mix(hot, uSunColor, 0.4) * uLook.y * (1.5 * rays + 0.6 * minor) * shimmer;

    // The horizontal streak of an anamorphic lens: a hair-thin core inside a wider band.
    float band = exp(-abs(d.y) / 0.0065) * exp(-abs(d.x) / uShape.w);
    float hair = exp(-abs(d.y) / 0.0022) * exp(-abs(d.x) / (uShape.w * 0.45));
    float haze = exp(-abs(d.y) * 6.0) * exp(-abs(d.x) / (uShape.w * 1.4));
    energy += uStreakColor * uLook.z * (1.1 * band + 1.6 * hair + 0.16 * haze)
        * (0.92 + 0.08 * sin(time * 1.3));

    // The 22-degree halo: a faint ring around the sun with its colors split by prismatic dispersion.
    float ringRadius = 0.37;
    vec3 ring = vec3(
        exp(-pow((r - ringRadius * 0.965) / 0.022, 2.0)),
        exp(-pow((r - ringRadius) / 0.022, 2.0)),
        exp(-pow((r - ringRadius * 1.035) / 0.022, 2.0)));
    energy += ring * vec3(1.0, 0.82, 0.78) * uShape.x * 0.5;

    // Ghosts are reflections between lens elements. They sit on the axis through the sun and the middle of the frame,
    // and fade as the sun leaves the picture.
    vec2 axis = middle - sun;
    float reach = 1.0 - smoothstep(0.25, 1.35, length(uSun - 0.5));
    vec2 toSun = normalize(-axis + vec2(0.0001));
    vec3 chain = vec3(0.0);
    chain += ghost(q, sun + axis * 0.30, toSun, 0.050, vec3(1.00, 0.72, 0.42), 0.10, 0.22);
    chain += ghost(q, sun + axis * 0.58, toSun, 0.115, vec3(0.42, 0.86, 0.92), 0.07, 0.19);
    chain += ghost(q, sun + axis * 0.86, toSun, 0.070, vec3(0.92, 0.52, 0.92), 0.12, 0.26);
    chain += ghost(q, sun + axis * 1.22, toSun, 0.165, vec3(0.52, 0.92, 0.58), 0.05, 0.13);
    chain += ghost(q, sun + axis * 1.58, toSun, 0.052, vec3(1.00, 0.86, 0.50), 0.15, 0.29);
    chain += ghost(q, sun + axis * 2.05, toSun, 0.225, vec3(0.58, 0.70, 1.00), 0.04, 0.10);
    energy += chain * uLook.w * reach * (0.5 + 0.5 * ramp);

    vec3 light = 1.0 - exp(-energy * exposure);
    light += (hash(vPoint) - 0.5) / 190.0;
    light = max(light, 0.0);
    outColor = vec4(light, max(light.r, max(light.g, light.b)));
}
`, c = {
	all: {
		sun: [
			1,
			.8,
			.5
		],
		streak: [
			1,
			.86,
			.62
		],
		look: [
			.36,
			.4,
			.34,
			1.5
		],
		shape: [
			.14,
			1,
			.55,
			.32
		]
	},
	anamorphic: {
		sun: [
			1,
			.88,
			.7
		],
		streak: [
			.42,
			.68,
			1
		],
		look: [
			.2,
			0,
			1,
			1
		],
		shape: [
			0,
			2.6,
			0,
			.95
		]
	},
	noon: {
		sun: [
			1,
			.96,
			.88
		],
		streak: [
			1,
			.97,
			.9
		],
		look: [
			.16,
			.85,
			.1,
			1.8
		],
		shape: [
			.4,
			1,
			1,
			.25
		]
	}
}, l = class {
	uniforms;
	shader;
	mesh;
	constructor(o, l) {
		let u = c[l] ?? c.all;
		this.uniforms = new r({
			uSize: {
				value: /* @__PURE__ */ new Float32Array(2),
				type: "vec2<f32>"
			},
			uSun: {
				value: new Float32Array([.72, .22]),
				type: "vec2<f32>"
			},
			uTime: {
				value: 0,
				type: "f32"
			},
			uSunColor: {
				value: new Float32Array(u.sun),
				type: "vec3<f32>"
			},
			uStreakColor: {
				value: new Float32Array(u.streak),
				type: "vec3<f32>"
			},
			uLook: {
				value: new Float32Array(u.look),
				type: "vec4<f32>"
			},
			uShape: {
				value: new Float32Array(u.shape),
				type: "vec4<f32>"
			}
		}), this.shader = new n({
			glProgram: e.from({
				vertex: a,
				fragment: s,
				name: "vn-lens-flare"
			}),
			resources: { flare: this.uniforms }
		}), this.mesh = new t({
			geometry: i(),
			shader: this.shader
		}), o.addChild(this.mesh);
	}
	render(e, t, [n, r]) {
		let { uniforms: i } = this.uniforms;
		i.uSize[0] = e.renderer.width, i.uSize[1] = e.renderer.height, i.uSun[0] = n, i.uSun[1] = r, i.uTime = t, e.present();
	}
	destroy() {
		this.mesh.geometry.destroy(!0), this.mesh.destroy(), this.shader.destroy();
	}
};
export { l as LensFlareMesh };
