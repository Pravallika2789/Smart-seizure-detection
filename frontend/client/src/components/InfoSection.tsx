import { FileType, Zap, Shield, Brain, Activity, CheckCircle } from 'lucide-react';
import { Card } from '@/components/ui/card';

export default function InfoSection() {
  const features = [
    {
      icon: FileType,
      title: 'Multi-Format Support',
      description: 'Upload EEG data in 10 different formats including .npy, .edf, .csv, .mat, and more.',
      color: 'text-primary',
    },
    {
      icon: Zap,
      title: 'Instant Analysis',
      description: 'Get results in under 2 seconds with our optimized machine learning pipeline.',
      color: 'text-accent',
    },
    {
      icon: Shield,
      title: 'Medical-Grade Accuracy',
      description: 'Built on validated datasets with high confidence scores for reliable predictions.',
      color: 'text-chart-3',
    },
  ];

  const process = [
    {
      step: '1',
      icon: FileType,
      title: 'Upload Your Data',
      description: 'Select your EEG file in any supported format via drag-and-drop or file browser.',
    },
    {
      step: '2',
      icon: Brain,
      title: 'AI Processing',
      description: 'Our advanced neural network analyzes brainwave patterns for seizure indicators.',
    },
    {
      step: '3',
      icon: Activity,
      title: 'Instant Results',
      description: 'Receive detailed predictions with confidence scores and medical recommendations.',
    },
  ];

  return (
    <section className="py-20 px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4" data-testid="text-features-title">
            Advanced Features
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Cutting-edge technology designed for accurate, fast, and reliable seizure detection
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className="p-8 backdrop-blur-sm bg-card/60 border-card-border hover-elevate transition-all duration-300"
              data-testid={`card-feature-detail-${index}`}
            >
              <div className={`w-14 h-14 rounded-lg bg-background/80 flex items-center justify-center mb-6 ${feature.color}`}>
                <feature.icon className="w-7 h-7" strokeWidth={1.5} />
              </div>
              <h3 className="font-heading text-xl font-semibold mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>

        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4" data-testid="text-process-title">
            How It Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Three simple steps to get accurate seizure detection results
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {process.map((item, index) => (
            <div key={index} className="relative" data-testid={`step-${index}`}>
              {index < process.length - 1 && (
                <div className="hidden md:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-primary/50 to-transparent -translate-x-1/2" />
              )}
              
              <div className="text-center relative z-10">
                <div className="relative inline-block mb-6">
                  <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full" />
                  <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto">
                    <item.icon className="w-10 h-10 text-white" strokeWidth={1.5} />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-background border-2 border-primary flex items-center justify-center">
                    <span className="text-sm font-bold text-primary">{item.step}</span>
                  </div>
                </div>
                
                <h3 className="font-heading text-xl font-semibold mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 backdrop-blur-md bg-primary/5 border border-primary/20 rounded-lg p-8 max-w-4xl mx-auto">
          <div className="flex items-start gap-4">
            <CheckCircle className="w-8 h-8 text-primary flex-shrink-0 mt-1" strokeWidth={1.5} />
            <div>
              <h3 className="font-heading text-2xl font-semibold mb-3">
                Trusted by Medical Professionals
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Our AI-powered seizure detection system is built on rigorous research and validated 
                datasets. While this tool provides valuable insights, it should always be used in 
                conjunction with professional medical evaluation and diagnosis.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Trained on extensive EEG datasets
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Continuous model improvement and validation
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Designed for research and educational purposes
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
