import React from 'react';
import improveTextWithAI from '../aiHelper'; 
import './ResumeForm.css';


const ResumeForm = ({ formData, setFormData }) => {
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <form className="resume-form">
      <h2 className="form-title">Resume Builder</h2>
      <input className="form-input" name="name" placeholder="Full Name" onChange={handleChange} />
      <input className="form-input" name="email" placeholder="Email" onChange={handleChange} />
      <input className="form-input" name="phone" placeholder="Phone" onChange={handleChange} />
      <textarea className="form-textarea" name="summary" placeholder="Professional Summary" onChange={handleChange} />
      <textarea className="form-textarea" name="experience" placeholder="Work Experience" onChange={handleChange} />
      <textarea className="form-textarea" name="education" placeholder="Education" onChange={handleChange} />
      <textarea className="form-textarea" name="skills" placeholder="Skills" onChange={handleChange} />
      <button className="ai-button" type="button" onClick={async () => {
        const improved = await improveTextWithAI(`Improve this resume summary: ${formData.summary}`);
        setFormData({ ...formData, summary: improved });
      }}>
        ✨ AI Improve Summary
      </button>
    </form>
  );
};

export default ResumeForm;
