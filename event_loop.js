// Event loop: microtasks vs macrotasks
console.log('A');
setTimeout(() => console.log('B setTimeout'), 0);
Promise.resolve().then(() => console.log('C microtask'));
console.log('D');
// Expected order: A, D, C microtask, B setTimeout
