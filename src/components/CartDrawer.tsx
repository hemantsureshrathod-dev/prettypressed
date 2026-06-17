import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Plus, Minus, Trash2, MessageCircle, ArrowRight } from 'lucide-react';
import type { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, newQty: number) => void;
  onRemoveItem: (id: string) => void;
  whatsappNumber: string;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  whatsappNumber
}) => {
  const [showCheckoutForm, setShowCheckoutForm] = useState(false);
  const [shippingInfo, setShippingInfo] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: ''
  });

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setShippingInfo({
      ...shippingInfo,
      [e.target.name]: e.target.value
    });
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Compile cart items details
    const itemsText = cartItems.map((item, index) => 
      `${index + 1}. ${item.product.name} (Qty: ${item.quantity})
   - Size: ${item.size}
   - Finish: ${item.finish.toUpperCase()}
   - Rate: ₹${item.product.price}
   - Item Total: ₹${item.product.price * item.quantity}`
    ).join('\n\n');

    // Build the final WhatsApp template
    const text = `Hello Pretty Pressed! 💅✨

I would like to place an order for the following sets:

${itemsText}

---------------------------------------
🛍️ Order Summary:
• Items Total: ₹${subtotal} (Nails only)
• Shipping note: + shipping, calculated based on your location

📍 Delivery Address:
• Name: ${shippingInfo.name}
• Phone: ${shippingInfo.phone}
• Address: ${shippingInfo.address}, ${shippingInfo.city}, ${shippingInfo.state} - ${shippingInfo.pincode}

[Stub: Razorpay / Stripe would integrate here for automated card/UPI payments]

Please confirm shipping costs and share UPI payment details!`;

    const sanitizedNumber = whatsappNumber.replace(/[+\s]/g, '');
    const waUrl = `https://wa.me/${sanitizedNumber}?text=${encodeURIComponent(text)}`;

    // Open WhatsApp in a new tab securely to preserve cart state
    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.click();
  };

  // SVG Thumbnail render helper based on product id
  const renderProductThumbnail = (productId: string) => {
    const isAlmond = productId === 'crimson-royale' || productId === 'gilded-petals' || productId === 'glazed-shell';
    const fillColors: Record<string, string> = {
      'crimson-royale': '#7A1F3D',
      'blush-whisper': '#FBF1EC',
      'gilded-petals': '#E8C4C4',
      'barely-blush': '#E8C4C4',
      'midnight-velvet': '#4A1226',
      'glazed-shell': '#FBF1EC'
    };
    const color = fillColors[productId] || '#7A1F3D';

    return (
      <div className="w-12 h-16 bg-aubergine-black flex items-center justify-center p-1 border border-rose/30">
        <svg viewBox="0 0 100 200" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <path
            d={isAlmond 
              ? "M20 70 C 20 20, 80 20, 80 70 L 76 170 C 74 190, 26 190, 24 170 Z"
              : "M22 80 L 32 30 C 34 25, 66 25, 68 30 L 78 80 L 72 170 C 70 190, 30 190, 28 170 Z"
            }
            fill={color}
          />
        </svg>
      </div>
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true">
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-aubergine-black bg-opacity-70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <div className="absolute inset-y-0 right-0 max-w-full flex">
            {/* Drawer Body */}
            <motion.div
              className="w-screen max-w-md bg-cream text-ink shadow-2xl flex flex-col h-full border-l border-rose/30"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.35, ease: 'easeOut' }}
            >
              {/* Drawer Header */}
              <div className="px-6 py-5 bg-burgundy-deep text-cream border-b border-rose/30 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-gold" />
                  <h2 className="font-serif text-xl tracking-wide">Your Case</h2>
                </div>
                <button
                  onClick={onClose}
                  className="rounded p-1 text-cream hover:bg-burgundy hover:text-gold focus:outline-none focus:ring-2 focus:ring-gold"
                  aria-label="Close cart drawer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Content */}
              <div className="flex-1 overflow-y-auto px-6 py-4">
                {cartItems.length === 0 ? (
                  /* Empty state */
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-6 px-4">
                    <div className="w-16 h-16 bg-rose/25 rounded-full flex items-center justify-center text-burgundy">
                      <ShoppingBag className="w-8 h-8" />
                    </div>
                    <div className="space-y-2">
                      <p className="font-serif text-lg text-burgundy">Your case is empty</p>
                      <p className="font-sans text-sm text-gray-500 max-w-xs mx-auto">
                        Handcrafted styles are waiting. Let's fill your case with instant salon-quality glow-up!
                      </p>
                    </div>
                    <button
                      onClick={onClose}
                      className="bg-burgundy hover:bg-burgundy-deep text-cream px-6 py-3 text-xs font-bold uppercase tracking-wider transition-colors duration-250 border border-burgundy focus:outline-none focus:ring-2 focus:ring-gold"
                    >
                      Browse the shop
                    </button>
                  </div>
                ) : !showCheckoutForm ? (
                  /* Cart Items List */
                  <div className="space-y-6">
                    {cartItems.map((item) => (
                      <div
                        key={item.id}
                        className="flex gap-4 border-b border-rose/35 pb-5 last:border-0"
                      >
                        {renderProductThumbnail(item.product.id)}

                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-start">
                            <h3 className="font-serif text-base text-burgundy-deep font-bold truncate pr-2">
                              {item.product.name}
                            </h3>
                            <span className="font-sans text-sm font-bold text-ink">
                              ₹{item.product.price * item.quantity}
                            </span>
                          </div>
                          <p className="font-sans text-xs text-gray-500 mt-1 capitalize">
                            Size: {item.size} • Finish: {item.finish}
                          </p>

                          {/* Action panel (qty increment + remove) */}
                          <div className="flex justify-between items-center mt-3">
                            <div className="flex items-center border border-rose/40 bg-white">
                              <button
                                onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                                className="p-1 px-2.5 hover:bg-rose/10 text-burgundy focus:outline-none focus:ring-1 focus:ring-inset focus:ring-burgundy"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="px-3 text-xs font-mono font-bold text-ink">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                                className="p-1 px-2.5 hover:bg-rose/10 text-burgundy focus:outline-none focus:ring-1 focus:ring-inset focus:ring-burgundy"
                                aria-label="Increase quantity"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <button
                              onClick={() => onRemoveItem(item.id)}
                              className="text-rose hover:text-burgundy flex items-center gap-1 focus:outline-none"
                              aria-label="Remove item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span className="font-sans text-[10px] uppercase tracking-wider font-bold">
                                Remove
                              </span>
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  /* Checkout Shipping Info Form */
                  <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                    <div className="flex items-center justify-between border-b border-rose/30 pb-3 mb-4">
                      <h3 className="font-serif text-base text-burgundy">
                        Shipping details
                      </h3>
                      <button
                        type="button"
                        onClick={() => setShowCheckoutForm(false)}
                        className="font-sans text-[10px] uppercase font-bold text-rose hover:text-burgundy"
                      >
                        Edit Case
                      </button>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <label htmlFor="name" className="block font-sans text-[10px] font-bold uppercase tracking-wider text-burgundy mb-1">
                          Full Name
                        </label>
                        <input
                          required
                          type="text"
                          id="name"
                          name="name"
                          value={shippingInfo.name}
                          onChange={handleInputChange}
                          className="w-full bg-white border border-rose/35 p-2 text-xs text-ink focus:outline-none focus:border-burgundy"
                        />
                      </div>

                      <div>
                        <label htmlFor="phone" className="block font-sans text-[10px] font-bold uppercase tracking-wider text-burgundy mb-1">
                          Phone Number (WhatsApp preferred)
                        </label>
                        <input
                          required
                          type="tel"
                          id="phone"
                          name="phone"
                          value={shippingInfo.phone}
                          onChange={handleInputChange}
                          className="w-full bg-white border border-rose/35 p-2 text-xs text-ink focus:outline-none focus:border-burgundy"
                        />
                      </div>

                      <div>
                        <label htmlFor="address" className="block font-sans text-[10px] font-bold uppercase tracking-wider text-burgundy mb-1">
                          Shipping Address (Line 1, Landmark)
                        </label>
                        <textarea
                          required
                          id="address"
                          name="address"
                          value={shippingInfo.address}
                          onChange={handleInputChange}
                          rows={2}
                          className="w-full bg-white border border-rose/35 p-2 text-xs text-ink focus:outline-none focus:border-burgundy"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label htmlFor="city" className="block font-sans text-[10px] font-bold uppercase tracking-wider text-burgundy mb-1">
                            City
                          </label>
                          <input
                            required
                            type="text"
                            id="city"
                            name="city"
                            value={shippingInfo.city}
                            onChange={handleInputChange}
                            className="w-full bg-white border border-rose/35 p-2 text-xs text-ink focus:outline-none focus:border-burgundy"
                          />
                        </div>
                        <div>
                          <label htmlFor="pincode" className="block font-sans text-[10px] font-bold uppercase tracking-wider text-burgundy mb-1">
                            Pincode
                          </label>
                          <input
                            required
                            type="text"
                            id="pincode"
                            name="pincode"
                            value={shippingInfo.pincode}
                            onChange={handleInputChange}
                            className="w-full bg-white border border-rose/35 p-2 text-xs text-ink focus:outline-none focus:border-burgundy"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="state" className="block font-sans text-[10px] font-bold uppercase tracking-wider text-burgundy mb-1">
                          State / Region
                        </label>
                        <input
                          required
                          type="text"
                          id="state"
                          name="state"
                          placeholder="e.g. Maharashtra"
                          value={shippingInfo.state}
                          onChange={handleInputChange}
                          className="w-full bg-white border border-rose/35 p-2 text-xs text-ink focus:outline-none focus:border-burgundy"
                        />
                      </div>
                    </div>

                    <div className="border border-gold/45 bg-gold/5 p-3 text-[10px] text-ink leading-relaxed mt-4">
                      ⚠️ **Shipping Disclosure**: Prices listed are for nail sets only. Custom shipping fees (varying by state and Pin Code) will be calculated and appended in the next chat step with the seller.
                    </div>

                    <button
                      type="submit"
                      className="w-full mt-6 bg-[#25D366] hover:bg-[#128C7E] text-white py-3.5 text-xs font-bold uppercase tracking-widest transition-colors duration-250 flex items-center justify-center gap-2 border border-[#25D366]"
                    >
                      <MessageCircle className="w-4 h-4 fill-white" />
                      Complete Order on WhatsApp
                    </button>
                  </form>
                )}
              </div>

              {/* Drawer Footer (Only shown if items exist and not on checkout form) */}
              {cartItems.length > 0 && !showCheckoutForm && (
                <div className="border-t border-rose/30 bg-rose/10 p-6 space-y-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-sans text-xs uppercase tracking-wider text-gray-500">
                      Subtotal (Nails only)
                    </span>
                    <span className="font-serif text-lg font-bold text-burgundy-deep">
                      ₹{subtotal}
                    </span>
                  </div>

                  <p className="text-[10px] text-gray-500 leading-normal italic">
                    * Note: Shipping fee is calculated and added based on delivery location when confirming order on WhatsApp.
                  </p>

                  <button
                    onClick={() => setShowCheckoutForm(true)}
                    className="w-full bg-burgundy hover:bg-burgundy-deep text-cream py-3.5 text-xs font-bold uppercase tracking-widest transition-colors duration-250 flex items-center justify-center gap-2 border border-burgundy focus:outline-none focus:ring-2 focus:ring-gold"
                  >
                    Proceed to checkout
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
