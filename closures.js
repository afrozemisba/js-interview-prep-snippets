// Closures: function retaining access to its lexical scope
function makeCounter(start = 0) {
  let count = start;
  return function () {
    count += 1;
    return count;
  };
}

const c1 = makeCounter();
console.log(c1()); // 1
console.log(c1()); // 2

const c2 = makeCounter(10);
console.log(c2()); // 11
