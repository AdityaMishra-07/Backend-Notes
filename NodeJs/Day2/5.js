const http = require("http");
const fs = require("fs"); // for managing file system

const server = http.createServer((req, res) => {
    if (req.url == "/" && req.method == "GET") {
        res.end("welcome to our app one route 1");
    }
    else if (req.url == "/add" && req.method == "POST") {
        console.log(req.body)// here it give undefined
        let str = "";

        req.on("data", (chunk) => {
            str += chunk;
        });
        req.on("end", () => {
            console.log(str);
        });
        res.end("Data added successfully ");
        // this is a second drawback of node js
        // on is a method
        // data, end is a event
    }
    else if (req.url == "/data") {
        const data = fs.readFileSync("./3.httpmodule.txt", "utf-8"); // here we connect file futur we connect data base in same method
        res.end(data);
    } else if (req.url == "/api") {
        const data = fs.readFileSync("./6.json", "utf-8"); // here we connect file futur we connect data base in same method
        res.end(data);
    } else if (req.url == "/stream") {
        const data = fs.createReadStream("./3.httpmodule.txt", "utf-8");
        data.pipe(res);
    }
    else {
        res.end("invalid url");
    }
});

server.listen(8080, () => {
    console.log("server started running at port 8080")
})