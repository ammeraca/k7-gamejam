import { WebGPURenderer } from 'three/webgpu';
import { Pane } from 'tweakpane';
import MainScene from './MainScene';
import AtlasManager from '../game/atlas/AltasManager';
import Game from '../game/Game';

export default class WebGLApp {
    renderWidth: number;
    renderHeight: number;

    declare renderer: WebGPURenderer;
    declare debugger: Pane;
	declare atlasLoader: AtlasLoader;

    declare scene: MainScene;
    declare game: Game;

    constructor(options = {}) {
        this.renderWidth = window.innerWidth;
        this.renderHeight = window.innerHeight;
    }

    async init() {
        this.game = new Game();
        this.game.init();

        this.renderer = await this.createRenderer();
        this.debugger = this.createDebugger();
        this.scene = this.createMainScene();
        this.atlasLoader = await this.createAtlasLoader();

        this.resize();

        this.setupEventListeners();
    }

    async createRenderer() {
        const renderer = new WebGPURenderer({
            canvas: document.querySelector('canvas')!, //FIXME:
        });
        await renderer.init();
        return renderer;
    }

    async createAtlasLoader() {
        const atlasLoader = new AtlasManager();
        atlasLoader.on('ready', () => console.log('ready'));
        await atlasLoader.startLoading();
        return atlasLoader;
    }

    createMainScene() {
        const scene = new MainScene({
            renderer: this.renderer,
            debugger: this.debugger,
            renderWidth: this.renderWidth,
            renderHeight: this.renderHeight,
        });

        return scene;
    }

    resize() {
      this.renderer.setSize(this.renderWidth, this.renderHeight);
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        this.scene.cameraManager.resize(this.renderWidth, this.renderHeight);

        // this.scene.resize(this.renderWidth, this.renderHeight);
    }

    render() {
        this.renderer.render(this.scene, this.scene.cameraManager.camera);
    }

    /**
     * Events
     */
    setupEventListeners() {
        window.addEventListener('resize', this.resizeHandler.bind(this));
        this.tickHandler();
    }

    resizeHandler() {
        this.renderWidth = window.innerWidth;
        this.renderHeight = window.innerHeight;

        this.resize();
    }

    tickHandler() {
        window.requestAnimationFrame(this.tickHandler.bind(this));

        // this.update();
        this.render();
    }

    /**
     * Debug
     */
    createDebugger() {
        const pane = new Pane({ title: 'WebGL App' });

        return pane;
    }
}
