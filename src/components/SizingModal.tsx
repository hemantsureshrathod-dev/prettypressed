import React from 'react';
import { X, Ruler, HelpCircle } from 'lucide-react';

interface SizingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SizingModal: React.FC<SizingModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  // Accessibility: Handle Escape key press to close
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-aubergine-black bg-opacity-70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Content Box */}
      <div 
        className="relative w-full max-w-lg overflow-hidden border border-rose/30 bg-cream text-ink shadow-2xl rounded-none transition-transform"
        role="dialog"
        aria-modal="true"
        aria-labelledby="sizing-modal-title"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-rose/30 bg-burgundy-deep px-6 py-4 text-cream">
          <div className="flex items-center gap-2">
            <Ruler className="h-5 w-5 text-gold" />
            <h2 id="sizing-modal-title" className="font-serif text-xl tracking-wide">
              Find Your Perfect Fit
            </h2>
          </div>
          <button 
            onClick={onClose}
            className="rounded p-1 text-cream hover:bg-burgundy hover:text-gold focus:outline-none focus:ring-2 focus:ring-gold"
            aria-label="Close dialog"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="max-h-[75vh] overflow-y-auto p-6 space-y-6">
          
          {/* Quick Size Chart */}
          <div>
            <h3 className="font-sans text-xs font-bold tracking-widest text-burgundy mb-3 uppercase">
              Standard Sizes (S, M, L)
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse border border-rose/40">
                <thead>
                  <tr className="bg-rose/25 text-burgundy font-sans text-xs uppercase tracking-wider">
                    <th className="p-3 border border-rose/30">Size</th>
                    <th className="p-3 border border-rose/30">Thumb</th>
                    <th className="p-3 border border-rose/30">Index</th>
                    <th className="p-3 border border-rose/30">Middle</th>
                    <th className="p-3 border border-rose/30">Ring</th>
                    <th className="p-3 border border-rose/30">Pinky</th>
                  </tr>
                </thead>
                <tbody className="font-mono text-xs text-ink">
                  <tr className="border-b border-rose/20 bg-cream">
                    <td className="p-3 font-sans font-bold text-burgundy border border-rose/20">S</td>
                    <td className="p-3 border border-rose/20">15mm</td>
                    <td className="p-3 border border-rose/20">11mm</td>
                    <td className="p-3 border border-rose/20">12mm</td>
                    <td className="p-3 border border-rose/20">11mm</td>
                    <td className="p-3 border border-rose/20">9mm</td>
                  </tr>
                  <tr className="border-b border-rose/20 bg-rose/10">
                    <td className="p-3 font-sans font-bold text-burgundy border border-rose/20">M</td>
                    <td className="p-3 border border-rose/20">16mm</td>
                    <td className="p-3 border border-rose/20">12mm</td>
                    <td className="p-3 border border-rose/20">13mm</td>
                    <td className="p-3 border border-rose/20">12mm</td>
                    <td className="p-3 border border-rose/20">10mm</td>
                  </tr>
                  <tr className="bg-cream">
                    <td className="p-3 font-sans font-bold text-burgundy border border-rose/20">L</td>
                    <td className="p-3 border border-rose/20">18mm</td>
                    <td className="p-3 border border-rose/20">13mm</td>
                    <td className="p-3 border border-rose/20">14mm</td>
                    <td className="p-3 border border-rose/20">13mm</td>
                    <td className="p-3 border border-rose/20">11mm</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs text-gray-500 italic">
              * Note: If your sizes match different rows, select "Custom" or share your exact mm measurements in the Custom Builder.
            </p>
          </div>

          {/* How to Measure Instructions */}
          <div className="border-t border-rose/30 pt-6 space-y-4">
            <h3 className="font-sans text-xs font-bold tracking-widest text-burgundy uppercase flex items-center gap-1.5">
              <HelpCircle className="h-4 w-4 text-gold" />
              How to Measure at Home
            </h3>
            
            <div className="space-y-4 text-sm text-ink leading-relaxed">
              <div className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-burgundy text-xs font-bold text-cream font-mono">1</span>
                <div>
                  <h4 className="font-bold text-burgundy-deep">Tape the Nail</h4>
                  <p className="text-gray-600">Place a piece of clear scotch tape horizontally across the widest part of your natural nail, pressing down firmly into the side walls.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-burgundy text-xs font-bold text-cream font-mono">2</span>
                <div>
                  <h4 className="font-bold text-burgundy-deep">Mark the Width</h4>
                  <p className="text-gray-600">Use a fine-tip pen or marker to draw vertical lines on the tape directly at the left and right edges where your nail meets the skin.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-burgundy text-xs font-bold text-cream font-mono">3</span>
                <div>
                  <h4 className="font-bold text-burgundy-deep">Measure against Ruler</h4>
                  <p className="text-gray-600">Peel the tape off your nail and place it flat against a ruler. Read the measurement in millimeters (mm) from mark to mark.</p>
                </div>
              </div>
            </div>

            <div className="rounded-none border border-gold/40 bg-gold/5 p-4 text-xs text-ink leading-relaxed">
              <span className="font-bold text-burgundy uppercase tracking-wider block mb-1">💡 Professional Pro-Tip</span>
              Measure both hands! Usually, your dominant hand is slightly larger. If in-between sizes, always size up: you can gently file the edges of the press-ons for a perfect fit, but a size too small cannot be expanded.
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-rose/30 bg-rose/10 px-6 py-4 flex justify-end">
          <button
            onClick={onClose}
            className="border border-burgundy px-5 py-2 text-xs font-bold uppercase tracking-wider text-burgundy hover:bg-burgundy hover:text-cream transition-colors duration-250 focus:outline-none focus:ring-2 focus:ring-burgundy"
          >
            Got it, thanks
          </button>
        </div>
      </div>
    </div>
  );
};
