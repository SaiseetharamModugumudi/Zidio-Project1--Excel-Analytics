import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { FaHome, FaUpload, FaChartBar, FaSignInAlt } from 'react-icons/fa';
import './App.css';

const Home = () => {
  const navigate = useNavigate();
  return (
    <div className="page-container">
      <h1 className="text-3xl font-bold mb-4">Welcome to the Excel Analytics Platform</h1>
      <p className="mb-6 text-gray-600">This is the home page. Navigate to the upload page to analyze your Excel files.</p>
      <button onClick={() => navigate('/upload')} className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 up1">Go to Upload</button>
    </div>
  );
};

const Upload = () => {
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = () => {
    if (file) {
      alert(`File '${file.name}' uploaded successfully.`);
    } else {
      alert('Please select a file first.');
    }
  };

  return (
    <div className="upload-page">
      <h2 className="upload-heading">Upload Excel File</h2>
      <label htmlFor="file-upload" className="choose-btn">
        Choose File
        <input id="file-upload" type="file" accept=".xls,.xlsx" onChange={handleFileChange} className="file-input" />
      </label>
      <br />
      <button onClick={handleUpload} className="upload-btn">Upload</button>
    </div>
  );
};

const Dashboard = () => {
  const data = [
    { file: 'report1.xlsx', date: '2024-06-01' },
    { file: 'sales_data.xlsx', date: '2024-06-10' },
  ];

  return (
    <div className="page-container">
      <h2 className="text-xl font-semibold mb-4">Upload History</h2>
      <ul className="inline-block text-left">
        {data.map((item, idx) => (
          <li key={idx} className="mb-2 border p-2 rounded shadow">
            📁 {item.file} - <span className="text-gray-500">{item.date}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (email && password) {
      alert('Login successful!');
      navigate('/');
    } else {
      alert('Please fill in both fields.');
    }
  };

  return (
    <div className="page-container">
      <input type="email" className="login-input" placeholder='Email'/>
      <input type="password" className="login-input" placeholder='Password'/>
      <button className="login-btn">Login</button>
    </div>
  );
};

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    alert('Logged out successfully.');
    navigate('/');
  };

  return (
    <nav className="flex justify-between items-center px-6 py-4 shadow-md bg-white">
      <h2 className="text-xl font-semibold text-gray-700">Excel Analytics</h2>
      <div className="ml-auto flex gap-4 items-center">
        <Link to="/" className="text-gray-700 hover:text-blue-500 flex items-center gap-1">
          <FaHome /> Home
        </Link>
        <Link to="/upload" className="text-gray-700 hover:text-blue-500 flex items-center gap-1">
          <FaUpload /> Upload
        </Link>
        <Link to="/dashboard" className="text-gray-700 hover:text-blue-500 flex items-center gap-1">
          <FaChartBar /> Dashboard
        </Link>
        <Link to="/login" className="text-gray-700 hover:text-blue-500 flex items-center gap-1">
          <FaSignInAlt /> Login
        </Link>
        <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600">Logout</button>
      </div>
    </nav>
  );
};

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;
