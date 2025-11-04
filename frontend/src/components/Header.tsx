import { Recycle } from 'lucide-react';

const Header = () => {
  return (
    <header className="w-full">
      <div className="flex items-center justify-center gap-3 mb-6">
        <div className="p-2 rounded-full bg-success/10 animate-pulse-soft">
          <Recycle className="w-8 h-8 text-success" />
        </div>
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">
            Trash Classification System
          </h1>
          <p className="text-muted-foreground text-sm md:text-base">
            Upload a photo of your trash to classify and get disposal instructions
          </p>
        </div>
      </div>
    </header>
  );
};

export default Header;