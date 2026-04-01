import { Node } from "./Node";

export class LinkedList<T> {
  Head: Node<T> | null;
  Tail: Node<T> | null;
  Size: number;

  constructor() {
    this.Head = null;
    this.Tail = null;
    this.Size = 0;
  }
}
