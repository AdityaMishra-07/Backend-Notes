// api read CRUD operation

const express = require("express");
const fs = require("fs");

const app = express();


// express.json() is a middleware that is  used to parse
// req.body data.
app.use(express.json()); // it is middleware



// 1. Read operation Get Method 
app.get("/", (req, res) => {
    res.send("Welcome to home page")
});


// API - for read all the data from db.json
app.get("/data", (req, res) => {
    const data = JSON.parse(fs.readFileSync("./db.json", "utf-8"));
    res.send(data);
})

app.get("/stdata", (req, res) => {
    const data = JSON.parse(fs.readFileSync("./db.json", "utf-8"));
    res.send(data.student);
})
app.get("/tedata", (req, res) => {
    const data = JSON.parse(fs.readFileSync("./db.json", "utf-8"));
    res.send(data.teacher);
})


// 2. Create operation --> Post Method
// Post Route - read the user input data

app.post("/addstdata", (req, res) => {
    // user input data read
    const data = req.body;

    // step 1 Read db.json file data 
    const filedata = JSON.parse(fs.readFileSync("./db.json", "utf-8"));

    // step 2 read student data only from filedata
    const stdata = filedata.student;
    stdata.push(data);
    console.log(stdata);

    // step 3 update student data with new data taken from user input [request body ] at server 
    filedata.student = stdata;

    // step 4 update complete db.json file data with latest data that we prepare at server
    fs.writeFileSync("db.json", JSON.stringify(filedata));
    res.send("student data added");
});

// {
//     "id": 3,
//     "name": "mohan",
//     "age": 14
// }


// 3. update Operation  ---> put(complete data update), patch method(partial aupdate)

// complete update
app.put("/updatedata/:id", (req, res) => {

    const data = req.body;
    console.log(data)
    console.log(req.params) // {"id":2}

    const completedata = JSON.parse(fs.readFileSync("db.json", "utf-8"));

    const stdata = completedata.student;
    // console.log(stdata);


    const newdata = stdata.map((el) => {
        if (el.id == req.params.id) {
            return data
        } else {
            return el
        }
    });

    console.log(newdata);

    completedata.student = newdata;


    fs.writeFileSync("db.json", JSON.stringify(completedata));
    res.send("student data updated successfully")
})





// partially update
app.patch("/updatedata/:id", (req, res) => {

    const data = req.body;
    console.log(data)
    console.log(req.params) // {"id":2}

    const completedata = JSON.parse(fs.readFileSync("db.json", "utf-8"));

    const stdata = completedata.student;
    // console.log(stdata);


    const newdata = stdata.map((el) => {
        if (el.id == req.params.id) {
            return { ...el, ...data }
        } else {
            return el
        }
    });

    console.log(newdata);

    completedata.student = newdata;


    fs.writeFileSync("db.json", JSON.stringify(completedata));
    res.send("student data updated successfully")
})

// 4. Delete
app.delete("/deletedata/:id", (req, res) => {
    const { id } = req.params;

    const completedata = JSON.parse(fs.readFileSync("db.json", "utf-8"));

    const stdata = completedata.student;
    // console.log(stdata);

    const newdata = stdata.filter((el) => el.id != id);

    console.log(newdata);

    completedata.student = newdata;


    fs.writeFileSync("db.json", JSON.stringify(completedata));
    res.send("student data delete successfully")
})


app.listen(8080, () => {
    console.log("server started");
});