// Promises & async/await with error handling
function fetchUser(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => (id ? resolve({ id, name: 'Ada' }) : reject(new Error('No ID'))), 300);
  });
}

async function main() {
  try {
    const user = await fetchUser(7);
    console.log('user', user);
  } catch (err) {
    console.error('failed', err.message);
  }
}

main();
