// Destructuring & rest/spread
const user = { id: 1, name: 'Ada', role: 'mentor' };
const { name, ...rest } = user;
console.log(name); // Ada
console.log(rest); // { id: 1, role: 'mentor' }

const arr = [10, 20, 30, 40];
const [first, ...others] = arr;
console.log(first, others); // 10 [20,30,40]
