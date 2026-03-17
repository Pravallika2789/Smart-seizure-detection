import ResultSection from '../ResultSection';
import { Toaster } from '@/components/ui/toaster';

export default function ResultSectionExample() {
  const mockResult = {
    prediction: 'seizure' as const,
    probability: 0.876,
  };

  return (
    <>
      <ResultSection result={mockResult} fileName="patient_eeg_recording.edf" />
      <Toaster />
    </>
  );
}
