import { Stack as StackInterface } from "../interfaces/Stack";
import { Node } from "./Node";

export class Stack<T> implements StackInterface<T> {
    private head: Node<T> | null;
    private length: number;

    constructor() {
        this.head = null;
        this.length = 0;
    }

    public push(element: T): void {
        const newNode = new Node<T>(element);
        if (!this.head) {
            this.head = newNode;
        } else {
            newNode.setNext(this.head);
            this.head = newNode;
        }
        this.length++;
    }

    public pop(): T | undefined {
        if (!this.head) {
            return undefined;
        }
        const value = this.head.getValue();
        this.head = this.head.getNext();
        this.length--;
        return value;
    }

    public size(): number {
        return this.length;
    }
}
