import LayerManager from "./LayerManager";

export default class Game {

    static instance: Game | null = null;
    declare layerManager: LayerManager;

    constructor() {
        console.log("Game initialized");

        if (Game.instance) {
            throw new Error("Game instance already exists.");
        }

        Game.instance = this;
    }

    init() {
        this.layerManager = new LayerManager();
    }
}

