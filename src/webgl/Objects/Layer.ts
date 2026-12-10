import { Group } from "three/webgpu";
import Game from "../../game/Game";
import { K7 } from "../../constant/K7";

export default class Layer extends Group {
    name: string;
    color: string;

    constructor(name: string, color: string) {
        super();
        this.name = name;
        this.color = color;
        this.visible = false; // Initially hidden

        Game.instance?.layerManager.on("layer-changed", this.toggle);
    }

    toggle = () => {
        const currentLayer = Game.instance?.layerManager.currentLayer;
        const savedLayer = Game.instance?.layerManager.savedLayer;

        if (currentLayer != null && K7[currentLayer] === this.color
            || savedLayer != null && K7[savedLayer] === this.color) {
            this.visible = true;
        } else {
            this.visible = false;
        }
    }
}