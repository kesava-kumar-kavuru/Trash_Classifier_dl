import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, Camera, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface UploadZoneProps {
  onImageUpload: (file: File) => void;
  isLoading?: boolean;
}

const UploadZone = ({ onImageUpload, isLoading = false }: UploadZoneProps) => {
  const [dragActive, setDragActive] = useState(false);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      onImageUpload(acceptedFiles[0]);
    }
  }, [onImageUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp']
    },
    multiple: false,
    disabled: isLoading
  });

  return (
    <Card className={cn(
      "relative overflow-hidden transition-all duration-300 shadow-soft hover:shadow-medium",
      "border-2 border-dashed",
      isDragActive || dragActive ? "border-primary bg-primary/5 scale-105" : "border-border",
      isLoading && "cursor-not-allowed opacity-75"
    )}>
      <div
        {...getRootProps()}
        className={cn(
          "p-12 text-center cursor-pointer transition-colors duration-200",
          isDragActive && "bg-primary/10"
        )}
        onDragEnter={() => setDragActive(true)}
        onDragLeave={() => setDragActive(false)}
      >
        <input {...getInputProps()} />
        
        <div className="mx-auto mb-6 w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center animate-float">
          {isLoading ? (
            <Loader2 className="w-10 h-10 text-primary animate-spin" />
          ) : (
            <Upload className="w-10 h-10 text-primary" />
          )}
        </div>

        {isLoading ? (
          <div className="space-y-2">
            <h3 className="text-xl font-semibold text-foreground">Analyzing your image...</h3>
            <p className="text-muted-foreground">Our AI is working hard to classify your trash!</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                {isDragActive ? "Drop your image here!" : "Upload a photo of your trash"}
              </h3>
              <p className="text-muted-foreground">
                Drag and drop an image, or click to browse your files
              </p>
            </div>

            <div className="flex gap-3 justify-center items-center">
              <Button 
                variant="outline" 
                size="sm"
                className="animate-bounce-gentle"
                disabled={isLoading}
              >
                <Camera className="w-4 h-4 mr-2" />
                Choose File
              </Button>
              <span className="text-sm text-muted-foreground">or</span>
              <span className="text-sm text-primary font-medium">drag & drop</span>
            </div>

            <p className="text-xs text-muted-foreground">
              Supported formats: JPG, PNG, WebP (max 10MB)
            </p>
          </div>
        )}
      </div>
    </Card>
  );
};

export default UploadZone;