import { PixiBackgroundQuad } from './background/pixi-background-quad.js';

// Lens radius and the span of the picture it shows, as fractions of the shorter side of the frame.
const LENS = 0.6;
const REACH = 0.65;

const fragment = `#version 300 es
    in vec2 vPoint;
    uniform sampler2D uTexture;
    uniform vec2 uSize;
    uniform vec4 uCover;
    uniform float uRadius;
    uniform float uReach;
    out vec4 color;

    const float BARREL = 0.8;
    const float RING = 0.075;

    float hash(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
    }

    vec4 photo(vec2 point) {
        vec2 clamped = clamp(point, vec2(0.0), uSize);
        return texture(uTexture, (clamped - uCover.xy) * uCover.zw);
    }

    void main() {
        vec2 offset = vPoint - 0.5 * uSize;
        float len = length(offset);
        float r = len / uRadius;
        vec2 dir = offset / max(len, 0.0001);
        float edge = 1.5 / uRadius;

        // Fisheye: the middle is magnified and the picture is squeezed toward the rim.
        float rr = min(r, 1.0);
        float reach = uReach * rr * (1.0 + BARREL * rr * rr) / (1.0 + BARREL);
        vec2 at = 0.5 * uSize + dir * reach;
        float spread = 1.0 + 0.045 * rr * rr;
        float soft = 0.012 * uRadius * rr * rr;
        vec3 lens = vec3(
            photo(0.5 * uSize + dir * reach * spread).r,
            (photo(at - dir * soft).g + photo(at).g * 2.0 + photo(at + dir * soft).g) * 0.25,
            photo(0.5 * uSize + dir * reach / spread).b);

        float luma = dot(lens, vec3(0.2126, 0.7152, 0.0722));
        lens = mix(lens, vec3(luma), 0.18) * vec3(0.94, 1.0, 1.04);
        lens = (lens - 0.5) * 0.94 + 0.5;
        lens *= 1.0 - 0.7 * smoothstep(0.5, 1.0, rr);
        float glare = max(0.0, dot(dir, normalize(vec2(-0.6, -0.8))));
        lens += smoothstep(0.55, 0.98, rr) * pow(glare, 2.0) * 0.12;
        lens += (hash(vPoint) - 0.5) * 0.02;

        // The door is dark painted wood lit from above; the lens sits in a brass ring.
        float height = vPoint.y / uSize.y;
        vec3 door = mix(vec3(0.105, 0.088, 0.075), vec3(0.055, 0.046, 0.04), height);
        door *= 0.85 + 0.15 * smoothstep(1.6, 1.0, r);
        door += (hash(floor(vPoint * 0.5)) - 0.5) * 0.02;
        door += (sin(vPoint.x * 0.045 + hash(vec2(floor(vPoint.x * 0.08), 1.0)) * 6.0) * 0.5 + 0.5) * 0.012;
        door *= 0.55 + 0.45 * smoothstep(1.0, 1.0 + RING * 3.0, r);

        float t = clamp((r - 1.0) / RING, 0.0, 1.0);
        float bevel = sin(t * 3.14159);
        float lit = 0.5 + 0.5 * dot(dir, normalize(vec2(-0.5, -0.85)));
        vec3 brass = mix(vec3(0.12, 0.095, 0.06), vec3(0.62, 0.5, 0.3), bevel * (0.25 + 0.75 * lit));

        vec3 outside = mix(brass, door, smoothstep(1.0 + RING - edge, 1.0 + RING + edge, r));
        vec3 c = mix(lens, outside, smoothstep(1.0 - edge, 1.0 + edge, r));
        color = vec4(clamp(c, 0.0, 1.0), 1.0);
    }
`;

export class PeepholePixiMesh extends PixiBackgroundQuad {
    async init(canvas, resource, kind) {
        await super.init(canvas, resource, kind, {
            fragment, name: 'vn-peephole',
            uniforms: {
                uRadius: { value: 1, type: 'f32' },
                uReach: { value: 1, type: 'f32' }
            }
        });
    }

    resize(layout) {
        super.resize(layout);
        const base = Math.min(layout.width, layout.height);
        this.uniforms.uRadius = base * LENS;
        this.uniforms.uReach = base * REACH;
    }
}
