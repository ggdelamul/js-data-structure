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
  addLast(value: T) {
    const newNode = new Node(value);
    if (!this.Head) {
      this.Head = newNode;
      this.Tail = newNode;
    } else {
      if (this.Tail) {
        this.Tail.next = newNode;
        this.Tail = newNode;
      }
    }
    this.Size++;
  }
  addAtPosition(value: T, position: number) {
    if (position < 0 || position > this.Size) {
      throw new Error("Invalid position");
    }
    if (position === 0) {
      this.addFirst(value);
    } else if (position === this.Size) {
      this.addLast(value);
    } else {
      let current = this.Head;
      let count = 0;
      let newNode = new Node(value);
      while (count < position - 1) {
        if (current) {
          current = current.next;
          count++;
        }
      }
      if (current) {
        newNode.next = current.next;
        current.next = newNode;
      }
    }
  }
  deleteFirst(): Node<T> {
    if (!this.Head) {
      throw new Error("List is empty");
    }
    const deletedNode = this.Head;
    this.Head = this.Head.next;
    this.Size--;
    if (!this.Head) {
      this.Tail = null;
    }
    return deletedNode;
  }
  deleteLast(): Node<T> {
    if (!this.Head) {
      throw new Error("List is empty");
    }
    let current = this.Head;
    let prev = null;
    while (current.next) {
      prev = current;
      current = current.next;
    }
    const deletedNode = current;
    if (prev) {
      prev.next = null;
      this.Tail = prev;
    } else {
      this.Head = null;
      this.Tail = null;
    }
    this.Size--;
    return deletedNode;
  }
  deleteAtPosition(position: number): Node<T> | null {
    if (position < 0 || position > this.Size) {
      throw new Error("Invalid position");
    }
    if (position === 0) {
      this.deleteFirst();
    }
    if (position === this.Size) {
      this.deleteLast();
    }
    let current = this.Head;
    let count = 0;
    let deletedNode = null;
    while (count < position - 1) {
      if (current) {
        current = current.next;
        count++;
      }
      if (current && current.next) {
        deletedNode = current.next;
        current.next = current.next.next;
      }
    }
    this.Size--;
    return deletedNode;
  }
  hasCycle() {}
  contains(value: T): boolean {
    let current = this.Head;
    while (current != null) {
      if (current.value === value) {
        return true;
      } else {
        current = current.next;
      }
    }
    return false;
  }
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
