import React from 'react';
import html2pdf from 'html2pdf.js';

const DownloadButton = () => {
  const handleDownload = () => {
    const resume = document.querySelector(".resume-preview");
    html2pdf().from(resume).save("My_Resume.pdf");
  };

  return (
    <button onClick={handleDownload}>⬇️ Download as PDF</button>
  );
};

export default DownloadButton;
