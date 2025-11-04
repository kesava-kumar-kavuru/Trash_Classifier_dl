// Mock classification data and logic
export interface ClassificationResult {
  category: string;
  confidence: number;
  disposalInstructions: string;
  isRecyclable: boolean;
  tips: string[];
}

const classificationData: Record<string, ClassificationResult> = {
  paper: {
    category: "paper",
    confidence: 0.92,
    disposalInstructions: "Put in recycling bin. Make sure the paper is clean and dry.",
    isRecyclable: true,
    tips: [
      "Remove any plastic covers or metal clips before recycling",
      "Wet or food-soiled paper should go in compost instead",
      "Shredded paper may need special handling - check local guidelines"
    ]
  },
  plastic: {
    category: "plastic",
    confidence: 0.88,
    disposalInstructions: "Check the recycling number on the bottom. Most plastic bottles and containers can be recycled.",
    isRecyclable: true,
    tips: [
      "Rinse containers before recycling",
      "Remove caps and lids if they're a different plastic type",
      "Look for the recycling symbol with numbers 1-7"
    ]
  },
  glass: {
    category: "glass",
    confidence: 0.95,
    disposalInstructions: "Put in glass recycling bin. Remove caps and lids first.",
    isRecyclable: true,
    tips: [
      "Separate by color if your area requires it",
      "Don't include broken glass in regular recycling",
      "Clean jars and bottles thoroughly"
    ]
  },
  metal: {
    category: "metal",
    confidence: 0.91,
    disposalInstructions: "Aluminum and steel cans go in recycling. Clean them first.",
    isRecyclable: true,
    tips: [
      "Aluminum is infinitely recyclable",
      "Steel cans are magnetic - use this to identify them",
      "Crushed cans are fine for recycling"
    ]
  },
  organic: {
    category: "organic waste",
    confidence: 0.89,
    disposalInstructions: "Put in compost bin or organic waste collection.",
    isRecyclable: false,
    tips: [
      "Perfect for home composting",
      "Avoid adding meat or dairy to home compost",
      "Creates nutrient-rich soil when composted properly"
    ]
  },
  electronics: {
    category: "electronics",
    confidence: 0.87,
    disposalInstructions: "Take to an e-waste recycling center. Do not put in regular trash.",
    isRecyclable: true,
    tips: [
      "Many retailers offer e-waste takeback programs",
      "Remove batteries before disposal",
      "Wipe personal data from devices"
    ]
  },
  battery: {
    category: "battery",
    confidence: 0.94,
    disposalInstructions: "Take to designated battery collection point. Never put in regular trash.",
    isRecyclable: true,
    tips: [
      "Many stores have battery collection boxes",
      "Tape terminals of lithium batteries to prevent fires",
      "Car batteries have special disposal requirements"
    ]
  },
  hazardous: {
    category: "hazardous waste",
    confidence: 0.85,
    disposalInstructions: "Take to hazardous waste facility. Do not put in regular trash or recycling.",
    isRecyclable: false,
    tips: [
      "Never pour chemicals down drains",
      "Keep in original containers when possible",
      "Check local hazardous waste collection days"
    ]
  }
};

// Simulate AI classification with random delay
export const classifyImage = async (file: File): Promise<ClassificationResult> => {
  // Simulate processing delay
  await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 2000));

  // Simple keyword-based classification for demo
  const filename = file.name.toLowerCase();
  let category = "general waste";

  if (filename.includes('paper') || filename.includes('cardboard')) {
    category = "paper";
  } else if (filename.includes('plastic') || filename.includes('bottle')) {
    category = "plastic";
  } else if (filename.includes('glass') || filename.includes('jar')) {
    category = "glass";
  } else if (filename.includes('metal') || filename.includes('can')) {
    category = "metal";
  } else if (filename.includes('food') || filename.includes('organic')) {
    category = "organic waste";
  } else if (filename.includes('electronic') || filename.includes('phone')) {
    category = "electronics";
  } else if (filename.includes('battery')) {
    category = "battery";
  } else if (filename.includes('chemical') || filename.includes('paint')) {
    category = "hazardous waste";
  } else {
    // Random classification for demo purposes
    const categories = Object.keys(classificationData);
    category = categories[Math.floor(Math.random() * categories.length)];
  }

  const result = classificationData[category];
  
  if (!result) {
    return {
      category: "general waste",
      confidence: 0.75,
      disposalInstructions: "Put in general waste bin if no other option is available.",
      isRecyclable: false,
      tips: ["When in doubt, check with your local waste management service"]
    };
  }

  return {
    ...result,
    confidence: Math.max(0.7, result.confidence + (Math.random() - 0.5) * 0.1)
  };
};