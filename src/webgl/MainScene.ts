import { Color, PerspectiveCamera, WebGPURenderer } from 'three/webgpu';
import { MeshBasicMaterial } from 'three/webgpu';
import { Mesh } from 'three/webgpu';
import { BoxGeometry } from 'three/webgpu';
import { Scene } from 'three/webgpu';
import { Pane } from 'tweakpane';
import CameraManager from './CameraManager';

type SceneOptions = {
    renderer: WebGPURenderer;
    debugger: Pane;
    renderWidth: number;
    renderHeight: number;
};

export default class MainScene extends Scene {
    renderer: WebGPURenderer;
    debugger: Pane;
    cameraManager: CameraManager;
    renderWidth: number;
    renderHeight: number;

    constructor(options: SceneOptions) {
        super();

        this.renderer = options.renderer;
        this.debugger = options.debugger;

        this.renderWidth = options.renderWidth;
        this.renderHeight = options.renderHeight;
        this.cameraManager = new CameraManager({
            renderer: this.renderer,
            debugger: this.debugger,
            renderWidth: this.renderWidth,
            renderHeight: this.renderHeight,
        });

        this.background = new Color(0x000000);

        const geometry = new BoxGeometry(1, 1, 1);
        const material = new MeshBasicMaterial({ color: 0xff0000 });

        const mesh = new Mesh(geometry, material);
        this.add(mesh);
    }

    createCamera() {
        const camera = new PerspectiveCamera(45, this.renderWidth / this.renderHeight, 0.1, 500);

        camera.position.z = 5;

        return camera;
    }
}
