import { PixiBackgroundQuad } from './background/pixi-background-quad.js';

const fragment = `#version 300 es
    in vec2 vPoint;
    uniform sampler2D uTexture;
    uniform vec2 uSize;
    uniform vec4 uCover;
    uniform vec4 uBox;
    uniform float uShape;
    uniform float uCurve;
    uniform float uMono;
    uniform float uAberration;
    uniform float uSoft;
    uniform float uJitter;
    uniform float uNoise;
    uniform float uTime;
    out vec4 color;

    float hash(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
    }

    vec4 photo(vec2 q) {
        vec2 point = (clamp(q, -1.0, 1.0) * 0.5 + 0.5) * uSize;
        return texture(uTexture, (point - uCover.xy) * uCover.zw);
    }

    vec4 tap(vec2 q) {
        if (uSoft <= 0.0) return photo(q);
        vec2 s = vec2(uSoft * 2.0 / uBox.z, 0.0);
        return (photo(q - s) + 2.0 * photo(q) + photo(q + s)) * 0.25;
    }

    void main() {
        // The middle of each glass edge shows the middle of the picture edge; the picture bows toward the corners.
        vec2 screen = (vPoint - uBox.xy) / uBox.zw * 2.0 - 1.0;
        vec2 q = screen * (1.0 + uCurve * screen.yx * screen.yx);

        if (uJitter > 0.0) {
            float row = floor(vPoint.y / 2.0);
            float tick = floor(uTime * 24.0);
            float height = vPoint.y / uSize.y;
            float tear = 1.0 - smoothstep(0.0, 0.06, abs(height - fract(uTime * 0.07)));
            float fit = step(0.9, hash(vec2(floor(uTime * 5.0), 3.0)));
            float sway = sin(height * 38.0 + uTime * 2.3) * 0.35;
            float burst = (hash(vec2(row, tick)) - 0.5) * 2.0;
            q.x += (sway + burst * (0.25 + tear * 3.0 + fit * 2.0)) * uJitter * 2.0 / uBox.z;
        }

        // The glass is a superellipse that the picture fills completely.
        vec2 side = pow(abs(screen), vec2(uShape));
        float reach = pow(side.x + side.y, 1.0 / uShape);
        float inside = 1.0 - smoothstep(1.0 - 2.0 / min(uBox.z, uBox.w), 1.0, reach);

        vec4 center = tap(q);
        vec3 rgb = center.rgb;
        if (uAberration > 0.0) {
            vec2 shift = q * uAberration * (0.4 + dot(q, q));
            rgb = vec3(tap(q - shift).r, center.g, tap(q + shift).b);
        }

        float alpha = center.a;
        vec3 c = rgb / max(alpha, 0.0001);
        float luma = dot(c, vec3(0.2126, 0.7152, 0.0722));
        c = mix(c, vec3(luma) * vec3(0.92, 0.98, 1.06), uMono);
        c = (c - 0.5) * (1.04 + 0.1 * uMono) + 0.515;
        c += (hash(vPoint + fract(uTime) * 61.0) - 0.5) * uNoise;
        // Convex glass: the picture darkens toward the rim and catches a highlight on the upper left.
        float rim = smoothstep(0.7, 1.0, reach);
        c *= 1.0 - 0.32 * rim;
        c += smoothstep(0.9, 1.0, reach) * 0.1 * max(0.0, dot(normalize(screen + 0.0001), vec2(-0.6, -0.8)));
        c = clamp(c, 0.0, 1.0);
        color = vec4(c * alpha * inside, mix(1.0, alpha, inside));
    }
`;

const LOOKS = {
    all: { curve: 0.16, aberration: 0.002, soft: 0.5 },
    mono: { curve: 0.22, mono: 1, soft: 1.2 },
    weak: { curve: 0.16, aberration: 0.004, soft: 0.8, jitter: 3, noise: 0.05 }
};

export class OldTvPixiMesh extends PixiBackgroundQuad {
    async init(canvas, resource, kind) {
        await super.init(canvas, resource, kind, {
            fragment, name: 'vn-old-tv',
            uniforms: {
                uBox: { value: new Float32Array(4), type: 'vec4<f32>' },
                uShape: { value: 6, type: 'f32' },
                ...Object.fromEntries(['uCurve', 'uMono', 'uAberration', 'uSoft', 'uJitter', 'uNoise', 'uTime']
                    .map(name => [name, { value: 0, type: 'f32' }]))
            }
        });
    }

    resize(layout, { variant, still, box, shape }) {
        super.resize(layout);
        this.uniforms.uBox.set(box);
        this.uniforms.uShape = shape;
        const look = LOOKS[variant] ?? LOOKS.all;
        this.still = still;
        Object.assign(this.uniforms, {
            uCurve: look.curve, uMono: look.mono ?? 0, uAberration: look.aberration ?? 0, uSoft: look.soft,
            uJitter: still ? 0 : look.jitter ?? 0, uNoise: still ? 0 : look.noise ?? 0
        });
    }

    render(time) {
        this.uniforms.uTime = this.still ? 0 : time % 997;
        super.render();
    }
}
