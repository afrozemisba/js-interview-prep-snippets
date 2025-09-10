// Shallow vs deep copy
const obj = { a: 1, nested: { x: 9 } };
const shallow = { ...obj }; // shallow copy
shallow.nested.x = 42;
console.log(obj.nested.x); // 42 (shared reference)

const deep = JSON.parse(JSON.stringify(obj));
deep.nested.x = 100;
console.log(obj.nested.x); // 42 (separate copy)
