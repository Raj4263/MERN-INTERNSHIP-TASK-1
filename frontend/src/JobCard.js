import React from 'react';
import './JobCard.css'; // Ensure this file exists in the same folder!

function JobCard({ data }) {
  return (
    <div className="card">
      <div className="card-header">
        <img src={data.logo} alt="company-logo" className="logo" />
        <span className="save-icon">Save 🔖</span>
      </div>
      <p className="company-info">{data.company} • {data.postedTime}</p>
      <h3 className="job-title">{data.title}</h3>
      <div className="tags">
        <span>{data.type}</span>
        <span>{data.level}</span>
      </div>
      <hr />
      <div className="card-footer">
        <div>
          <p className="salary">{data.salary}</p>
          <p className="location">{data.location}</p>
        </div>
        <button className="apply-btn">Apply now</button>
      </div>
    </div>
  );
}

export default JobCard;