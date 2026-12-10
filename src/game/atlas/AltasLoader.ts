import * as THREE from 'three/webgpu';

// import { EventEmitter } from './EventEmitter';
// import type { Source } from '../types/types';
import { DRACOLoader, type GLTF, GLTFLoader } from 'three/examples/jsm/Addons.js';
import { atlases } from './atlases';
import { AtlasData, AtlasResource } from './types';

export default class AtlasLoader {
    declare items: { [key: string]: { texture: THREE.Texture; atlas: AtlasData } };
    declare toLoad: number;
    declare loaded: number;
    declare loaders: {
        textureLoader?: THREE.TextureLoader;
    };

    constructor() {
        // Options
        this.toLoad = atlases.length;
        this.loaded = 0;
        this.items = {};

        this.setLoaders();
    }

    setLoaders() {
        this.loaders = {};
        this.loaders.textureLoader = new THREE.TextureLoader();
    }

    async startLoading() {
        const promises = atlases.map(async (source) => {
            const file = await this.loaders.textureLoader.loadAsync(source.resourcePath);
            this.sourceLoaded(source, file);
        });

        await Promise.all(promises);
    }

    sourceLoaded(source: AtlasResource, file: THREE.Texture) {
        this.items[source.name] = { texture: file, atlas: source.atlasData };
        this.loaded++;

        if (this.loaded === this.toLoad) {
            console.log(this.items);
            // this.trigger('ready');
        }
    }
}
