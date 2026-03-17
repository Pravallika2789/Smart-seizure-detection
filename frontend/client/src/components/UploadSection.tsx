import { useState, useRef } from 'react';
import { Upload, File, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const SUPPORTED_FORMATS = [
  '.npy', '.edf', '.csv', '.txt', '.mat', '.fif', '.set', '.bdf', '.gdf', '.cnt'
];

interface UploadSectionProps {
  onAnalyze: (file: File) => void;
  isAnalyzing: boolean;
}

export default function UploadSection({ onAnalyze, isAnalyzing }: UploadSectionProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      setSelectedFile(files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      setSelectedFile(files[0]);
    }
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <section className="py-20 px-6 relative z-10" id="upload">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4" data-testid="text-upload-title">
            Upload EEG Data
          </h2>
          <p className="text-lg text-muted-foreground">
            Select or drag & drop your EEG file for instant analysis
          </p>
        </div>

        <div className="backdrop-blur-md bg-card/40 border border-card-border rounded-lg p-8 mb-6">
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`
              border-2 border-dashed rounded-lg p-12 text-center cursor-pointer
              transition-all duration-300 hover-elevate
              ${isDragging ? 'border-primary bg-primary/5' : 'border-border'}
            `}
            data-testid="zone-upload"
          >
            <input
              ref={fileInputRef}
              type="file"
              onChange={handleFileSelect}
              className="hidden"
              accept={SUPPORTED_FORMATS.join(',')}
              data-testid="input-file"
            />

            <Upload className={`w-16 h-16 mx-auto mb-4 ${isDragging ? 'text-primary' : 'text-muted-foreground'}`} />
            
            {selectedFile ? (
              <div className="space-y-4">
                <div className="flex items-center justify-center gap-3 bg-background/60 rounded-lg p-4 max-w-md mx-auto">
                  <File className="w-8 h-8 text-primary flex-shrink-0" />
                  <div className="flex-1 text-left min-w-0">
                    <p className="font-medium truncate" data-testid="text-filename">{selectedFile.name}</p>
                    <p className="text-sm text-muted-foreground" data-testid="text-filesize">
                      {formatFileSize(selectedFile.size)}
                    </p>
                  </div>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemoveFile();
                    }}
                    data-testid="button-remove-file"
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <h3 className="text-xl font-heading font-semibold mb-2">
                  Drop your EEG file here
                </h3>
                <p className="text-muted-foreground mb-6">
                  or click to browse files
                </p>
              </>
            )}
          </div>

          <div className="mt-6">
            <p className="text-sm text-muted-foreground mb-3 text-center">Supported formats:</p>
            <div className="flex flex-wrap gap-2 justify-center">
              {SUPPORTED_FORMATS.map((format) => (
                <Badge key={format} variant="outline" className="text-xs" data-testid={`badge-format-${format}`}>
                  {format}
                </Badge>
              ))}
            </div>
          </div>

          <div className="mt-8 text-center">
            <Button
              size="lg"
              disabled={!selectedFile || isAnalyzing}
              onClick={() => selectedFile && onAnalyze(selectedFile)}
              className="text-lg px-12 min-h-12"
              data-testid="button-analyze"
            >
              {isAnalyzing ? (
                <>
                  <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin mr-2" />
                  Analyzing...
                </>
              ) : (
                'Predict Seizure'
              )}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
