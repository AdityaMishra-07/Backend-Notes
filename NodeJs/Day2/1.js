// crypto module -> it is core module

// 1.
const crypto = require("crypto");
const data = "password";

// const hash = crypto.createHash("sha256");
// console.log(hash);

// const result = hash.update(data);
// console.log(result);

// const ans = result.digest("hex");
// console.log(ans);

// shortcut
// console.log(crypto.createHash("sha256").update(data).digest("hex"));



// 2. randomInt
// const dice = crypto.randomInt(1, 7);
// console.log(dice);

// 3. raandomUUId
const id = crypto.randomUUID();
console.log(id);

