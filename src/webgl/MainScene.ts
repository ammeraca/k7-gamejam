import { Color, PerspectiveCamera, WebGPURenderer } from 'three/webgpu';
import { MeshBasicMaterial } from 'three/webgpu';
import { Mesh } from 'three/webgpu';
import { BoxGeometry } from 'three/webgpu';
import { Scene } from 'three/webgpu';
import { Pane } from 'tweakpane';
import CameraManager from './CameraManager';
import { K7 } from '../constant/K7';
import Layer from './Objects/Layer';
import Character from './Character';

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
    cubeR: Mesh;
    cubeG: Mesh;
    cubeB: Mesh;
    layerR: Layer;
    layerB: Layer;
    layerG: Layer;
    character: Character;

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
        const materialRouge = new MeshBasicMaterial({ color: 0xff0000 });
        const materialVert = new MeshBasicMaterial({ color: 0x00ff00 });
        const materialBleu = new MeshBasicMaterial({ color: 0x0000ff });

        this.cubeR = new Mesh(geometry, materialRouge);
        this.cubeG = new Mesh(geometry, materialVert);
        this.cubeG.position.x = 2;
        this.cubeB = new Mesh(geometry, materialBleu);
        this.cubeB.position.x = -2;
        this.layerR = new Layer(K7[0], K7[0]);
        this.layerR.add(this.cubeR);
        this.add(this.layerR);

        this.layerG = new Layer(K7[1], K7[1]);
        this.layerG.add(this.cubeG);
        this.add(this.layerG);

        this.layerB = new Layer(K7[2], K7[2]);
        this.layerB.add(this.cubeB);
        this.add(this.layerB);

        this.character = new Character();
        this.add(this.character);

        const characterFolder = this.debugger.addFolder({ title: 'Character' });
        characterFolder.addBinding(this.character, 'speed', {
            min: 0.01,
            max: 0.5,
            step: 0.01,
        });
    }

    createCamera() {
        const camera = new PerspectiveCamera(45, this.renderWidth / this.renderHeight, 0.1, 500);

        camera.position.z = 5;

        return camera;
    }
}
