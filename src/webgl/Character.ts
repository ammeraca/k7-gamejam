import { BoxGeometry, Group, Mesh, MeshBasicMaterial, MathUtils } from 'three/webgpu';
import Game from "../game/Game";
import { webgl } from '../../main';

export default class Character extends Group {
    maxSpeed = 5;
    damping = 10;

    inputX = 0;
    velocityX = 0;

    constructor() {
        super();
        this.initMesh();
        Game.instance?.playerController.addCharacter(this);

        const folder = webgl.scene.debugger.addFolder({ title: 'Character' });
        folder.addBinding(this, 'maxSpeed', { min: 1, max: 15, step: 0.1 });
        folder.addBinding(this, 'damping', { min: 1, max: 30, step: 0.5 });
    }

    initMesh() {
        const geometry = new BoxGeometry(0.5, 0.5, 0.5);
        const material = new MeshBasicMaterial({ color: 0xffffff });
        this.add(new Mesh(geometry, material));
    }

    update() {
        const targetVelocity = (this.inputX * this.maxSpeed) / 1000;

        this.velocityX = MathUtils.damp(this.velocityX, targetVelocity, this.damping / 1000, Game.instance.time.delta);

        // Reset if value too low
        if (Math.abs(this.velocityX) < 0.001 && this.inputX === 0) this.velocityX = 0;

        this.position.x += this.velocityX * Game.instance.time.delta;
    }

    dispose() {
        Game.instance?.playerController.removeCharacter(this);
    }
}