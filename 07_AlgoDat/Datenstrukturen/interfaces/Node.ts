export interface Node<T> {
    getValue(): T;
    getNext(): Node<T> | null;
    setNext(next: Node<T> | null): void;
}