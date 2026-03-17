import { Activity, Zap, BarChart3, Clock } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

interface DetailedAnalysisProps {
  isSeizure: boolean;
}

export default function DetailedAnalysis({ isSeizure }: DetailedAnalysisProps) {
  // TODO: remove mock functionality - replace with actual analysis data
  const metrics = [
    {
      icon: Activity,
      label: 'Frequency Analysis',
      value: isSeizure ? 'Abnormal spike detected' : 'Normal patterns',
      score: isSeizure ? 78 : 92,
      color: isSeizure ? 'text-destructive' : 'text-chart-3',
    },
    {
      icon: Zap,
      label: 'Amplitude Variance',
      value: isSeizure ? 'High variability' : 'Within normal range',
      score: isSeizure ? 65 : 88,
      color: isSeizure ? 'text-destructive' : 'text-chart-3',
    },
    {
      icon: BarChart3,
      label: 'Pattern Recognition',
      value: isSeizure ? 'Seizure markers found' : 'No markers detected',
      score: isSeizure ? 82 : 95,
      color: isSeizure ? 'text-destructive' : 'text-chart-3',
    },
    {
      icon: Clock,
      label: 'Temporal Analysis',
      value: isSeizure ? 'Irregular intervals' : 'Consistent rhythm',
      score: isSeizure ? 71 : 90,
      color: isSeizure ? 'text-destructive' : 'text-chart-3',
    },
  ];

  return (
    <Card className="p-6 backdrop-blur-sm bg-card/60 border-card-border">
      <h3 className="font-heading font-semibold text-lg mb-6" data-testid="text-detailed-analysis-title">
        Detailed Analysis Metrics
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {metrics.map((metric, index) => (
          <div key={index} className="space-y-3" data-testid={`metric-${index}`}>
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-lg bg-background/80 flex items-center justify-center ${metric.color}`}>
                <metric.icon className="w-5 h-5" strokeWidth={1.5} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm">{metric.label}</p>
                <p className="text-xs text-muted-foreground truncate">{metric.value}</p>
              </div>
            </div>
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Confidence</span>
                <span className="font-medium">{metric.score}%</span>
              </div>
              <Progress value={metric.score} className="h-2" />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-6 border-t border-border/50">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold text-primary">{isSeizure ? '3.2' : '0.8'}</p>
            <p className="text-xs text-muted-foreground mt-1">Spike Rate (Hz)</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-accent">{isSeizure ? '145' : '78'}</p>
            <p className="text-xs text-muted-foreground mt-1">Peak Amplitude (µV)</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-chart-3">{isSeizure ? '12.8' : '8.5'}</p>
            <p className="text-xs text-muted-foreground mt-1">Alpha Power</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-primary">{isSeizure ? '2.4' : '1.1'}</p>
            <p className="text-xs text-muted-foreground mt-1">Beta/Alpha Ratio</p>
          </div>
        </div>
      </div>
    </Card>
  );
}
