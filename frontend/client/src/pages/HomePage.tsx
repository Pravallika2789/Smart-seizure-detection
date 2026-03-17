import { useState, useRef } from 'react';
import BrainwaveBackground from '@/components/BrainwaveBackground';
import HeroSection from '@/components/HeroSection';
import UploadSection from '@/components/UploadSection';
import ResultSection from '@/components/ResultSection';
import InfoSection from '@/components/InfoSection';
import Footer from '@/components/Footer';

export default function HomePage() {
  const [result, setResult] = useState<{
    prediction: 'seizure' | 'non-seizure';
    probability: number;
  } | null>(null);
  const [fileName, setFileName] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const uploadSectionRef = useRef<HTMLDivElement>(null);

  const handleGetStarted = () => {
    uploadSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAnalyze = async (file: File) => {
    console.log('Analyzing file:', file.name);
    setFileName(file.name);
    setIsAnalyzing(true);
    setResult(null);

    // TODO: remove mock functionality - replace with actual API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Mock result generation
    const mockPrediction = Math.random() > 0.5 ? 'seizure' : 'non-seizure';
    const mockProbability = 0.85 + Math.random() * 0.14;

    setResult({
      prediction: mockPrediction as 'seizure' | 'non-seizure',
      probability: mockProbability,
    });
    setIsAnalyzing(false);
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <BrainwaveBackground />
      
      <div className="relative z-10">
        <HeroSection onGetStarted={handleGetStarted} />
        
        <div ref={uploadSectionRef}>
          <UploadSection onAnalyze={handleAnalyze} isAnalyzing={isAnalyzing} />
        </div>
        
        <ResultSection result={result} fileName={fileName} />
        
        <InfoSection />
        
        <Footer />
      </div>
    </div>
  );
}
