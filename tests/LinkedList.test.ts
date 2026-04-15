import { describe, it, expect } from "vitest";
import { LinkedList } from "../src/LinkedList/LinkedList";

function createList(values: number[]): LinkedList<number> {
  const list = new LinkedList<number>();

  values.forEach((v) => list.addLast(v));

  return list;
}
/*
contains
deleteFirst
deleteLast
addAtPosition
deleteAtPosition
hasCycle
*/
describe("LinkedList-isEmpty", () => {
  it("should return true if the list is empty", () => {
    const list = createList([]);
    expect(list.isEmpty()).toBe(true);
  });
  it("should return false if the list is not empty", () => {
    const list = createList([1, 2, 3]);
    expect(list.isEmpty()).toBe(false);
  });
});

describe("LinkedList-addFirst", () => {
  it("should add a node at the beginning of the list", () => {
    const list = createList([1, 2, 3]);
    list.addFirst(5);
    expect(list.Head?.value).toBe(5);
    expect(list.Tail?.value).toBe(3);
    expect(list.Size).toBe(4);
  });
});

describe("LinkedList-addLast", () => {
  it("with an empty list should add node at the end of the list and change the value of tail", () => {
    const list = createList([]);
    list.addLast(10);
    expect(list.Head?.value).toBe(10);
    expect(list.Tail?.value).toBe(10);
    expect(list.Size).toBe(1);
  });
  it("should add a node at the end of the list and change the value of the tail", () => {
    const list = createList([10, 20]);
    list.addLast(15);
    expect(list.Tail?.value).toBe(15);
    expect(list.Size).toBe(3);
  });
});

describe("linkedList-getValue", () => {
  it("should be throw an error with a wrong position", () => {
    const list = createList([1, 2, 3]);
    expect(() => list.getValue(-1)).toThrow("Invalid position");
    expect(() => list.getValue(4)).toThrow("Invalid position");
  });
  it("should be return the correct value at the position", () => {
    const list = createList([1, 2, 3]);
    expect(list.getValue(2)).toBe(2);
    expect(list.getValue(1)).toBe(1);
  });
});
