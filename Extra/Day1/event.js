var EventEmitter = require("events");

var ee = new EventEmitter();

ee.on("chintu", () => {
  console.log("welcome");
});

ee.on("clk", (text) => {
  console.log(text);
  ee.emit("chintu");
});
ee.emit("clk", "hello world");



// emit --> trigger/ invokeing /calling 

// on --> handler / Listener
