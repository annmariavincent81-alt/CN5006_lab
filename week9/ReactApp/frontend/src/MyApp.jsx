import { Routes, Route, Link } from 'react-router-dom';
import EmpList from './EmpList';
import AddEmp from './AddEmp';
import EmpUpdate from './EmpUpdate';
import EmpCount from './EmpCount';

function MyApp() {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Employee Management System</h1>
      <nav>
        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', gap: '15px' }}>
          <li><Link to="/">Employee List</Link></li>
          <li><Link to="/add">Add Employee</Link></li>
          <li><Link to="/update">Update Employee</Link></li>
          <li><Link to="/count">Employee Count</Link></li>
        </ul>
      </nav>
      <hr />
      <Routes>
        <Route path="/" element={<EmpList />} />
        <Route path="/add" element={<AddEmp />} />
        <Route path="/update" element={<EmpUpdate />} />
        <Route path="/count" element={<EmpCount />} />
      </Routes>
    </div>
  );
}

export default MyApp;