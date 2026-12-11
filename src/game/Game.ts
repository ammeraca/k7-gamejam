import AtlasManager from './atlas/AltasManager';
import LayerManager from "./LayerManager";
import PlayerController from "./PlayerController";
import Level from './Level';
import Character from '../webgl/Character';
import { webgl } from '../../main';
import Time from '../utils/Time';

export default class Game {

    static instance: Game | null = null;
    declare layerManager: LayerManager;
    declare playerController: PlayerController;
    declare atlasManager: AtlasManager;
    declare time: Time
    public ppu = 100;
    character: Character;

    constructor() {
        console.log("Game initialized");

        if (Game.instance) {
            throw new Error("Game instance already exists.");
        }

        Game.instance = this;
    }

    async init() {
        this.time = new Time();
        this.atlasManager = await this.createAtlasLoader();
        this.layerManager = new LayerManager();
        this.playerController = new PlayerController();
        const level = new Level();
        level.init();
        this.createCharacter();
    }

    async createAtlasLoader() {
        const atlasLoader = new AtlasManager();
        atlasLoader.on('ready', () => console.log('ready'));
        await atlasLoader.startLoading();
        return atlasLoader;
    }

    createCharacter() {
        this.character = new Character();
        webgl.scene.add(this.character);
    }

    update() {
        this.playerController.update();
        this.character.update();
    }
}

