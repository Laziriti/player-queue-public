// scripts/visual-dialog/visual-effects/atmosphere/systems/effects/shader-noise.ts
var e = "\n    float hash(vec2 p) {\n        vec3 q = fract(p.xyx * 0.1031);\n        q += dot(q, q.yzx + 33.33);\n        return fract((q.x + q.y) * q.z);\n    }\n\n    float noise(vec2 p) {\n        vec2 cell = floor(p);\n        vec2 f = fract(p);\n        f = f * f * (3.0 - 2.0 * f);\n        return mix(mix(hash(cell), hash(cell + vec2(1, 0)), f.x),\n                   mix(hash(cell + vec2(0, 1)), hash(cell + 1.0), f.x), f.y);\n    }\n";
export { e as t };
