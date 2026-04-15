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
      this.Tail!.next = newNode;
      this.Tail = newNode;
    }

    this.Size++;
  }

  addAtPosition(value: T, position: number) {
    if (position < 0 || position > this.Size) {
      throw new Error("Invalid position");
    }

    if (position === 0) return this.addFirst(value);
    if (position === this.Size) return this.addLast(value);

    let current = this.Head!;
    let count = 0;

    while (count < position - 1) {
      current = current.next!;
      count++;
    }

    const newNode = new Node(value);
    newNode.next = current.next;
    current.next = newNode;

    this.Size++; // 🔴 manquait
  }

  deleteFirst(): Node<T> {
    if (!this.Head) throw new Error("List is empty");

    const deletedNode = this.Head;
    this.Head = this.Head.next;

    if (!this.Head) this.Tail = null;

    this.Size--;
    return deletedNode;
  }

  deleteLast(): Node<T> {
    if (!this.Head) throw new Error("List is empty");

    if (!this.Head.next) {
      const deleted = this.Head;
      this.Head = null;
      this.Tail = null;
      this.Size--;
      return deleted;
    }

    let current = this.Head;
    while (current.next !== this.Tail) {
      current = current.next!;
    }

    const deletedNode = this.Tail!;
    current.next = null;
    this.Tail = current;

    this.Size--;
    return deletedNode;
  }

  deleteAtPosition(position: number): Node<T> {
    if (position < 0 || position >= this.Size) {
      throw new Error("Invalid position");
    }

    if (position === 0) return this.deleteFirst();
    if (position === this.Size - 1) return this.deleteLast();

    let current = this.Head!;
    let count = 0;

    while (count < position - 1) {
      current = current.next!;
      count++;
    }

    const deletedNode = current.next!;
    current.next = deletedNode.next;

    this.Size--;
    return deletedNode;
  }

  hasCycle(): boolean {
    let slow = this.Head;
    let fast = this.Head;

    while (fast && fast.next) {
      slow = slow!.next;
      fast = fast.next.next;

      if (slow === fast) {
        return true;
      }
    }

    return false;
  }

  contains(value: T): boolean {
    let current = this.Head;

    while (current) {
      if (current.value === value) return true;
      current = current.next;
    }

    return false;
  }

  toString() {
    let current = this.Head;
    let str = "";

    while (current) {
      str += current.value + " -> ";
      current = current.next;
    }

    return str + "null";
  }

  isEmpty(): boolean {
    return this.Size === 0;
  }

  getValue(position: number): T {
    if (position < 0 || position >= this.Size) {
      throw new Error("Invalid position");
    }

    let current = this.Head!;
    let count = 0;

    while (count < position - 1) {
      current = current.next!;
      count++;
    }

    return current.value;
  }
}
