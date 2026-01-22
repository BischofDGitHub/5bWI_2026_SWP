import { Securable } from "./Securable.ts";
import { Door } from "./Door.ts";

export class Car implements Securable {
    public doors: Door[] = [];

    constructor(numberOfDoors: number = 4) {
        for (let i = 0; i < numberOfDoors; i++) {
            this.doors.push(new Door());
        }
    }

    areAllDoorsLocked(): boolean {
        return this.doors.every(door => door.isLocked());
    }
}
