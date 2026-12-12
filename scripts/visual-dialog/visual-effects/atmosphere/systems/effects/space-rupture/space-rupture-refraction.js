import { PixiBackgroundQuad } from '../background/pixi-background-quad.js';
import { ruptureGeometry } from './rupture-geometry.js';

const fragment = `#version 300 es
precision highp float;
in vec2 vPoint;
uniform sampler2D uTexture;
uniform vec2 uSize;
uniform vec2 uView;
uniform vec4 uLayer;
uniform vec4 uCover;
uniform vec2 uMotion;
uniform vec4 uDimensions;
uniform float uTime;
uniform float uStrength;
out vec4 outColor;

${ruptureGeometry}

vec4 sampleMedia(vec2 point) {
    return texture(uTexture, (point - uCover.xy) * uCover.zw);
}

void main() {
    vec2 screenPoint = vPoint / uSize * uLayer.zw + uLayer.xy;
    vec2 q = ruptureLocal(screenPoint, uView, 1, uDimensions.x);
    float x = q.x / ruptureSpan(1);
    float taper = ruptureTaper(x);
    if (taper <= 0.0 || abs(q.y) > 0.30 + max(0.0, uDimensions.y - 1.0) * 0.25) discard;
    float cut = uMotion.x;
    float open = uMotion.y;
    vec2 edges = ruptureEdges(x, 1, open * uDimensions.y, uTime);
    float d = q.y - mix(edges.x, edges.y, 0.5);
    float side = d < 0.0 ? -1.0 : 1.0;
    float edge = q.y - (d < 0.0 ? edges.x : edges.y);
    float distance = abs(edge);
    float shear = exp(-distance * 27.0) * (0.45 + 0.55 * sqrt(taper));
    float front = 1.0 - smoothstep(cut * 2.16 - 1.16, cut * 2.16 - 1.03, x);
    float strength = open * uStrength * front;
    float coverage = (1.0 - smoothstep(0.055, 0.141, distance)) * sqrt(taper) * front * min(strength * 2.4, 1.0);
    if (coverage < 0.002) discard;

    // Each side shears along the cut in the opposite direction. A thinner
    // reflected strip right at the lip retains the same video/image underneath.
    float facets = ridges(x * 16.0, 5.2);
    vec2 shift = vec2(side * (0.080 + facets * 0.090), side * 0.036) * shear * strength;
    vec2 localToMedia = ruptureUnit(uView) * uSize / uLayer.zw;
    mat2 orientation = turn(ruptureAngle(uView, 1));
    vec2 point = vPoint + orientation * shift * localToMedia;
    vec2 prism = orientation * vec2(0.006, 0.0025) * (0.94 + 0.06 * sin(uTime * 1.07)) * shear * strength * localToMedia;
    vec4 base = sampleMedia(point);
    vec4 split = vec4(sampleMedia(point + prism).r, base.g, sampleMedia(point - prism).b, base.a);
    float rim = (1.0 - smoothstep(0.004, 0.024, distance)) * strength;
    outColor = mix(split, sampleMedia(point - prism * 5.0), rim * 0.62) * coverage;
}
`;

export class SpaceRuptureRefraction extends PixiBackgroundQuad {
    async init(canvas, resource, kind) {
        await super.init(canvas, resource, kind, {
            fragment,
            name: 'vn-space-rupture-refraction',
            uniforms: {
                uView: { value: new Float32Array(2), type: 'vec2<f32>' },
                uLayer: { value: new Float32Array(4), type: 'vec4<f32>' },
                uMotion: { value: new Float32Array(2), type: 'vec2<f32>' },
                uDimensions: { value: new Float32Array(4), type: 'vec4<f32>' },
                uTime: { value: 0, type: 'f32' },
                uStrength: { value: 1, type: 'f32' },
            },
        });
    }

    render(motion, { span, opening, offset, tilt }, strength, overlay, layer) {
        if (!layer) return;
        const view = overlay.getBoundingClientRect();
        const bounds = layer.getBoundingClientRect();
        if (!view.width || !view.height || !bounds.width || !bounds.height) return;
        const width = overlay.clientWidth;
        const height = overlay.clientHeight;
        const sx = width / view.width;
        const sy = height / view.height;
        const { uniforms } = this;
        uniforms.uView[0] = width;
        uniforms.uView[1] = height;
        uniforms.uLayer[0] = (bounds.left - view.left) * sx;
        uniforms.uLayer[1] = (bounds.top - view.top) * sy;
        uniforms.uLayer[2] = bounds.width * sx;
        uniforms.uLayer[3] = bounds.height * sy;
        uniforms.uMotion[0] = motion.cut;
        uniforms.uMotion[1] = motion.open;
        uniforms.uDimensions[0] = span;
        uniforms.uDimensions[1] = opening;
        uniforms.uDimensions[2] = offset;
        uniforms.uDimensions[3] = tilt;
        uniforms.uTime = motion.time;
        uniforms.uStrength = strength;
        super.render();
    }
}
