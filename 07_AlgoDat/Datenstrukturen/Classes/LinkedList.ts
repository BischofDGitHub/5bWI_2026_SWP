export class LinkedList<T> implements List<T> {
    private head: Node<T> | null;
    private length: number;
    constructor() {
        this.head = null;
        this.length = 0;
    }
    public add(element: T): void {
        const newNode = new Node<T>(element);
        if (!this.head) {
            this.head = newNode;
        } else {
            let current = this.head;
            while (current.getNext()) {
                current = current.getNext()!;
            }
            current.setNext(newNode);
        }
        this.length++;
    }

    public get(index: number): T | undefined {
        if (index < 0 || index >= this.length) {
            return undefined;
        }
        let current = this.head;
        for (let i = 0; i < index; i++) {
            current = current!.getNext();
        }
        return current!.getValue();  
    }

    public remove(index: number): T | undefined {
        if (index < 0 || index >= this.length || !this.head) {
            return undefined;
        }
        let removedValue: T;
        if (index === 0) {
            removedValue = this.head.getValue();
            this.head = this.head.getNext();
        } else {
            let current = this.head;
            for (let i = 0; i < index - 1; i++) {
                current = current.getNext()!;
            }
            const nodeToRemove = current.getNext()!;
            removedValue = nodeToRemove.getValue();
            current.setNext(nodeToRemove.getNext());
        }
        this.length--;
        return removedValue;
    }

    public size(): number {
        return this.length;
    }
}

import { Node } from "./Node";
import { List } from "../interfaces/List";