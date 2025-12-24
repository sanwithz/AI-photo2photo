import React from 'react';
import { UserInputs, PRESETS } from '../types';
import { Wand2, ChefHat, Sparkles, Camera } from 'lucide-react';

interface ControlsProps {
  inputs: UserInputs;
  setInputs: React.Dispatch<React.SetStateAction<UserInputs>>;
  isGenerating: boolean;
  onGenerate: () => void;
  hasImage: boolean;
}

export const Controls: React.FC<ControlsProps> = ({ 
  inputs, 
  setInputs, 
  isGenerating, 
  onGenerate,
  hasImage 
}) => {
  
  const handleChange = (field: keyof UserInputs, value: string) => {
    setInputs(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="space-y-6">
      
      {/* Dish Name Input */}
      <div className="space-y-2">
        <label className="flex items-center gap-2 text-sm font-medium text-studio-muted">
          <ChefHat size={16} className="text-studio-accent" />
          Dish Name {hasImage ? '(Optional)' : '(Required)'}
        </label>
        <input
          type="text"
          value={inputs.dishName}
          onChange={(e) => handleChange('dishName', e.target.value)}
          placeholder={hasImage ? "e.g. Classic Beef Burger" : "What are we cooking today?"}
          className="w-full bg-studio-800 border border-studio-700 rounded-lg px-4 py-3 text-white placeholder-studio-700 focus:outline-none focus:border-studio-accent focus:ring-1 focus:ring-studio-accent transition-all"
        />
      </div>

      {/* Mood/Tone Input */}
      <div className="space-y-2">
        <label className="flex items-center gap-2 text-sm font-medium text-studio-muted">
          <Sparkles size={16} className="text-studio-accent" />
          Mood & Tone
        </label>
        <div className="grid grid-cols-2 gap-2 mb-2">
           {PRESETS.map((preset) => (
             <button
               key={preset.value}
               onClick={() => handleChange('moodTone', preset.value)}
               className={`text-xs py-2 px-3 rounded-md transition-colors border ${
                 inputs.moodTone === preset.value
                   ? 'bg-studio-accent text-studio-900 border-studio-accent font-bold'
                   : 'bg-studio-800 text-studio-muted border-studio-700 hover:border-studio-500'
               }`}
             >
               {preset.label}
             </button>
           ))}
        </div>
        <input
          type="text"
          value={inputs.moodTone}
          onChange={(e) => handleChange('moodTone', e.target.value)}
          placeholder="Custom vibe (e.g. Minimalist, Rustic)"
          className="w-full bg-studio-800 border border-studio-700 rounded-lg px-4 py-3 text-white placeholder-studio-700 focus:outline-none focus:border-studio-accent focus:ring-1 focus:ring-studio-accent transition-all"
        />
      </div>

      {/* Scene Props Input */}
      <div className="space-y-2">
        <label className="flex items-center gap-2 text-sm font-medium text-studio-muted">
          <Camera size={16} className="text-studio-accent" />
          Scene & Props (Optional)
        </label>
        <textarea
          value={inputs.sceneProps}
          onChange={(e) => handleChange('sceneProps', e.target.value)}
          placeholder="Describe the table setting, background, or leave empty for Smart Selection..."
          rows={3}
          className="w-full bg-studio-800 border border-studio-700 rounded-lg px-4 py-3 text-white placeholder-studio-700 focus:outline-none focus:border-studio-accent focus:ring-1 focus:ring-studio-accent transition-all resize-none"
        />
      </div>

      {/* Action Button */}
      <button
        onClick={onGenerate}
        disabled={isGenerating || (!hasImage && !inputs.dishName.trim())}
        className={`w-full group relative overflow-hidden rounded-lg py-4 font-serif font-bold text-lg tracking-wide transition-all shadow-lg
          ${isGenerating || (!hasImage && !inputs.dishName.trim())
            ? 'bg-studio-800 text-studio-700 cursor-not-allowed'
            : 'bg-studio-accent text-studio-900 hover:shadow-studio-accent/20 hover:scale-[1.01]'
          }`}
      >
        <div className="relative z-10 flex items-center justify-center gap-2">
          {isGenerating ? (
            <>
              <div className="w-5 h-5 border-2 border-studio-900 border-t-transparent rounded-full animate-spin" />
              <span>Developing...</span>
            </>
          ) : (
            <>
              <Wand2 size={20} />
              <span>Generate Masterpiece</span>
            </>
          )}
        </div>
        {/* Shimmer Effect */}
        {!isGenerating && (
          <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent z-0" />
        )}
      </button>

      {!hasImage && !inputs.dishName.trim() && (
        <p className="text-xs text-red-400 text-center">
          * Please upload an image or enter a dish name
        </p>
      )}
    </div>
  );
};