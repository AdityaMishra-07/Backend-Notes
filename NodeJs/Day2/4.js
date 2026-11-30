//http module

// step1;
// request and response both are object
// request for client
// response for server
const http = require("http");
const server = http.createServer((request, response) => {
    // console.log("hello from our own server");
    // request.write("hello from our own server")
    response.end("it is imp if we write ");
});
server.listen(8080, () => {
    console.log("server is running at port 8080");
});