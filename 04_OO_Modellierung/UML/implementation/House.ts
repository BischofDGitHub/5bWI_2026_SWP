import { Securable } from "./Securable.ts";
import { Door } from "./Door.ts";
import { Window } from "./Window.ts";

export class House implements Securable {
    public doors: Door[] = [];
    public windows: Window[] = [];

    constructor(numberOfDoors: number = 2, numberOfWindows: number = 5) {
        for (let i = 0; i < numberOfDoors; i++) {
            this.doors.push(new Door());
        }
        for (let i = 0; i < numberOfWindows; i++) {
            this.windows.push(new Window());
        }
    }

    isFullySecured(): boolean {
        const doorsLocked = this.doors.every(door => door.isLocked());
        const windowsLocked = this.windows.every(window => window.isLocked());
        return doorsLocked && windowsLocked;
    }
}
