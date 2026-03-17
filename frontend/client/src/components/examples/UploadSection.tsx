import { useState } from 'react';
import UploadSection from '../UploadSection';

export default function UploadSectionExample() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = (file: File) => {
    console.log('Analyzing file:', file.name);
    setIsAnalyzing(true);
    setTimeout(() => setIsAnalyzing(false), 2000);
  };

  return <UploadSection onAnalyze={handleAnalyze} isAnalyzing={isAnalyzing} />;
}
