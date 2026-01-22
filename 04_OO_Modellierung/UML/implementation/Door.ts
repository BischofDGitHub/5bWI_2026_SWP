import { Lockable } from "./Lockable.ts";

export class Door implements Lockable {
    private locked: boolean = false;

    isLocked(): boolean {
        return this.locked;
    }

    lock(): void {
        this.locked = true;
    }

    unlock(): void {
        this.locked = false;
    }
}
