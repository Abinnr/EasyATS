import React from 'react';
import './ResumePreview.css';

const ResumePreview = ({ formData }) => {
  return (
    <div className="resume-preview">
      <h1>{formData.name}</h1>
      <p><strong>Email:</strong> {formData.email} &nbsp;|&nbsp; <strong>Phone:</strong> {formData.phone}</p>
      <h2>Summary</h2>
      <p>{formData.summary}</p>
      <h2>Experience</h2>
      <p>{formData.experience}</p>
      <h2>Education</h2>
      <p>{formData.education}</p>
      <h2>Skills</h2>
      <p>{formData.skills}</p>
    </div>
  );
};

export default ResumePreview;
