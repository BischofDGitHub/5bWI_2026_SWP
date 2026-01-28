export interface Queue<T> {
    enqueue(element: T): void;
    dequeue(): T | undefined;
    size(): number;
}
