import { CheckCircle2, AlertTriangle, TrendingUp, Activity } from 'lucide-react';
import { Card } from '@/components/ui/card';
import WaveformVisualization from './WaveformVisualization';
import DetailedAnalysis from './DetailedAnalysis';
import ActionButtons from './ActionButtons';
import NextSteps from './NextSteps';

interface ResultSectionProps {
  result: {
    prediction: 'seizure' | 'non-seizure';
    probability: number;
  } | null;
  fileName?: string;
}

export default function ResultSection({ result, fileName = 'eeg_data.edf' }: ResultSectionProps) {
  if (!result) return null;

  const isSeizure = result.prediction === 'seizure';
  const confidence = (result.probability * 100).toFixed(1);

  return (
    <section className="py-12 px-6 relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-3" data-testid="text-results-title">
            Analysis Results
          </h2>
        </div>

        <Card 
          className={`
            p-8 border-2 transition-all duration-500 animate-in fade-in slide-in-from-bottom-4
            ${isSeizure 
              ? 'border-destructive/50 bg-destructive/5' 
              : 'border-chart-3/50 bg-chart-3/5'
            }
          `}
          data-testid="card-result"
        >
          <div className="flex flex-col items-center text-center">
            <div className="mb-6">
              {isSeizure ? (
                <div className="relative">
                  <div className="absolute inset-0 bg-destructive/20 blur-2xl rounded-full" />
                  <AlertTriangle className="w-20 h-20 text-destructive relative" strokeWidth={1.5} data-testid="icon-alert" />
                </div>
              ) : (
                <div className="relative">
                  <div className="absolute inset-0 bg-chart-3/20 blur-2xl rounded-full" />
                  <CheckCircle2 className="w-20 h-20 text-chart-3 relative" strokeWidth={1.5} data-testid="icon-success" />
                </div>
              )}
            </div>

            <h3 className={`
              font-heading text-3xl md:text-4xl font-bold mb-3
              ${isSeizure ? 'text-destructive' : 'text-chart-3'}
            `} data-testid="text-prediction">
              {isSeizure ? 'Seizure Detected' : 'No Seizure Detected'}
            </h3>

            <div className="mb-6">
              <div className="flex items-baseline gap-2 justify-center mb-2">
                <span className="text-5xl font-bold font-heading" data-testid="text-confidence">{confidence}%</span>
                <span className="text-muted-foreground">confidence</span>
              </div>
              <div className="w-full max-w-xs bg-background/60 rounded-full h-3 overflow-hidden">
                <div 
                  className={`h-full transition-all duration-1000 ${isSeizure ? 'bg-destructive' : 'bg-chart-3'}`}
                  style={{ width: `${confidence}%` }}
                />
              </div>
            </div>

            <div className="bg-background/60 rounded-lg p-6 max-w-2xl">
              <h4 className="font-heading font-semibold text-lg mb-3 flex items-center justify-center gap-2">
                <Activity className="w-5 h-5" />
                Medical Recommendation
              </h4>
              <p className="text-muted-foreground leading-relaxed" data-testid="text-recommendation">
                {isSeizure ? (
                  <>
                    <strong className="text-destructive">Alert:</strong> Seizure patterns detected in EEG data. 
                    Immediate consultation with a neurologist is recommended. This analysis should be used in 
                    conjunction with professional medical evaluation and not as a sole diagnostic tool.
                  </>
                ) : (
                  <>
                    <strong className="text-chart-3">Safe:</strong> No significant seizure patterns detected in 
                    the analyzed EEG data. However, continue regular monitoring as recommended by your healthcare 
                    provider. This tool provides analytical insights but does not replace professional medical advice.
                  </>
                )}
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-lg">
              <div className="bg-background/40 rounded-lg p-4">
                <TrendingUp className="w-6 h-6 text-primary mx-auto mb-2" />
                <p className="text-sm font-medium">Analysis Method</p>
                <p className="text-xs text-muted-foreground">Deep Learning Model</p>
              </div>
              <div className="bg-background/40 rounded-lg p-4">
                <Activity className="w-6 h-6 text-accent mx-auto mb-2" />
                <p className="text-sm font-medium">Processing Time</p>
                <p className="text-xs text-muted-foreground">{'< 2 seconds'}</p>
              </div>
            </div>
          </div>
        </Card>

        <div className="mt-8">
          <ActionButtons isSeizure={isSeizure} fileName={fileName} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
          <WaveformVisualization />
          <DetailedAnalysis isSeizure={isSeizure} />
        </div>

        <div className="mt-8">
          <NextSteps isSeizure={isSeizure} />
        </div>
      </div>
    </section>
  );
}
