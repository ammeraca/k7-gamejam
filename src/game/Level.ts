import * as THREE from 'three/webgpu';
import { webgl } from '../../main';
import Game from './Game';
import { texture, uv, vec2 } from 'three/tsl';

export default class Level {
    atlasSize: { w: number; h: number };
    frameSize: { x: number; y: number; w: number; h: number };
    texture: THREE.Texture;

    constructor() {}
    init() {
        this.createLevel();
    }
    getSizes() {
        const name = 'testAtlas';
        this.atlasSize = Game.instance.atlasManager.getMetaDataFromAtlas(name).size;
        this.frameSize = Game.instance.atlasManager.getObjectFromAtlas(name, 'Rectangle 4.png').frame;
        this.texture = Game.instance.atlasManager.items[name].texture;
    }
    createLevel() {
        this.getSizes();
        const mesh = new THREE.Mesh(this.createGeometry(), this.createMaterial());
        webgl.scene.add(mesh);
        mesh.lookAt(webgl.scene.cameraManager.camera.position)
    }
    createGeometry() {
        return new THREE.PlaneGeometry(this.frameSize.w / Game.instance.ppu, this.frameSize.h / Game.instance.ppu);
    }
    createMaterial() {
        const { x, y, w, h } = this.frameSize;
        const { w: aw, h: ah } = this.atlasSize;
        const u0 = x / aw;
        const v0 = 1 - (y + h) / ah; // bord bas de la région (origine en bas à gauche)

        const offset = vec2(u0, v0);
        const scale = vec2(w / aw, h / ah);

        const atlasUV = uv().mul(scale).add(offset);

        const material = new THREE.MeshBasicNodeMaterial();
        material.colorNode = texture(this.texture, atlasUV);
        material.transparent = true;
        return material;
    }
}
