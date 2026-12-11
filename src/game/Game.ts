import AtlasManager from './atlas/AltasManager';
import LayerManager from "./LayerManager";
import PlayerController from "./PlayerController";
import Level from './Level';

export default class Game {

    static instance: Game | null = null;
    declare layerManager: LayerManager;
    declare playerController: PlayerController;
    declare atlasManager: AtlasManager;
    public ppu = 100;

    constructor() {
        console.log("Game initialized");

        if (Game.instance) {
            throw new Error("Game instance already exists.");
        }

        Game.instance = this;
    }

    async init() {
        this.atlasManager = await this.createAtlasLoader();
        this.layerManager = new LayerManager();
        this.playerController = new PlayerController();
        const level = new Level();
        level.init()
    }

    async createAtlasLoader() {
        const atlasLoader = new AtlasManager();
        atlasLoader.on('ready', () => console.log('ready'));
        await atlasLoader.startLoading();
        return atlasLoader;
    }
}

