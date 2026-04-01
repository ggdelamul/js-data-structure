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
