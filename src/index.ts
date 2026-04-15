// export * from "./linear/Stack"
// export * from "./linear/Queue"

import { LinkedList } from "./linkedList/LinkedList";

const linkedList = new LinkedList<number>();
linkedList.addFirst(1);
linkedList.addFirst(2);
linkedList.addFirst(3);
console.log(linkedList.toString());
linkedList.addFirst(4);
console.log(linkedList.toString());
linkedList.addLast(6);
console.log(linkedList.toString());
linkedList.addAtPosition(5, 2);
console.log(linkedList.toString());

//delete first
const deletedFirst = linkedList.deleteFirst();
console.log(deletedFirst, "deletedFirst");
console.log(linkedList.toString());
//delete last
const deletedLast = linkedList.deleteLast();
console.log(deletedLast, "deletedLast");
console.log(linkedList.toString());
//delete at position
const deletedAtPosition = linkedList.deleteAtPosition(2);
console.log(deletedAtPosition, "deletedAtPosition");
console.log(linkedList.toString());
console.log(linkedList.contains(5));
console.log(linkedList.contains(1));
console.log(linkedList.contains(7));
console.log(linkedList.toString());
console.log(linkedList.isEmpty());
let position = linkedList.getValue(1);
console.log(position);
linkedList.addFirst(1);
linkedList.addFirst(2);
linkedList.addFirst(3);
linkedList.addLast(7);
linkedList.addLast(8);
linkedList.addLast(9);
console.log(linkedList.toString());
