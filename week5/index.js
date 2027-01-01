
const express = require('express');
const fs = require('fs');
const mongoose = require('mongoose');
const {
  insertOne,
  insertMany,
  findAll,
  findFemalesOver30,
  countDocuments,
  deleteManyPersons,
  updateManyPersons
} = require('./Week4Lab');

const app = express();
const PORT = 5000;
const MONGO_URI = 'mongodb+srv://annmariavincent81_db_user:my password@cluster0.ckrexdp.mongodb.net/Employee?retryWrites=true&w=majority';

mongoose.connect(MONGO_URI)
  .then(() => console.log('Connected to MongoDB Atlas'))
  .catch((err) => console.error('MongoDB Connection Error:', err));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//  TUTORIAL EXERCISES 
app.get('/', (req, res) => {
  res.send('Hello! My name is Ann. Welcome to my express application for week 5 lab.');
});

app.get('/about', (req, res) => {
  res.send('This is a basic Express application');
});

app.get('/users/:userId/books/:bookId', (req, res) => {
  res.send(req.params);
});

app.get('/GetStudents', (req, res) => {
  fs.readFile(__dirname + '/Students.json', 'utf8', (err, data) => {
    if (err) {
      return res.status(500).json({ status: false, message: 'Error reading Students.json' });
    }
    res.status(200).json({
      status: true,
      requestedAt: new Date().toISOString(),
      requestUrl: req.originalUrl,
      requestMethod: req.method,
      studentData: JSON.parse(data)
    });
  });
});

app.get('/GetStudent/:id', (req, res) => {
  fs.readFile(__dirname + '/Students.json', 'utf8', (err, data) => {
    if (err) {
      return res.status(500).json({ status: false, message: 'Error reading Students.json' });
    }
    const students = JSON.parse(data);
    const student = students['Student' + req.params.id];
    if (student) {
      res.status(200).json(student);
    } else {
      res.status(404).json({ status: false, message: 'Student Not Found' });
    }
  });
});

app.get('/studentinfo', (req, res) => {
  res.sendFile('StudentInfo.html', { root: __dirname });
});

app.post('/submit-data', (req, res) => {
  const name = `${req.body.firstName || ''} ${req.body.lastName || ''}`.trim();
  const age = req.body.myAge;
  const gender = 'Gender: ' + req.body.gender;
  const qual = 'Qualification: ' + (Array.isArray(req.body.Qual) ? req.body.Qual.join(', ') : req.body.Qual);

  res.send({
    status: true,
    message: 'Form Details',
    data: { name, age, gender, qualification: qual }
  });
});

// MONGODB REST API ENDPOINTS 
app.get('/Showform', (req, res) => {
  res.sendFile('PersonForm.html', { root: __dirname });
});

app.post('/insertOne', async (req, res) => {
  try {
    const { name, age, gender, salary } = req.body;
    const result = await insertOne(name, Number(age), gender, Number(salary));
    res.status(201).json({ status: true, message: 'Person inserted successfully', data: result });
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
});

app.get('/persons', async (req, res) => {
  try {
    const result = await findAll();
    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
});

//  PORTFOLIO MANDATORY ENDPOINTS 
app.post('/insertMany', async (req, res) => {
  try {
    const sampleData = [
      { name: 'SimonNHQ', age: 42, gender: 'Male', salary: 3456 },
      { name: 'NeeshaNN', age: 53, gender: 'Female', salary: 1000 },
      { name: 'MaryNHQ', age: 27, gender: 'Female', salary: 5402 },
      { name: 'MikeNJQ', age: 40, gender: 'Male', salary: 4519 }
    ];
    const result = await insertMany(Array.isArray(req.body) && req.body.length ? req.body : sampleData);
    res.status(201).json({ status: true, message: 'Multiple records inserted', data: result });
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
});

app.get('/findFemalesOver30', async (req, res) => {
  try {
    const result = await findFemalesOver30();
    res.status(200).json({ status: true, count: result.length, data: result });
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
});

app.get('/countDocuments', async (req, res) => {
  try {
    const count = await countDocuments();
    res.status(200).json({ status: true, totalDocuments: count });
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
});

app.post('/updateManyPersons', async (req, res) => {
  try {
    const result = await updateManyPersons('Female', 5555);
    res.status(200).json({ status: true, message: 'Update successful', result });
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
});

app.post('/deleteManyPersons', async (req, res) => {
  try {
    const result = await deleteManyPersons(45);
    res.status(200).json({ status: true, message: 'Deletion successful', result });
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});