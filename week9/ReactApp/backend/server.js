const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = 5000;

const MONGO_URI = 'mongodb+srv://annmariavincent81_db_user:aBa8rRoSMpbbhkxe@cluster0.ckrexdp.mongodb.net/Employee?retryWrites=true&w=majority';
app.use(cors());
app.use(express.json());

mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch((err) => console.error('MongoDB Error:', err));

const PersonSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  gender: String,
  salary: Number
});

const Person = mongoose.model('Person', PersonSchema, 'personCollection');

// 1. INSERT ONE
app.post('/api/persons', async (req, res) => {
  try {
    const person = new Person({
      name: req.body.name,
      age: Number(req.body.age),
      gender: req.body.gender,
      salary: Number(req.body.salary)
    });
    const savedPerson = await person.save();
    res.status(201).json(savedPerson);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 2. FIND ALL
app.get('/api/persons', async (req, res) => {
  try {
    const persons = await Person.find({})
      .sort({ salary: 1 })
      .select('name age salary gender');
    res.status(200).json(persons);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 3. COUNT DOCUMENTS (used by Week 9 Portfolio Component)

app.get('/api/persons/count', async (req, res) => {
  try {
    const count = await Person.countDocuments();
    res.status(200).json({ totalDocuments: count });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
// 4. UPDATE SALARY BY GENDER
app.put('/api/persons/update-salary', async (req, res) => {
  try {
    const result = await Person.updateMany(
      { gender: req.body.gender },
      { salary: Number(req.body.salary) }
    );
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});