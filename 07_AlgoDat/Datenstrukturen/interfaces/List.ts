import { Node } from "../interfaces/Node";

export interface List<Node> {
    add(element: Node): void;
    get(index: number): Node | undefined;
    remove(index: number): Node | undefined;
    size(): number;
}