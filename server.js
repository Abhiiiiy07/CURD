// const express = require("express");
// const fs = require("fs");
// const path = require("path");

// const app = express();
// const PORT = 3000;

// const DATA_FILE = path.join(__dirname, "students.json");

// app.use(express.json());

// /* Utility functions */
// function readStudents() {
//   const data = fs.readFileSync(DATA_FILE, "utf-8");
//   return JSON.parse(data);
// }

// function writeStudents(data) {
//   fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
// }

// /* CREATE – Add a new student */
// app.post("/students", (req, res) => {
//   const students = readStudents();
//   const { name, age, course } = req.body;

//   if (!name || !age || !course) {
//     return res.status(400).json({ message: "All fields are required" });
//   }

//   const newStudent = {
//     id: Date.now(),
//     name,
//     age,
//     course,
//   };

//   students.push(newStudent);
//   writeStudents(students);

//   res.status(201).json(newStudent);
// });

// /* READ – Get all students */
// app.get("/students", (req, res) => {
//   const students = readStudents();
//   res.json(students);
// });

// /* READ – Get student by ID */
// app.get("/students/:id", (req, res) => {
//   const students = readStudents();
//   const student = students.find(s => s.id == req.params.id);

//   if (!student) {
//     return res.status(404).json({ message: "Student not found" });
//   }

//   res.json(student);
// });

// /* UPDATE – Update student */
// app.put("/students/:id", (req, res) => {
//   const students = readStudents();
//   const index = students.findIndex(s => s.id == req.params.id);

//   if (index === -1) {
//     return res.status(404).json({ message: "Student not found" });
//   }

//   students[index] = {
//     ...students[index],
//     ...req.body,
//   };

//   writeStudents(students);
//   res.json(students[index]);
// });

// /* DELETE – Remove student */
// app.delete("/students/:id", (req, res) => {
//   let students = readStudents();
//   const filtered = students.filter(s => s.id != req.params.id);

//   if (students.length === filtered.length) {
//     return res.status(404).json({ message: "Student not found" });
//   }

//   writeStudents(filtered);
//   res.json({ message: "Student deleted successfully" });
// });

// /* Server */
// app.listen(PORT, () => {
//   console.log(`🚀 Server running on http://localhost:${PORT}`);
// });
 


import express from "express";
 const app=express();
 let users=[];
 app.use(express.json());
 app.post("/users",(req,res)=>{
    res.json(users);
 });
 app.post("/users",(res,req)=>{
    const newuser={id: }
 })