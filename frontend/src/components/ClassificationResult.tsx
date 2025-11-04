import { CheckCircle, AlertTriangle, Trash2, Recycle, Camera } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface ClassificationResult {
  category: string;
  confidence: number;
  disposalInstructions: string;
  isRecyclable: boolean;
  tips: string[];
}

interface ClassificationResultProps {
  result: ClassificationResult;
  imageUrl: string;
  onClassifyAnother: () => void;
}

const getResultIcon = (category: string, isRecyclable: boolean) => {
  if (isRecyclable) return <Recycle className="w-6 h-6" />;
  if (category.toLowerCase().includes('hazardous')) return <AlertTriangle className="w-6 h-6" />;
  return <Trash2 className="w-6 h-6" />;
};

const getResultColor = (category: string, isRecyclable: boolean) => {
  if (isRecyclable) return 'success';
  if (category.toLowerCase().includes('hazardous')) return 'warning';
  return 'secondary';
};

const ClassificationResult = ({ result, imageUrl, onClassifyAnother }: ClassificationResultProps) => {
  const resultColor = getResultColor(result.category, result.isRecyclable);
  const resultIcon = getResultIcon(result.category, result.isRecyclable);

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Image Display */}
      <Card className="overflow-hidden shadow-medium">
        <div className="aspect-video relative">
          <img 
            src={imageUrl} 
            alt="Uploaded trash" 
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 right-4">
            <Badge variant="secondary" className="bg-black/50 text-white border-0">
              Analyzed
            </Badge>
          </div>
        </div>
      </Card>

      {/* Classification Results */}
      <Card className="p-6 shadow-medium gradient-card">
        <div className="space-y-6">
          {/* Main Result */}
          <div className="flex items-center gap-4">
            <div className={cn(
              "p-3 rounded-full",
              resultColor === 'success' && "bg-success/10 text-success",
              resultColor === 'warning' && "bg-warning/10 text-warning",
              resultColor === 'secondary' && "bg-secondary text-secondary-foreground"
            )}>
              {resultIcon}
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-foreground capitalize">
                {result.category}
              </h2>
              <p className="text-muted-foreground">
                Confidence: {Math.round(result.confidence * 100)}%
              </p>
            </div>
            <Badge 
              variant={resultColor === 'success' ? 'default' : 'secondary'}
              className={cn(
                "text-sm py-1 px-3",
                resultColor === 'success' && "bg-success text-success-foreground",
                resultColor === 'warning' && "bg-warning text-warning-foreground"
              )}
            >
              {result.isRecyclable ? 'Recyclable' : 
               result.category.toLowerCase().includes('hazardous') ? 'Hazardous' : 'General Waste'}
            </Badge>
          </div>

          {/* Disposal Instructions */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-success" />
              Disposal Instructions
            </h3>
            <p className="text-foreground bg-muted/50 p-4 rounded-lg border-l-4 border-primary">
              {result.disposalInstructions}
            </p>
          </div>

          {/* Tips */}
          {result.tips.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-foreground">💡 Pro Tips</h3>
              <ul className="space-y-2">
                {result.tips.map((tip, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Card>

      {/* Actions */}
      <div className="flex gap-3 justify-center">
        <Button 
          onClick={onClassifyAnother}
          variant="gradient"
          className="hover:scale-105 transition-transform"
        >
          <Camera className="w-4 h-4 mr-2" />
          Classify Another Image
        </Button>
        
        <Button variant="outline" className="hover:scale-105 transition-transform">
          Share Result
        </Button>
      </div>
    </div>
  );
};

export default ClassificationResult;