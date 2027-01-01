const mongoose = require('mongoose');

const PersonSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  gender: String,
  salary: Number
});

const Person = mongoose.model('modelname', PersonSchema, 'personCollection');

async function insertOne(name, age, gender, salary) {
  const doc = new Person({ name, age, gender, salary });
  return await doc.save();
}

async function insertMany(personsArray) {
  return await Person.insertMany(personsArray);
}

async function findAll() {
  return await Person.find({}).sort({ salary: 1 }).limit(100);
}

async function findFemalesOver30() {
  return await Person.find({ gender: 'Female', age: { $gte: 30 } }).sort({ salary: 1 });
}

async function countDocuments() {
  return await Person.countDocuments();
}

async function deleteManyPersons(minAge = 45) {
  return await Person.deleteMany({ age: { $gte: minAge } });
}

async function updateManyPersons(genderTarget = 'Female', newSalary = 5555) {
  return await Person.updateMany({ gender: genderTarget }, { salary: newSalary });
}

module.exports = {
  insertOne,
  insertMany,
  findAll,
  findFemalesOver30,
  countDocuments,
  deleteManyPersons,
  updateManyPersons
};