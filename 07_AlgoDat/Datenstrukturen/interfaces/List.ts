export interface List {
    add(element: Node): void;
    get(index: number): Node | undefined;
    remove(index: number): Node | undefined;
    size(): number;
}