import React, { useState } from 'react';
import ResumeForm from './Components/ResumeForm';
import ResumePreview from './Components/ResumePreview';
import DownloadButton from './Components/DownloadButton';

function App() {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '',
    summary: '', experience: '',
    education: '', skills: ''
  });

  return (
    <div className="App app-bg">
      <h1 className="main-title"> EasyATS – AI Resume Builder</h1>
      <div className="main-container">
        <ResumeForm formData={formData} setFormData={setFormData} />
        <ResumePreview formData={formData} />
      </div>
      <DownloadButton />
    </div>
  );
}

export default App;
