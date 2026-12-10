import WebGLApp from './src/webgl';
import './src/style/app.scss';
import InputManager from './src/game/InputManager';

const webgl = new WebGLApp();
webgl.init();

const inputManager = new InputManager();