export interface Stack<T> {
    push(element: T): void;
    pop(): T | undefined;
    size(): number;
}