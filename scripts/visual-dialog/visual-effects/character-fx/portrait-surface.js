import { CanvasSource, Container, Mesh, MeshGeometry, RenderTexture, Shader, Sprite, Texture, WebGLRenderer } from '../../../../assets/vendor/pixi-8.23.0/pixi.min.mjs';
import { teleportEntranceFragment, riftEntranceFragment } from './portrait-entrance-shaders.js';
import { teleportExitFragment, burnExitFragment, riftExitFragment, ashExitFragment, shadowExitFragment,
    freezeExitFragment } from './portrait-exit-shaders.js';

const transitionFragments = {
    teleport: teleportEntranceFragment,
    rift: riftEntranceFragment,
    'teleport-out': teleportExitFragment,
    'burn-out': burnExitFragment,
    'rift-out': riftExitFragment,
    'ash-out': ashExitFragment,
    'shadow-out': shadowExitFragment,
    'freeze-out': freezeExitFragment,
};

const transitionVertex = `#version 300 es
    in vec2 aPosition;
    uniform vec2 uSize;
    out vec2 vPoint;
    void main() {
        vPoint = aPosition * uSize;
        gl_Position = vec4(aPosition * vec2(2.0, -2.0) + vec2(-1.0, 1.0), 0.0, 1.0);
    }
`;

/** Composite a cinematic transition around the current material using one shared scratch texture. */
class PortraitTransitionPass {
    geometry = new MeshGeometry({
        positions: new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]),
        indices: new Uint32Array([0, 1, 2, 0, 2, 3]),
    });
    meshes = new Map();

    getMesh(type) {
        if (!this.meshes.has(type)) {
            const vector = size => ({ value: new Float32Array(size), type: `vec${size}<f32>` });
            const shader = Shader.from({
                gl: { vertex: transitionVertex, fragment: transitionFragments[type],
                    name: `vn-portrait-transition-${type}`, preferredFragmentPrecision: 'highp' },
                resources: {
                    uPortrait: Texture.EMPTY.source,
                    transition: {
                        uSize: vector(2),
                        uPadding: vector(2),
                        uImage: vector(4),
                        uSample: vector(4),
                        uProgress: { value: 0, type: 'f32' },
                        uPortraitLight: vector(2),
                    },
                },
            });
            this.meshes.set(type, new Mesh({ geometry: this.geometry, shader }));
        }
        return this.meshes.get(type);
    }

    draw(renderer, portrait, width, height, resolution, plain, motion) {
        const { type, progress, image, light } = motion.cinematic;
        const { padX, padY, padBottom, scaleX } = motion;
        const mesh = this.getMesh(type);
        const resources = mesh.shader.resources;
        const uniforms = resources.transition.uniforms;
        uniforms.uSize[0] = width + 2 * padX;
        uniforms.uSize[1] = height + padY + padBottom;
        uniforms.uPadding[0] = padX;
        uniforms.uPadding[1] = padY;
        uniforms.uImage.set(image);
        uniforms.uProgress = progress;
        uniforms.uPortraitLight.set(light);
        const [centerX, top, imageWidth, imageHeight] = image;
        if (plain) {
            resources.uPortrait = portrait.texture.source;
            uniforms.uSample.set([Math.sign(scaleX) * imageHeight / imageWidth, 1, .5, 0]);
        } else {
            this.texture ??= RenderTexture.create({ width, height, resolution, dynamic: true });
            this.texture.resize(width, height, resolution);
            renderer.render({ container: portrait.root, target: this.texture, clear: true });
            resources.uPortrait = this.texture.source;
            // These meshes write directly to clip space, with the top at texture Y=1.
            uniforms.uSample.set([imageHeight / width, -imageHeight / height, centerX / width, 1 - top / height]);
        }
        renderer.render({ container: mesh, clear: true });
    }

    destroy() {
        for (const mesh of this.meshes.values()) {
            mesh.shader.destroy();
            mesh.destroy();
        }
        this.geometry.destroy(true);
        this.texture?.destroy(true);
    }
}

export const portraitMotionUniforms = () => ({
    uPlacement: { value: new Float32Array([1, 1, 0, 0]), type: 'vec4<f32>' },
    uOpacity: { value: 1, type: 'f32' },
});

/** Rasterize SVGs as well as images, at the displayed size instead of the original upload size. */
export class PortraitTexture {
    constructor(image, mipmaps = false) {
        this.image = image;
        this.raster = new OffscreenCanvas(1, 1);
        this.source = new CanvasSource({ resource: this.raster, autoGenerateMipmaps: mipmaps });
    }

    resize({ width, height, padX, padY, scaleX, scaleY }, rect) {
        const { naturalWidth, naturalHeight } = this.image;
        const scale = Math.min(width / naturalWidth, height / naturalHeight);
        const w = naturalWidth * scale, h = naturalHeight * scale;
        // Match the render target's pixel grid so a stationary portrait is filtered only once.
        const left = Math.round((padX + (width - w) / 2) * scaleX);
        const top = Math.round((padY + height - h) * scaleY);
        const right = Math.round((padX + (width + w) / 2) * scaleX);
        const bottom = Math.round((padY + height) * scaleY);
        const rasterWidth = Math.max(1, right - left), rasterHeight = Math.max(1, bottom - top);
        if (!this.rasterized || this.raster.width !== rasterWidth || this.raster.height !== rasterHeight) {
            this.source.resize(rasterWidth, rasterHeight);
            const context = this.raster.getContext('2d');
            context.clearRect(0, 0, rasterWidth, rasterHeight);
            context.drawImage(this.image, 0, 0, rasterWidth, rasterHeight);
            this.source.update();
            this.rasterized = true;
        }
        rect.set([left / scaleX - padX, top / scaleY - padY, rasterWidth / scaleX, rasterHeight / scaleY]);
    }

    destroy() { this.source.destroy(); }
}

/** Temporary source for a portrait that has no material effect. */
export class PlainPortrait {
    constructor(image) {
        this.raster = new PortraitTexture(image);
        this.texture = new Texture({ source: this.raster.source });
        this.rect = new Float32Array(4);
    }

    padding() { return [0, 0]; }
    resize(layout) { this.raster.resize(layout, this.rect); }
    update({ dirty }) { return dirty; }
    destroy() { this.texture.destroy(); this.raster.destroy(); }
}

/** Share one context while keeping each portrait bitmap in the scene's DOM paint order. */
export class PortraitRenderer {
    static async create(onContextLost) {
        const surface = new OffscreenCanvas(1, 1);
        const gl = surface.getContext('webgl2', { alpha: true, depth: false, stencil: true, antialias: true });
        if (!gl) throw new Error('WebGL 2 unavailable for portrait effects');
        const renderer = new WebGLRenderer();
        try {
            await renderer.init({ canvas: surface, context: gl, antialias: true, backgroundAlpha: 0, textureGCActive: false });
            if (gl.isContextLost()) throw new Error('Portrait effect context lost during setup');
            return new PortraitRenderer(surface, renderer, onContextLost);
        } catch (error) {
            if (renderer.gl) renderer.destroy();
            else gl.getExtension('WEBGL_lose_context')?.loseContext();
            throw error;
        }
    }

    constructor(surface, renderer, onContextLost) {
        this.surface = surface;
        this.renderer = renderer;
        const { gl } = renderer;
        this.maxBitmapEdge = Math.min(4096, gl.getParameter(gl.MAX_RENDERBUFFER_SIZE),
            gl.getParameter(gl.MAX_TEXTURE_SIZE), ...gl.getParameter(gl.MAX_VIEWPORT_DIMS));
        this.abort = new AbortController();
        surface.addEventListener('webglcontextlost', onContextLost, { signal: this.abort.signal });
    }

    draw(portrait, target, width, height, resolution, checkUpload, motion) {
        const outputWidth = width + 2 * (motion?.padX ?? 0);
        const outputHeight = height + (motion ? motion.padY + motion.padBottom : 0);
        const size = `${outputWidth},${outputHeight},${resolution}`;
        if (this.size !== size) {
            this.renderer.resize(outputWidth, outputHeight, resolution);
            this.size = size;
        }
        const fullMotion = motion;
        const cinematic = motion?.cinematic;
        if (cinematic) motion = { ...motion, padX: 0, padY: 0, padBottom: 0 };
        const plain = portrait instanceof PlainPortrait;
        if (portrait.uniforms) {
            const uniforms = portrait.uniforms;
            uniforms.uSurface.set([width, height]);
            if (motion) {
                const { x, y, scaleX, scaleY, alpha, padX, padY, pivotX, pivotY } = motion;
                const centerX = padX + pivotX + x + (width / 2 - pivotX) * scaleX;
                const centerY = padY + pivotY + y + (height / 2 - pivotY) * scaleY;
                const placedWidth = cinematic ? width : outputWidth;
                const placedHeight = cinematic ? height : outputHeight;
                uniforms.uPlacement.set([scaleX * width / placedWidth, scaleY * height / placedHeight,
                    2 * centerX / placedWidth - 1, 1 - 2 * centerY / placedHeight]);
                uniforms.uOpacity = alpha;
            } else {
                uniforms.uPlacement.set([1, 1, 0, 0]);
                uniforms.uOpacity = 1;
            }
        }
        if (cinematic) {
            this.transitionPass ??= new PortraitTransitionPass();
            this.transitionPass.draw(this.renderer, portrait, width, height, resolution, plain, fullMotion);
        } else {
            const container = plain ? this.plainFrame(portrait, motion) : portrait.root;
            this.renderer.render({ container, clear: true });
        }
        const gl = this.renderer.gl;
        if (gl.isContextLost() || (checkUpload && gl.getError() !== gl.NO_ERROR)) {
            throw new Error('Pixi could not render the portrait effect');
        }
        const bitmap = this.surface.transferToImageBitmap();
        try { target.transferFromImageBitmap(bitmap); }
        finally { bitmap.close(); }
    }

    clearTransition() {
        this.transitionPass?.destroy();
        this.transitionPass = null;
    }

    plainFrame(portrait, motion) {
        if (!this.motionStage) {
            this.motionStage = new Container();
            this.motionSprite = new Sprite();
            this.motionStage.addChild(this.motionSprite);
        }
        const sprite = this.motionSprite;
        const [left, top, sourceWidth, sourceHeight] = portrait.rect;
        sprite.texture = portrait.texture;
        const { x, y, scaleX, scaleY, alpha, padX, padY, pivotX, pivotY } = motion;
        sprite.position.set(padX + pivotX + x + (left - pivotX) * scaleX,
            padY + pivotY + y + (top - pivotY) * scaleY);
        sprite.scale.set(scaleX * sourceWidth / sprite.texture.width, scaleY * sourceHeight / sprite.texture.height);
        sprite.alpha = alpha;
        return this.motionStage;
    }

    destroy() {
        this.abort.abort();
        this.clearTransition();
        this.motionStage?.destroy({ children: true });
        this.renderer.destroy();
    }
}
