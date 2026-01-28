import { Queue as QueueInterface } from "../interfaces/Queue";
import { Node } from "./Node";

export class Queue<T> implements QueueInterface<T> {
    private head: Node<T> | null;
    private tail: Node<T> | null;
    private length: number;

    constructor() {
        this.head = null;
        this.tail = null;
        this.length = 0;
    }

    public enqueue(element: T): void {
        const newNode = new Node<T>(element);
        if (!this.head) {
            this.head = newNode;
            this.tail = newNode;
        } else {
            this.tail!.setNext(newNode);
            this.tail = newNode;
        }
        this.length++;
    }

    public dequeue(): T | undefined {
        if (!this.head) {
            return undefined;
        }
        const value = this.head.getValue();
        this.head = this.head.getNext();
        if (!this.head) {
            this.tail = null;
        }
        this.length--;
        return value;
    }

    public size(): number {
        return this.length;
    }
}
