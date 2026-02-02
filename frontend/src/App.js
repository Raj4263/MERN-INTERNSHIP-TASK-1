import React, { useEffect, useState } from 'react';
import axios from 'axios';
import JobCard from './JobCard';
import './App.css';

function App() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    // 1. Fetch data from your working API
    axios.get('http://localhost:5000/api/Job-data')
      .then(res => {
        setJobs(res.data);
      })
      .catch(err => console.error("Error fetching data:", err));
  }, []);

  return (
    <div className="app-container">
      <h1 style={{ textAlign: 'center', margin: '20px 0', color:'#141A45' }}>Job Board</h1>
      <div className="grid">
        {/* 2. Map through the data to create a card for every job in MongoDB */}
        {jobs.map(job => (
          <JobCard key={job._id} data={job} />
        ))}
      </div>
    </div>
  );
}

export default App;