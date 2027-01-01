import { useState } from 'react';

function AddEmployee() {
  const [formData, setFormData] = useState({ name: '', age: '', gender: '', salary: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://127.0.0.1:5000/api/persons', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        alert('Employee inserted successfully');
        setFormData({ name: '', age: '', gender: '', salary: '' });
      } else {
        alert('Failed to insert employee');
      }
    } catch (error) {
      alert('Unable to connect to server');
      console.error(error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Employee</h2>
      <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
      <input name="age" type="number" placeholder="Age" value={formData.age} onChange={handleChange} required />
      <input name="gender" placeholder="Gender" value={formData.gender} onChange={handleChange} required />
      <input name="salary" type="number" placeholder="Salary" value={formData.salary} onChange={handleChange} required />
      <button type="submit">Add Employee</button>
    </form>
  );
}

export default AddEmployee;