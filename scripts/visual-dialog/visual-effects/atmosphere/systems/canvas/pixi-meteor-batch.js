const vertex = `#version 300 es
    in vec2 aPosition;
    in vec2 aOrigin;
    in vec4 aAxes;
    in vec4 aLight;
    in vec2 aPath;
    uniform mat3 uProjectionMatrix;
    uniform mat3 uWorldTransformMatrix;
    out vec2 vUV;
    flat out vec4 vLight;
    flat out vec2 vPath;

    void main() {
        vec2 point = aOrigin + aPosition.x * aAxes.xy + aPosition.y * aAxes.zw;
        vec3 projected = uProjectionMatrix * uWorldTransformMatrix * vec3(point, 1.0);
        gl_Position = vec4(projected.xy, 0.0, 1.0);
        vUV = aPosition;
        vLight = aLight;
        vPath = aPath;
    }
`;

const fragment = `#version 300 es
    precision highp float;
    in vec2 vUV;
    flat in vec4 vLight;
    flat in vec2 vPath;
    out vec4 color;

    float glow(float distance, float width) {
        float d = distance / width;
        return exp(-d * d);
    }

    float thinGlow(float distance, float width, float pixelWidth) {
        float filteredWidth = length(vec2(width, 0.5 * pixelWidth));
        return (width / filteredWidth) * glow(distance, filteredWidth);
    }

    float hash(float n) {
        return fract(sin(n * 127.1) * 43758.5453);
    }

    float noise(float x, float seed) {
        float cell = floor(x);
        float f = fract(x);
        return mix(hash(cell + seed), hash(cell + seed + 1.0), f * f * (3.0 - 2.0 * f));
    }

    // Same normalized distance profile as meteor() in particle-motion.js.
    const float startSpeed = 0.78;
    const float accelerationTerm = 1.0 - startSpeed;

    float distanceAt(float age) {
        return age * (startSpeed + accelerationTerm * age);
    }

    float ageAt(float distance) {
        return 2.0 * distance / (startSpeed + sqrt(startSpeed * startSpeed + 4.0 * accelerationTerm * distance));
    }

    void main() {
        float age = vLight.y;
        float seed = vLight.z;
        bool comet = vLight.w > 0.5;
        // Local distances are fractions of the quad width. The head sits on the path.
        vec2 p = vec2(vUV.x - 0.83, (vUV.y - 0.5) * 0.46);
        float curvature = vPath.x;
        float along = clamp(-p.x, 0.0, 0.83);
        float sine = along * curvature;
        float cosine = sqrt(1.0 - sine * sine);
        // Project backward along the circle in the head's tangent frame.
        float arc = asin(sine) / curvature;
        float crossPath = p.y - along * sine / (1.0 + cosine);
        float pixelWidth = fwidth(crossPath);
        float travelled = distanceAt(age);
        float emitted = ageAt(max(0.0, travelled - arc / vPath.y));
        float lag = age - emitted;
        float grain = noise(34.0 * emitted, seed * 111.0);
        float veil = noise(12.0 * emitted + 17.0, seed * 63.0);
        float tip = (1.0 - smoothstep(0.0, 0.018, p.x)) * (1.0 - smoothstep(0.49, 0.82, along));
        float radius = length(vec2(p.x * 0.79, p.y));
        vec3 light;

        if (comet) {
            vec3 ice = mix(vec3(0.35, 0.91, 0.95), vec3(0.53, 0.72, 1.0), seed);
            vec3 mist = mix(vec3(0.40, 0.49, 0.82), vec3(0.63, 0.49, 0.82), seed);
            float emission = smoothstep(0.01, 0.23, emitted) * (1.0 - smoothstep(0.58, 0.88, emitted));
            float spread = smoothstep(0.0, 0.36, lag);
            float sway = (veil - 0.5) * 0.045 * spread;
            float dust = glow(crossPath + sway + 0.039 * spread, 0.014 + 0.046 * spread);
            float ion = thinGlow(crossPath - sway - 0.014 * spread, 0.0045 + 0.009 * spread, pixelWidth);
            float ribbon = thinGlow(crossPath + 0.028 * spread - sway * 0.6, 0.004 + 0.012 * spread, pixelWidth);
            float persistence = 1.0 - smoothstep(0.06, 0.42, lag);
            light = tip * emission * (mist * dust * (0.16 + 0.30 * veil) * persistence
                + ice * (0.44 + 0.33 * grain) * ion * persistence * persistence
                + ice * 0.24 * ribbon * veil * spread * persistence);

            for (int i = 0; i < 7; i++) {
                float key = seed * 101.0 + float(i) * 7.3;
                float birth = 0.18 + 0.56 * (float(i) + hash(key)) / 7.0;
                float sparkAge = max(0.0, age - birth);
                float sparkArc = (travelled - distanceAt(birth)) * vPath.y + sparkAge * 0.09;
                float spreadY = (hash(key + 5.0) - 0.52) * sparkAge * 0.51;
                float speck = glow(arc - sparkArc, 0.006 + 0.007 * hash(key + 8.0))
                    * thinGlow(crossPath - spreadY, 0.0026, pixelWidth);
                float life = smoothstep(0.01, 0.065, sparkAge) * (1.0 - smoothstep(0.08, 0.31, sparkAge));
                light += ice * speck * life * (0.16 + 0.44 * hash(key + 2.0)) * tip;
            }
            float head = smoothstep(0.025, 0.28, age) * (1.0 - smoothstep(0.49, 0.78, age));
            light += head * (ice * (0.34 * glow(radius, 0.043) + 0.66 * glow(radius, 0.015))
                + vec3(1.0, 0.99, 0.94) * 2.65 * glow(radius, 0.0068));
        } else {
            vec3 halo = mix(vec3(0.40, 0.64, 1.0), vec3(0.86, 0.59, 0.98), seed);
            vec3 wake = mix(vec3(0.86, 0.94, 1.0), vec3(1.0, 0.71, 0.50), smoothstep(0.01, 0.24, lag));
            float peakAge = 0.32 + 0.18 * seed;
            float emission = glow(emitted - peakAge, 0.14 + 0.052 * seed) * smoothstep(0.0, 0.09, emitted);
            float persistence = pow(1.0 - smoothstep(0.01, 0.35, lag), 1.5);
            float thread = thinGlow(crossPath, mix(0.0048, 0.0016, smoothstep(0.0, 0.30, lag)), pixelWidth);
            float vapor = glow(crossPath - (veil - 0.5) * 0.008, 0.012 + 0.036 * lag);
            light = tip * emission * persistence * (wake * thread * (0.53 + 0.59 * grain) + halo * vapor * 0.19);
            float head = glow(age - peakAge, 0.094 + 0.032 * seed);
            light += head * (vec3(1.0, 0.99, 0.94) * 3.15 * glow(radius, 0.007)
                + halo * (0.53 * glow(radius, 0.020) + 0.12 * glow(radius, 0.047)));
        }

        // Premultiplied emission and coverage for the transparent particle layer and its tint filter.
        float peak = max(light.r, max(light.g, light.b));
        float edge = smoothstep(0.0, 0.08, min(vUV.x, 1.0 - vUV.x))
            * smoothstep(0.0, 0.12, min(vUV.y, 1.0 - vUV.y));
        float alpha = (1.0 - exp(-peak)) * edge * vLight.x;
        color = vec4(light * (alpha / max(peak, 0.0001)), alpha);
    }
`;

const instanceSize = 12;

/** One texture-free draw per particle layer. */
export class PixiMeteorBatch {
    constructor(pixi) {
        const { Buffer, BufferUsage, Geometry, Mesh, Shader } = pixi;
        this.count = 0;
        this.data = new Float32Array(instanceSize * 16);
        this.instances = new Buffer({ data: this.data, usage: BufferUsage.VERTEX | BufferUsage.COPY_DST });
        const attr = (format, offset) => ({
            buffer: this.instances, format, instance: true,
            offset: offset * Float32Array.BYTES_PER_ELEMENT, stride: instanceSize * Float32Array.BYTES_PER_ELEMENT,
        });
        this.geometry = new Geometry({
            attributes: {
                aPosition: { buffer: new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]), format: 'float32x2' },
                aOrigin: attr('float32x2', 0),
                aAxes: attr('float32x4', 2),
                aLight: attr('float32x4', 6),
                aPath: attr('float32x2', 10),
            },
            indexBuffer: new Uint16Array([0, 1, 2, 0, 2, 3]),
        });
        this.shader = Shader.from({ gl: { vertex, fragment, name: 'vn-meteor-light' } });
        this.mesh = new Mesh({ geometry: this.geometry, shader: this.shader });
    }

    add(transform, width, height, alpha, flight, seed, comet) {
        const offset = this.count++ * instanceSize;
        if (offset === this.data.length) {
            const larger = new Float32Array(this.data.length * 2);
            larger.set(this.data);
            this.data = larger;
        }
        const { a, b, c, d, tx, ty } = transform;
        const x = -0.83 * width, y = -0.5 * height;
        const data = this.data;
        data[offset] = tx + a * x + c * y;
        data[offset + 1] = ty + b * x + d * y;
        data[offset + 2] = a * width;
        data[offset + 3] = b * width;
        data[offset + 4] = c * height;
        data[offset + 5] = d * height;
        data[offset + 6] = alpha;
        data[offset + 7] = flight.frame;
        data[offset + 8] = seed;
        data[offset + 9] = comet ? 1 : 0;
        data[offset + 10] = flight.curvature;
        data[offset + 11] = flight.pathLength;
    }

    upload() {
        this.mesh.visible = this.count > 0;
        if (!this.count) return;
        this.geometry.instanceCount = this.count;
        this.instances.setDataWithSize(this.data, this.count * instanceSize, true);
    }

    destroy() {
        this.mesh.removeFromParent();
        this.mesh.destroy();
        this.geometry.destroy(true);
        this.shader.destroy();
    }
}
