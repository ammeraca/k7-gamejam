import * as THREE from 'three/webgpu';

export default class Level {
    constructor() {}
    init() {
        this.createLevel();
    }
    createLevel() {
        const mesh = new THREE.Mesh(this.createGeometry(), this.createMaterial());
    }
    createGeometry() {
        return new THREE.PlaneGeometry();
    }
    createMaterial() {
        return new THREE.MeshStandardNodeMaterial();
    }
}
