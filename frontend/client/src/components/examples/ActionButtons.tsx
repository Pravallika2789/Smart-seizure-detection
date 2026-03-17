import ActionButtons from '../ActionButtons';
import { Toaster } from '@/components/ui/toaster';

export default function ActionButtonsExample() {
  return (
    <>
      <ActionButtons isSeizure={true} fileName="sample_eeg.edf" />
      <Toaster />
    </>
  );
}
