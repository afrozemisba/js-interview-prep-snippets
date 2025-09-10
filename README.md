# JavaScript Interview Prep Snippets

A collection of **JavaScript (ES6+) code snippets** with explanations.  
This repo is meant for learners preparing for frontend interviews and developers revisiting core JS concepts.

## ✨ Topics Covered
1. **Closures**
2. **Promises & async/await**
3. **Array methods** (map, filter, reduce)
4. **Event loop & setTimeout**
5. **Object destructuring & spread/rest**
6. **Shallow vs. deep copy**
7. **Currying**

## 🛠️ How to Use
Each file contains:
- Example code
- Comments explaining the logic
- Example outputs

Run examples using **Node.js** or directly in the **browser console**.

```bash
node closures.js
node promises_async.js
node arrays.js
node event_loop.js
node destructuring.js
node copy.js
node currying.js
```

## 📖 Example Snippet

```javascript
// Example: Closure
function outer() {
  let count = 0;
  return function inner() {
    count++;
    return count;
  };
}

const counter = outer();
console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3
```

## ✅ Why This Repo?
- Helps developers **prepare for JavaScript interviews**
- Covers both **fundamentals and advanced ES6+ concepts**
- Can be expanded with more snippets over time

## 🤝 Contributions
Feel free to fork and add your own interview prep snippets!
