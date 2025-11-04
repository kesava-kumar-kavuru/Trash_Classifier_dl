import { useState } from 'react';
import { toast } from '@/hooks/use-toast';
import Header from '@/components/Header';
import UploadZone from '@/components/UploadZone';
import ClassificationResult from '@/components/ClassificationResult';
// Remove mockClassification import

type ClassificationResultType = {
  category: string;
  confidence: number;
  advice: string;
  image_url: string;
  disposalInstructions: string;
  isRecyclable: boolean;
  tips: string[];
};
import heroBackground from '@/assets/hero-background.jpg';

const Index = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ClassificationResultType | null>(null);
  const [uploadedImageUrl, setUploadedImageUrl] = useState<string | null>(null);

  const handleImageUpload = async (file: File) => {
    try {
      setIsLoading(true);
      setResult(null);

      // Create image URL for display
      const imageUrl = URL.createObjectURL(file);
      setUploadedImageUrl(imageUrl);

      // Send image to backend API
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/classify', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Classification failed');
      }

      const classificationResult: ClassificationResultType = await response.json();
      setResult(classificationResult);

      toast({
        title: "Classification complete!",
        description: `Identified as ${classificationResult.category} with ${Math.round(classificationResult.confidence * 100)}% confidence.`,
      });
    } catch (error) {
      console.error('Classification error:', error);
      toast({
        title: "Classification failed",
        description: "Please try again with a different image.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleClassifyAnother = () => {
    setResult(null);
    setUploadedImageUrl(null);
    if (uploadedImageUrl) {
      URL.revokeObjectURL(uploadedImageUrl);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Hero Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{ backgroundImage: `url(${heroBackground})` }}
      />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Header />
          
          {!result ? (
            <div className="space-y-6">
              <UploadZone 
                onImageUpload={handleImageUpload} 
                isLoading={isLoading}
              />
              
              {/* Educational content */}
              {!isLoading && (
                <div className="text-center space-y-4 animate-fade-in-up">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                    {[
                      { icon: "♻️", label: "Recyclable", color: "text-success" },
                      { icon: "🗑️", label: "General", color: "text-muted-foreground" },
                      { icon: "⚠️", label: "Hazardous", color: "text-warning" },
                      { icon: "🌱", label: "Compost", color: "text-accent" },
                    ].map((item) => (
                      <div key={item.label} className="text-center p-4 rounded-lg bg-card shadow-soft">
                        <div className={`text-2xl mb-2 ${item.color}`}>{item.icon}</div>
                        <div className="text-sm font-medium text-foreground">{item.label}</div>
                      </div>
                    ))}
                  </div>
                  
                  <p className="text-sm text-muted-foreground max-w-md mx-auto">
                    Our AI can identify different types of waste and provide specific disposal instructions 
                    to help you make environmentally responsible choices.
                  </p>
                </div>
              )}
            </div>
          ) : (
            uploadedImageUrl && (
              <ClassificationResult
                result={result}
                imageUrl={uploadedImageUrl}
                onClassifyAnother={handleClassifyAnother}
              />
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default Index;