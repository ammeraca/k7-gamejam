import Character from "../webgl/Character";
import inputManager from "./InputManager";

export default class PlayerController {

    // static instance: PlayerController | null = null;

    characters: Character[] = [];

    constructor() {
        this.setupEventListeners();

        // if (PlayerController.instance) {
        //     throw new Error("PlayerController instance already exists.");
        // }

        // PlayerController.instance = this;
    }

    setupEventListeners() {
        inputManager.on("joystick-move", this.moveCharacter);
        document.addEventListener("keydown", (event) => {
            if (event.key === "d") {
                this.moveCharacter(0.9);
            }
            else if (event.key === "q") {
                this.moveCharacter(-0.9);
            }
        });
    }

    addCharacter(character: Character) {
        this.characters.push(character);
    }

    removeCharacter(character: Character) {
        const index = this.characters.indexOf(character);
        if (index !== -1) {
            this.characters.splice(index, 1);
        }
    }

    resetCharacters() {
        this.characters = [];
    }

    moveCharacter = (positionX: number) => {
        this.characters.forEach(character => {
            if (character) {

                character.move(positionX);

            } else {

                console.warn("Character instance not found.");

            }
        });
    }
}