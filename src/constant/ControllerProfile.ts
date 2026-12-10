interface ControllerProfile {
    jump: string | number;
    saveColor: string | number;
    camera: string | number;
}

export const AxisController: ControllerProfile = {
    jump: "a",
    saveColor: "x",
    camera: "i"
}

export const GamepadController: ControllerProfile = {
    jump: 0,
    saveColor: 2,
    camera: 3
}

export const KeyboardController: ControllerProfile = {
    jump: " ",
    saveColor: "a",
    camera: "e"
}