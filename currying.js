// Currying
const add = a => b => a + b;
console.log(add(2)(3)); // 5

function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) return fn.apply(this, args);
    return (...next) => curried.apply(this, args.concat(next));
  };
}

function volume(l, w, h) { return l * w * h; }
const curriedVolume = curry(volume);
console.log(curriedVolume(2)(3)(4)); // 24
