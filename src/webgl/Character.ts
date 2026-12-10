import { BoxGeometry, Group, Mesh, MeshBasicMaterial } from "three/webgpu";
import Game from "../game/Game";

export default class Character extends Group {

    speed: number = 0.1; // Adjust the speed as needed

    constructor() {
        super();
        this.initMesh();

        Game.instance?.playerController.addCharacter(this);
    }

    initMesh() {
        const geometry = new BoxGeometry(0.5, 0.5, 0.5);
        const materialRouge = new MeshBasicMaterial({ color: 0xffffff });
        const mesh = new Mesh(geometry, materialRouge);
        this.add(mesh);
        this.position.set(0, 0, -1); // Starting position
    }

    move(x: number) {
        console.log(`Moving character to x: ${x}`);
        this.position.x -= x * this.speed;
    }

    dispose() {
        Game.instance?.playerController.removeCharacter(this);
    }
}