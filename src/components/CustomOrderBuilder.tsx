import React, { useState } from 'react';
import { Sparkles, ArrowRight, ArrowLeft, Upload, MessageCircle } from 'lucide-react';
import type { NailShape, NailLength, NailFinish, CustomOrderState } from '../types';

interface CustomOrderBuilderProps {
  whatsappNumber: string; // Indian format e.g. 919999999999
}

export const CustomOrderBuilder: React.FC<CustomOrderBuilderProps> = ({ whatsappNumber }) => {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<CustomOrderState>({
    shape: 'almond',
    length: 'medium',
    finish: 'glossy',
    colorDirection: '',
    notes: '',
    inspirationFile: null,
    inspirationPreview: null,
  });

  const [submitted, setSubmitted] = useState(false);

  // SVG Renderers for the Shape Selection
  const renderShapeIcon = (shape: NailShape, isSelected: boolean) => {
    const activeColor = isSelected ? '#7A1F3D' : '#2B2B2B';
    const activeStroke = isSelected ? '#C9A227' : '#E8C4C4';
    
    // Draw distinct shapes
    let pathD = '';
    switch (shape) {
      case 'almond':
        pathD = "M20 70 C 20 20, 80 20, 80 70 L 76 170 C 74 185, 26 185, 24 170 Z";
        break;
      case 'coffin':
        pathD = "M22 80 L 32 30 C 34 25, 66 25, 68 30 L 78 80 L 72 170 C 70 185, 30 185, 28 170 Z";
        break;
      case 'square':
        pathD = "M20 80 L 20 35 C 20 30, 80 30, 80 35 L 80 80 L 76 170 C 74 185, 26 185, 24 170 Z";
        break;
      case 'stiletto':
        pathD = "M20 90 L 50 15 L 80 90 L 74 170 C 72 185, 28 185, 26 170 Z";
        break;
      case 'round':
        pathD = "M20 80 C 20 30, 80 30, 80 80 L 76 170 C 74 185, 26 185, 24 170 Z";
        break;
    }

    return (
      <svg viewBox="0 0 100 200" className="w-12 h-24 mx-auto" xmlns="http://www.w3.org/2000/svg">
        {/* Draw nail bed background */}
        <rect x="23" y="140" width="54" height="60" fill="#E8C4C4" rx="10" className="opacity-40" />
        
        {/* Draw the nail tip extension */}
        <path
          d={pathD}
          fill={activeColor}
          stroke={activeStroke}
          strokeWidth="3"
        />
        
        {/* Light sheen highlight */}
        <path
          d={shape === 'almond' || shape === 'round' || shape === 'stiletto'
            ? "M25 70 C 25 35, 45 35, 45 70 L 41 160"
            : "M27 80 L 35 37 C 36 33, 44 33, 44 37 L 44 80"
          }
          fill="none"
          stroke="white"
          strokeWidth="2"
          className="opacity-25"
        />
      </svg>
    );
  };

  const handleShapeSelect = (shape: NailShape) => {
    setForm({ ...form, shape });
  };

  const handleLengthSelect = (length: NailLength) => {
    setForm({ ...form, length });
  };

  const handleFinishSelect = (finish: NailFinish) => {
    setForm({ ...form, finish });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setForm({
          ...form,
          inspirationFile: file,
          inspirationPreview: reader.result as string,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  // Generate WhatsApp pre-filled text link
  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const text = `Hello Pretty Pressed! 💅✨

I'd like to place a Custom Press-On Nail request:
• Shape: ${form.shape.toUpperCase()}
• Length: ${form.length.toUpperCase()}
• Finish: ${form.finish.toUpperCase()}
• Color Direction: ${form.colorDirection || 'Not specified'}
• Notes: ${form.notes || 'None'}

[Price note: Base custom set starts at ₹1,299 (Nails only). Shipping is extra, calculated based on location]

Please let me know if this design is possible and the estimated pricing!`;

    const sanitizedNumber = whatsappNumber.replace(/[+\s]/g, '');
    const waUrl = `https://wa.me/${sanitizedNumber}?text=${encodeURIComponent(text)}`;
    
    // Open in new window securely to preserve builder state
    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.click();
    
    setSubmitted(true);
  };

  const nextStep = () => setStep((s) => Math.min(s + 1, 4));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  const resetForm = () => {
    setForm({
      shape: 'almond',
      length: 'medium',
      finish: 'glossy',
      colorDirection: '',
      notes: '',
      inspirationFile: null,
      inspirationPreview: null,
    });
    setStep(1);
    setSubmitted(false);
  };

  return (
    <div className="w-full max-w-3xl mx-auto border border-rose/30 bg-cream p-6 md:p-10 shadow-xl relative overflow-hidden">
      
      {/* Decorative corners to match boutique craft styling */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-gold/40" />
      <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-gold/40" />
      <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-gold/40" />
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-gold/40" />

      <div className="text-center mb-8">
        <span className="font-sans text-[10px] font-bold tracking-widest text-burgundy uppercase bg-rose/35 px-3 py-1">
          Bespoke Design Flow
        </span>
        <h2 className="font-serif text-3xl text-burgundy-deep mt-3">
          Design Your Own Set
        </h2>
        <p className="font-sans text-sm text-gray-600 mt-2 max-w-md mx-auto">
          Choose your fit, length, and finish. Submit details to get a custom handcrafted design quote via WhatsApp.
        </p>
      </div>

      {/* Progress Bar */}
      <div className="flex items-center justify-between mb-8 max-w-md mx-auto relative px-2">
        <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-rose/40 -translate-y-1/2 z-0" />
        {[1, 2, 3, 4].map((s) => (
          <div 
            key={s} 
            className={`w-8 h-8 rounded-full flex items-center justify-center font-mono text-xs font-bold z-10 transition-all duration-300 ${
              step >= s 
                ? 'bg-burgundy text-cream border-2 border-gold' 
                : 'bg-cream text-rose border-2 border-rose/40'
            }`}
          >
            {s}
          </div>
        ))}
      </div>

      {!submitted ? (
        <form onSubmit={handleWhatsAppSubmit} className="space-y-8">
          
          {/* STEP 1: SHAPE */}
          {step === 1 && (
            <div className="space-y-6">
              <h3 className="font-serif text-lg text-burgundy text-center">
                Step 1: Pick Your Base Shape
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                {(['almond', 'coffin', 'square', 'stiletto', 'round'] as NailShape[]).map((shape) => {
                  const isSelected = form.shape === shape;
                  return (
                    <button
                      type="button"
                      key={shape}
                      onClick={() => handleShapeSelect(shape)}
                      className={`p-4 border transition-all duration-200 text-center flex flex-col items-center group focus:outline-none focus:ring-2 focus:ring-burgundy ${
                        isSelected 
                          ? 'border-gold bg-burgundy/5 bg-opacity-40 shadow-md' 
                          : 'border-rose/30 bg-white/40 hover:border-burgundy/40'
                      }`}
                    >
                      {renderShapeIcon(shape, isSelected)}
                      <span className="font-sans text-xs font-bold uppercase tracking-wider text-ink mt-3">
                        {shape}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 2: LENGTH */}
          {step === 2 && (
            <div className="space-y-6">
              <h3 className="font-serif text-lg text-burgundy text-center">
                Step 2: Choose Your Length
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-xl mx-auto">
                {(['short', 'medium', 'long'] as NailLength[]).map((len) => {
                  const isSelected = form.length === len;
                  // Custom visual descriptions
                  const descriptors = {
                    short: 'Active wear, fits active lifestyles. Extends ~2-3mm past nail bed.',
                    medium: 'Everyday elegance. The classic balance of length and comfort.',
                    long: 'Dramatic glam. Ideal for shoots, weddings, and high-impact style.'
                  };
                  return (
                    <button
                      type="button"
                      key={len}
                      onClick={() => handleLengthSelect(len)}
                      className={`p-6 border text-left transition-all duration-200 flex flex-col justify-between h-40 focus:outline-none focus:ring-2 focus:ring-burgundy ${
                        isSelected 
                          ? 'border-gold bg-burgundy/5 shadow-md' 
                          : 'border-rose/30 bg-white/40 hover:border-burgundy/40'
                      }`}
                    >
                      <div>
                        <span className={`font-sans text-xs font-bold uppercase tracking-wider block ${isSelected ? 'text-burgundy' : 'text-gray-500'}`}>
                          Length
                        </span>
                        <span className="font-serif text-xl text-burgundy-deep block mt-1 capitalize">
                          {len}
                        </span>
                      </div>
                      <p className="font-sans text-xs text-gray-600 leading-relaxed">
                        {descriptors[len]}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 3: FINISH */}
          {step === 3 && (
            <div className="space-y-6">
              <h3 className="font-serif text-lg text-burgundy text-center">
                Step 3: Choose Polish Finish
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {(['glossy', 'matte', 'glitter', 'custom'] as NailFinish[]).map((f) => {
                  const isSelected = form.finish === f;
                  const finishes = {
                    glossy: 'High-shine wet glaze',
                    matte: 'Velvet smooth chic',
                    glitter: 'Sparkling metallic dust',
                    custom: 'Mix finishes (notes)'
                  };
                  return (
                    <button
                      type="button"
                      key={f}
                      onClick={() => handleFinishSelect(f)}
                      className={`p-5 border text-center transition-all duration-200 flex flex-col items-center justify-center min-h-[120px] focus:outline-none focus:ring-2 focus:ring-burgundy ${
                        isSelected 
                          ? 'border-gold bg-burgundy/5 shadow-md' 
                          : 'border-rose/30 bg-white/40 hover:border-burgundy/40'
                      }`}
                    >
                      <span className="font-serif text-lg text-burgundy-deep block capitalize">
                        {f}
                      </span>
                      <span className="font-sans text-[10px] text-gray-500 block mt-2 leading-relaxed">
                        {finishes[f]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 4: DESIGN DIRECTION */}
          {step === 4 && (
            <div className="space-y-6 max-w-xl mx-auto">
              <h3 className="font-serif text-lg text-burgundy text-center">
                Step 4: Design & Vision Details
              </h3>

              <div className="space-y-4">
                <div>
                  <label htmlFor="colorDirection" className="block font-sans text-xs font-bold uppercase tracking-wider text-burgundy mb-2">
                    Color Family or Concept
                  </label>
                  <input
                    type="text"
                    id="colorDirection"
                    value={form.colorDirection}
                    onChange={(e) => setForm({ ...form, colorDirection: e.target.value })}
                    placeholder="e.g. Sage green with gold marble, or pastel lilac theme"
                    className="w-full bg-white border border-rose/30 p-3 text-sm text-ink focus:outline-none focus:border-burgundy focus:ring-1 focus:ring-burgundy rounded-none"
                  />
                </div>

                <div>
                  <label htmlFor="notes" className="block font-sans text-xs font-bold uppercase tracking-wider text-burgundy mb-2">
                    Design Notes or Vision Details
                  </label>
                  <textarea
                    id="notes"
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    rows={4}
                    placeholder="Describe patterns, charms, matte vs glossy layout, or sizing variations in mm..."
                    className="w-full bg-white border border-rose/30 p-3 text-sm text-ink focus:outline-none focus:border-burgundy focus:ring-1 focus:ring-burgundy rounded-none"
                  />
                </div>

                {/* Simulated file uploader */}
                <div>
                  <span className="block font-sans text-xs font-bold uppercase tracking-wider text-burgundy mb-2">
                    Upload Inspiration Image (Optional)
                  </span>
                  <div className="border border-dashed border-rose/40 bg-white/30 p-6 text-center cursor-pointer hover:bg-white/50 transition-colors relative">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                    <Upload className="w-8 h-8 text-rose mx-auto mb-2" />
                    <p className="font-sans text-xs text-ink">
                      Drag & drop or <span className="text-burgundy font-bold underline">browse files</span>
                    </p>
                    <p className="font-mono text-[9px] text-gray-500 mt-1">
                      PNG, JPG up to 5MB
                    </p>
                  </div>
                  {form.inspirationPreview && (
                    <div className="mt-3 flex items-center gap-3 p-2 border border-rose/20 bg-white/80">
                      <img src={form.inspirationPreview} alt="Preview" className="w-12 h-12 object-cover" />
                      <div className="text-left">
                        <span className="font-sans text-xs text-ink block font-bold truncate max-w-[200px]">
                          {form.inspirationFile?.name}
                        </span>
                        <span className="font-mono text-[10px] text-gray-500">
                          {(form.inspirationFile?.size || 0) / 1000} KB
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Action buttons */}
          <div className="flex justify-between items-center border-t border-rose/30 pt-6 max-w-xl mx-auto">
            {step > 1 ? (
              <button
                type="button"
                onClick={prevStep}
                className="flex items-center gap-2 border border-rose/40 px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-burgundy hover:bg-rose/10 transition-colors focus:outline-none focus:ring-1 focus:ring-burgundy bg-transparent"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back
              </button>
            ) : (
              <div /> // Spacer
            )}

            {step < 4 ? (
              <button
                type="button"
                onClick={nextStep}
                className="flex items-center gap-2 bg-burgundy text-cream px-6 py-2.5 text-xs font-bold uppercase tracking-widest hover:bg-burgundy-deep transition-colors focus:outline-none focus:ring-1 focus:ring-gold border border-burgundy"
              >
                Next Step
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="submit"
                className="flex items-center gap-2 bg-[#25D366] text-white px-6 py-2.5 text-xs font-bold uppercase tracking-widest hover:bg-[#128C7E] transition-colors focus:outline-none focus:ring-1 focus:ring-gold border border-[#25D366] shadow-md"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                Send My Custom Request
              </button>
            )}
          </div>

        </form>
      ) : (
        /* Success Screen */
        <div className="text-center py-12 max-w-md mx-auto space-y-6">
          <div className="w-16 h-16 bg-[#25D366]/15 rounded-full flex items-center justify-center mx-auto text-[#25D366]">
            <Sparkles className="w-8 h-8" />
          </div>
          <h3 className="font-serif text-2xl text-burgundy-deep">
            Request Shared on WhatsApp!
          </h3>
          <p className="font-sans text-sm text-gray-600 leading-relaxed">
            Your specs were compiled and sent to our chat link. We will review the design directions, size measurements, and reply with custom pricing within 24 hours.
          </p>
          <div className="border border-rose/30 p-4 bg-white/40 text-left font-sans text-xs space-y-2">
            <span className="font-bold text-burgundy uppercase tracking-wider block">Submitted Details Summary:</span>
            <div className="grid grid-cols-2 gap-2 text-ink font-mono">
              <span className="text-gray-500">Shape:</span> <span className="font-bold text-right">{form.shape.toUpperCase()}</span>
              <span className="text-gray-500">Length:</span> <span className="font-bold text-right">{form.length.toUpperCase()}</span>
              <span className="text-gray-500">Finish:</span> <span className="font-bold text-right">{form.finish.toUpperCase()}</span>
            </div>
          </div>
          <button
            onClick={resetForm}
            className="border border-burgundy text-burgundy hover:bg-burgundy hover:text-cream px-6 py-2.5 text-xs font-bold uppercase tracking-widest transition-colors focus:outline-none focus:ring-1 focus:ring-burgundy"
          >
            Design Another Set
          </button>
        </div>
      )}
    </div>
  );
};
