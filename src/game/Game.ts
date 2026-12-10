import LayerManager from "./LayerManager";
import PlayerController from "./PlayerController";

export default class Game {

    static instance: Game | null = null;
    declare layerManager: LayerManager;
    declare playerController: PlayerController;

    constructor() {
        console.log("Game initialized");

        if (Game.instance) {
            throw new Error("Game instance already exists.");
        }

        Game.instance = this;
    }

    init() {
        this.layerManager = new LayerManager();
        this.playerController = new PlayerController();
    }
}

