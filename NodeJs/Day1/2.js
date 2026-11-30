// Types of methods for import export 

// // internal module

const add = (a, b) => {
    console.log(a + b);
}
const sub = (a, b) => {
    console.log(a - b);
}

const multi = (a, b) => {
    console.log(a * b);
}

// // 1. Common JS MEthod for exporting

module.exports = { add, sub };

// 2. ES6 Method for Exporting

// export {multi}


