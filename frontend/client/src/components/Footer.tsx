import { Brain, Github, Mail, AlertCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-border/50 backdrop-blur-sm bg-background/80">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Brain className="w-8 h-8 text-primary" strokeWidth={1.5} data-testid="icon-footer-logo" />
              <span className="font-heading text-xl font-bold">Smart Seizure Detection</span>
            </div>
            <p className="text-sm text-muted-foreground mb-4 max-w-md">
              AI-powered EEG analysis for medical-grade seizure detection. 
              Supporting research and advancing neurological healthcare through technology.
            </p>
            <div className="flex gap-4">
              <a 
                href="#" 
                className="w-9 h-9 rounded-md bg-card border border-card-border flex items-center justify-center hover-elevate transition-all"
                data-testid="link-github"
              >
                <Github className="w-4 h-4" />
              </a>
              <a 
                href="#" 
                className="w-9 h-9 rounded-md bg-card border border-card-border flex items-center justify-center hover-elevate transition-all"
                data-testid="link-email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-heading font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#upload" className="hover:text-foreground transition-colors" data-testid="link-upload">Upload</a></li>
              <li><a href="#features" className="hover:text-foreground transition-colors" data-testid="link-features">Features</a></li>
              <li><a href="#how-it-works" className="hover:text-foreground transition-colors" data-testid="link-how-it-works">How It Works</a></li>
              <li><a href="#about" className="hover:text-foreground transition-colors" data-testid="link-about">About</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-colors" data-testid="link-documentation">Documentation</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors" data-testid="link-api">API Reference</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors" data-testid="link-research">Research</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors" data-testid="link-support">Support</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/50 pt-8">
          <div className="flex items-start gap-3 p-4 bg-destructive/10 border border-destructive/30 rounded-lg mb-6">
            <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" strokeWidth={1.5} />
            <div className="text-sm">
              <p className="font-semibold text-destructive mb-1">Medical Disclaimer</p>
              <p className="text-muted-foreground">
                This tool is for research and educational purposes only. It should not replace 
                professional medical advice, diagnosis, or treatment. Always consult with qualified 
                healthcare professionals for medical concerns.
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>© 2024 Smart Seizure Detection. Built for educational and research purposes.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-foreground transition-colors" data-testid="link-privacy">Privacy Policy</a>
              <a href="#" className="hover:text-foreground transition-colors" data-testid="link-terms">Terms of Use</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
