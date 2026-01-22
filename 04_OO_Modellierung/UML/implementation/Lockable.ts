export interface Lockable {
    isLocked(): boolean;
    lock(): void;
    unlock(): void;
}
