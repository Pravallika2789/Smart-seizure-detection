import { Download, Share2, FileText, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

interface ActionButtonsProps {
  isSeizure: boolean;
  fileName: string;
}

export default function ActionButtons({ isSeizure, fileName }: ActionButtonsProps) {
  const { toast } = useToast();

  const handleDownloadReport = () => {
    // TODO: remove mock functionality - implement actual PDF report generation
    console.log('Downloading report for:', fileName);
    toast({
      title: 'Report Downloaded',
      description: 'Your analysis report has been saved as PDF.',
    });
  };

  const handleShareResults = () => {
    // TODO: remove mock functionality - implement actual sharing functionality
    console.log('Sharing results');
    toast({
      title: 'Share Link Copied',
      description: 'Results link copied to clipboard.',
    });
  };

  const handleViewFullReport = () => {
    // TODO: remove mock functionality - implement full report view
    console.log('Viewing full report');
    toast({
      title: 'Full Report',
      description: 'Opening detailed analysis report...',
    });
  };

  const handleEmergencyContact = () => {
    // TODO: remove mock functionality - implement emergency contact feature
    console.log('Emergency contact');
    toast({
      title: 'Emergency Resources',
      description: 'Opening emergency contact information...',
      variant: 'destructive',
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3 justify-center">
        <Button
          variant="outline"
          onClick={handleDownloadReport}
          className="gap-2"
          data-testid="button-download-report"
        >
          <Download className="w-4 h-4" />
          Download Report
        </Button>
        <Button
          variant="outline"
          onClick={handleShareResults}
          className="gap-2"
          data-testid="button-share"
        >
          <Share2 className="w-4 h-4" />
          Share Results
        </Button>
        <Button
          variant="outline"
          onClick={handleViewFullReport}
          className="gap-2"
          data-testid="button-full-report"
        >
          <FileText className="w-4 h-4" />
          Full Report
        </Button>
      </div>

      {isSeizure && (
        <div className="flex justify-center">
          <Button
            variant="destructive"
            onClick={handleEmergencyContact}
            className="gap-2"
            data-testid="button-emergency"
          >
            <Phone className="w-4 h-4" />
            Emergency Resources
          </Button>
        </div>
      )}
    </div>
  );
}
