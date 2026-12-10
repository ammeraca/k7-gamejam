// @ts-ignore
import { Axis } from "axis-api";
import { AxisController, GamepadController, KeyboardController } from "../constant/ControllerProfile";
import { EventEmitter } from "../utils/EventEmitter";

export default class InputManager extends EventEmitter {

    gamepadEmulator: any;
    jumpButton: any;
    saveColorButton: any;
    cameraButton: any;
    jumpButtonPressed: boolean = false;


    constructor() {
        super();
        this.setupInput();
        this.setupEventListeners();
    }

    setupInput() {
        this.setupKeyboardInput();
        this.setupGamepadInput();

        this.jumpButton = Axis.buttonManager.getButton(AxisController.jump, 1);
        this.saveColorButton = Axis.buttonManager.getButton(AxisController.saveColor, 1);
        this.cameraButton = Axis.buttonManager.getButton(AxisController.camera, 1);

        this.lightsOn();
    }

    setupKeyboardInput() {
        Axis.registerKeys(KeyboardController.jump, AxisController.jump, 1); // Sauter
        Axis.registerKeys(KeyboardController.saveColor, AxisController.saveColor, 1); // Save color
        Axis.registerKeys(KeyboardController.camera, AxisController.camera, 1); // Camera
        // Axis.registerKeys("s", "s", 1); // keyboard key "s" to button "s" from group 1
        // Axis.registerKeys(" ", "w", 1); // keyboard key Space to button "w" from group 1
    }

    setupGamepadInput() {

        this.gamepadEmulator = Axis.createGamepadEmulator(0); // 0 is the gamepad index, usually the first gamepad connected to your computer

        Axis.registerGamepadEmulatorKeys(this.gamepadEmulator, GamepadController.jump, AxisController.jump, 1);
        Axis.registerGamepadEmulatorKeys(this.gamepadEmulator, GamepadController.saveColor, AxisController.saveColor, 1);
        Axis.registerGamepadEmulatorKeys(this.gamepadEmulator, GamepadController.camera, AxisController.camera, 1);


        this.update();

    }

    lightsOn() {
        this.jumpButton.setLedColor("red");
        this.saveColorButton.setLedColor("red");
        this.cameraButton.setLedColor("red");
    }

    setupEventListeners() {

        this.jumpButton.addEventListener("keydown", () => {
            this.jumpButtonPressed = true;
            this.trigger("jump");
        });

        this.jumpButton.addEventListener("keyup", () => {
            if (!this.jumpButtonPressed) {
                return;
            }
            this.jumpButtonPressed = false;
            this.trigger("stop-jump");
        });

        this.saveColorButton.addEventListener("keydown", () => {
            this.trigger("save-color");
        });

        this.cameraButton.addEventListener("keydown", () => {
            this.trigger("change-camera");
        });

    }

    update() {
        this.gamepadEmulator.update();

        requestAnimationFrame(this.update.bind(this));
    }

}