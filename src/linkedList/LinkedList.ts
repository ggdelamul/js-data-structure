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
  addFirst(value: T) {
    const newNode = new Node(value);
    if (!this.Head) {
      this.Head = newNode;
      this.Tail = newNode;
    } else {
      newNode.next = this.Head;
      this.Head = newNode;
    }
    this.Size++;
  }
  addLast() {}
  addAtPosition() {}
  deleteFirst() {}
  deleteLast() {}
  deleteAtPosition() {}
  hasCycle() {}
  contains() {}
  toString() {
    let current = this.Head;
    let str = "";
    while (current) {
      str += current.value;
      current = current.next;
    }
    return str;
  }
  getValue() {}
}
