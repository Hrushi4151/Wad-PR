const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();

// middleware
app.use(bodyParser.json());
app.use(cors());

// connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/employeesDB")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

// schema
const empSchema = new mongoose.Schema({
    name: String,
    department: String,
    designation: String,
    salary: Number,
    joiningDate: String
});

const Employee = mongoose.model("Employee", empSchema);


// ✅ 1. ADD employee
app.post("/add", async (req, res) => {
    let emp = new Employee(req.body);
    await emp.save();
    res.send("Employee Added");
});


// ✅ 2. VIEW all employees
app.get("/employees", async (req, res) => {
    let data = await Employee.find();
    res.json(data);
});


// ✅ 3. UPDATE employee
app.put("/update/:id", async (req, res) => {
    await Employee.findByIdAndUpdate(req.params.id, req.body);
    res.send("Employee Updated");
});


// ✅ 4. DELETE employee
app.delete("/delete/:id", async (req, res) => {
    await Employee.findByIdAndDelete(req.params.id);
    res.send("Employee Deleted");
});


// server start
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});