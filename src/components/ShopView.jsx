import { useState, useMemo } from "react";
import { Icons } from "./Icons";
import { LOGO_URL } from "../data/initialData";

export default function ShopView({ store, onAdminClick }) {
  const { 
    products = [], 
    categories = [], 
    isWholesale, 
    isWholesaleEnabled,
    toggleWholesale, 
    cart = [], 
    cartTotal = 0, 
    addToCart, 
    removeFromCart, 
    updateCartQuantity, 
    clearCart,
    processOnlineOrder
  } = store || {};

  const [categoryFilter, setCategoryFilter] = useState('Todos');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showWholesaleModal, setShowWholesaleModal] = useState(false);
  const [wholesaleCode, setWholesaleCode] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [customerData, setCustomerData] = useState({ name: '', phone: '', address: '', city: '' });

  const formatPrice = (val) => {
    const num = Number(val) || 0;
    return num.toLocaleString();
  };

  const filteredProducts = useMemo(() => 
    products.filter(p => categoryFilter === 'Todos' || p.category === categoryFilter), 
  [categoryFilter, products]);

  const handleWholesaleToggle = (e) => {
    e.preventDefault();
    if (isWholesale) {
      toggleWholesale('');
    } else {
      setShowWholesaleModal(true);
    }
  };

  const confirmWholesale = (e) => {
    e.preventDefault();
    try {
      if (toggleWholesale(wholesaleCode)) {
        setShowWholesaleModal(false);
        setWholesaleCode('');
      }
    } catch (err) {
      console.error("Wholesale error:", err);
    }
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    processOnlineOrder(customerData);
    setShowCheckout(false);
    setIsCartOpen(false);
    setCustomerData({ name: '', phone: '', address: '', city: '' });
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-brand-bg selection:bg-brand-wood selection:text-white text-brand-black font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-brand-black h-16 md:h-20 px-4 md:px-12 flex items-center justify-between z-[100] border-b border-brand-wood/50 shadow-[0_10px_30px_rgba(0,0,0,0.8)] backdrop-blur-3xl">
        <div className="flex items-center gap-3 md:gap-4 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <img src={LOGO_URL} className="w-10 h-10 md:w-12 md:h-12 rounded-full object-cover border-2 border-brand-wood/60 group-hover:border-brand-wood transition-all" alt="Logo" />
          <div className="flex flex-col">
            <h1 className="text-xl md:text-3xl font-serif font-black tracking-tighter text-white leading-none">RH</h1>
            <span className="text-[8px] md:text-[10px] tracking-[0.4em] text-brand-wood font-black uppercase mt-1">Ropa y Accesorios</span>
          </div>
        </div>
        
        <div className="flex items-center gap-2 md:gap-8">
          {isWholesaleEnabled && (
            <button 
              onClick={handleWholesaleToggle}
              className={`px-6 py-2.5 rounded-full text-[9px] md:text-[11px] font-black uppercase tracking-widest transition-all duration-300 border-2 ${
                isWholesale 
                ? 'bg-brand-wood text-white border-brand-wood shadow-[0_0_20px_rgba(142,90,60,0.6)]' 
                : 'bg-white/10 text-white border-white/20 hover:bg-brand-wood hover:border-brand-wood'
              }`}
            >
              {isWholesale ? (
                 <span className="flex items-center gap-2 font-black tracking-widest"><Icons.Check size={14} /> <span className="hidden sm:inline">MODO MAYORISTA</span><span className="sm:hidden">ACTIVO</span></span>
              ) : (
                 'MAYORISTA'
              )}
            </button>
          )}
          
          <div className="flex items-center gap-2 md:gap-6">
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 md:p-3 text-white hover:text-brand-wood transition-all bg-white/10 rounded-xl border border-white/20 hover:border-brand-wood shadow-xl group"
            >
              <Icons.ShoppingCart size={22} className="group-hover:scale-110 transition-transform" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-brand-wood text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center animate-bounce shadow-xl">
                  {cartCount}
                </span>
              )}
            </button>
            <button 
              onClick={onAdminClick} 
              className="p-2.5 md:p-3 text-white/80 hover:text-white hover:bg-white/10 rounded-xl transition-all border border-white/10 bg-white/5"
              title="Panel de Administración"
            >
              <Icons.Lock size={18} />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-32 pb-16 md:pt-60 md:pb-32 overflow-hidden pattern-lines border-b border-white/5">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-brand-black/40 via-brand-black/60 to-brand-bg"></div>
          <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-brand-wood/10 blur-[120px] rounded-full animate-pulse"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <div className="mb-6 md:mb-10 animate-fade flex justify-center">
            <div className="w-16 h-16 md:w-24 md:h-24 rounded-full border border-brand-wood/30 flex items-center justify-center p-3 md:p-4 backdrop-blur-sm bg-white/5">
               <div className="w-8 h-8 md:w-10 md:h-10 border-2 border-brand-wood/50 flex items-center justify-center rotate-45">
                  <Icons.Package size={16} className="text-brand-wood -rotate-45" />
               </div>
            </div>
          </div>
          
          <span className="block text-[9px] md:text-sm font-bold uppercase tracking-[0.6em] text-brand-wood mb-4 md:mb-6 animate-fade text-glow-wood">
            Zarzal Ropa
          </span>
          
          <h2 className="text-6xl md:text-[11rem] font-decorative mb-4 md:mb-6 tracking-tight animate-slide-up text-white leading-none drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)]">
            RH
          </h2>
          
          <p className="text-[9px] md:text-sm font-bold uppercase tracking-[0.4em] text-brand-wood/80 mb-2 md:mb-3 animate-fade" style={{ animationDelay: '0.4s' }}>
            Ropa y Accesorios
          </p>
          
          <p className="text-[10px] md:text-base text-white/40 font-serif italic mb-8 md:mb-12 animate-fade" style={{ animationDelay: '0.5s' }}>
            Zarzal, Valle
          </p>

          <div className="flex items-center justify-center gap-4 md:gap-6 animate-fade" style={{ animationDelay: '0.6s' }}>
             <div className="w-12 md:w-24 h-[1px] bg-brand-wood/20"></div>
             <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-brand-wood rounded-full shadow-[0_0_10px_rgba(142,90,60,0.5)]"></div>
             <div className="w-12 md:w-24 h-[1px] bg-brand-wood/20"></div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 md:px-12 py-12 md:py-20">
        <div className="relative z-[90] py-6 md:py-10 mb-12 md:mb-20">
          <div className="flex justify-center gap-3 md:gap-5 overflow-x-auto no-scrollbar pb-1">
            {categories.map(cat => (
              <button 
                key={cat} 
                onClick={() => setCategoryFilter(cat)} 
                className={`px-6 md:px-12 py-3 md:py-4 rounded-xl text-[9px] md:text-[11px] font-black uppercase tracking-[0.2em] transition-all duration-500 whitespace-nowrap border ${
                  categoryFilter === cat 
                  ? 'bg-brand-wood text-white border-brand-wood shadow-[0_0_30px_rgba(142,90,60,0.5)] scale-110' 
                  : 'bg-white/5 text-white border-white/10 hover:border-brand-wood/50 hover:text-brand-wood'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-12">
          {filteredProducts.map((p, i) => {
            const totalStock = (Number(p.stock_vitrina) || 0) + (Number(p.stock_bodega) || 0);
            return (
              <div 
                key={p.id} 
                className={`card-rh p-4 md:p-6 group animate-slide-up stagger-${Math.min((i % 6) + 1, 6)}`}
              >
                <div 
                  onClick={() => setSelectedProduct(p)}
                  className="image-rh-container aspect-[3/4] mb-4 md:mb-8 cursor-pointer"
                >
                  <img src={p.image || 'https://via.placeholder.com/400'} className="image-rh w-full h-full object-cover opacity-90 group-hover:opacity-100" alt={p.name} />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-4 md:p-6">
                     <button 
                        onClick={(e) => { e.stopPropagation(); addToCart(p); }}
                        className="w-full bg-brand-wood text-white py-3 md:py-4 font-black uppercase tracking-[0.2em] text-[8px] md:text-[10px] hover:bg-white hover:text-brand-black transition-all shadow-xl active:scale-95"
                      >
                        Añadir
                      </button>
                  </div>

                  {totalStock === 0 && (
                    <div className="absolute inset-0 bg-brand-black/80 flex items-center justify-center backdrop-blur-md">
                      <span className="text-white text-[7px] md:text-[10px] font-black uppercase tracking-[0.5em] border border-white/20 px-3 md:px-6 py-1.5 md:py-3">Agotado</span>
                    </div>
                  )}
                  {isWholesale && (
                    <div className="absolute top-0 left-0 bg-brand-wood text-white text-[6px] md:text-[8px] font-black px-3 py-1.5 uppercase tracking-widest shadow-lg">
                      Mayorista
                    </div>
                  )}
                </div>

                <div className="text-left" onClick={() => setSelectedProduct(p)}>
                  <span className="text-[9px] md:text-[11px] font-bold text-brand-wood uppercase tracking-[0.4em] mb-2 md:mb-3 block">{p.category}</span>
                  <h3 className="text-sm md:text-xl font-sans text-white font-bold group-hover:text-brand-wood transition-colors duration-300 line-clamp-2 leading-tight">{p.name}</h3>
                  <div className="flex items-center justify-between mt-3 md:mt-5">
                    <div className="flex flex-col">
                      {isWholesale ? (
                        <>
                          <span className="text-white/30 text-[9px] md:text-[11px] line-through font-medium mb-1 tracking-wider">${formatPrice(p.price)}</span>
                          <span className="text-brand-wood font-black text-lg md:text-2xl">${formatPrice(p.wholesale_price || p.price)}</span>
                        </>
                      ) : (
                        <span className="text-white font-black text-lg md:text-2xl">${formatPrice(p.price)}</span>
                      )}
                    </div>
                    <button 
                      onClick={(e) => { e.stopPropagation(); addToCart(p); }}
                      className="p-3 md:p-4 bg-white/5 text-white hover:bg-brand-wood hover:text-white transition-all sm:hidden border border-white/10"
                    >
                      <Icons.Plus size={18} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* Shopping Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[400] animate-fade">
          <div className="absolute inset-0 bg-brand-navy/40 backdrop-blur-sm" onClick={() => setIsCartOpen(false)} />
          <div className="absolute right-0 top-0 h-full w-full max-w-md bg-brand-black/95 backdrop-blur-2xl shadow-2xl animate-slide-left flex flex-col border-l border-white/5">
            <div className="p-8 border-b border-white/5 flex items-center justify-between bg-brand-black text-white">
              <div className="flex items-center gap-3">
                <Icons.ShoppingCart size={24} className="text-brand-wood" />
                <div>
                  <h3 className="text-xl font-bold font-serif leading-none">Mi Carrito</h3>
                  <p className="text-[9px] uppercase tracking-widest text-brand-wood font-bold mt-1">RH Online</p>
                </div>
              </div>
              <button onClick={() => setIsCartOpen(false)} className="p-3 bg-white/5 rounded-full hover:bg-white/10 transition-all">
                <Icons.X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-30">
                  <Icons.ShoppingCart size={64} className="mb-4" />
                  <p className="font-serif italic text-lg text-brand-navy">Tu carrito está vacío</p>
                  <p className="text-[10px] uppercase tracking-widest mt-2">Agrega productos para comenzar</p>
                </div>
              ) : (
                cart.map(item => {
                  const itemPrice = isWholesale ? (item.wholesale_price || item.price) : item.price;
                  return (
                    <div key={item.id} className="flex gap-4 p-4 bg-brand-bg rounded-3xl border border-brand-navy/5 group animate-fade-in">
                      <img src={item.image || 'https://via.placeholder.com/100'} className="w-20 h-20 rounded-2xl object-cover border border-brand-navy/5" />
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-1">
                          <h4 className="font-bold text-brand-navy text-sm line-clamp-1">{item.name}</h4>
                          <button onClick={() => removeFromCart(item.id)} className="text-brand-navy/20 hover:text-red-500 transition-colors"><Icons.X size={14} /></button>
                        </div>
                        <p className="text-[8px] text-brand-gold font-bold uppercase tracking-widest mb-3">{item.category}</p>
                        <div className="flex justify-between items-center">
                          <div className="flex items-center bg-white rounded-full border border-brand-navy/10 px-2 py-1">
                            <button onClick={() => updateCartQuantity(item.id, -1)} className="p-1 hover:text-brand-gold transition-colors"><Icons.Minus size={12} /></button>
                            <span className="px-3 text-xs font-bold text-brand-navy">{item.quantity}</span>
                            <button onClick={() => updateCartQuantity(item.id, 1)} className="p-1 hover:text-brand-gold transition-colors"><Icons.Plus size={12} /></button>
                          </div>
                          <span className="font-bold text-brand-navy text-sm">${formatPrice(itemPrice * item.quantity)}</span>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-8 border-t border-brand-black/5 bg-brand-bg/50">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-black/30">Total a Pagar</span>
                  <div className="text-right">
                    <span className="block text-3xl font-black text-brand-black leading-none">${formatPrice(cartTotal)}</span>
                    <span className="text-[8px] text-brand-wood font-bold uppercase tracking-widest mt-2 block">Iva incluido / Envió gratis</span>
                  </div>
                </div>
                <button 
                  onClick={() => setShowCheckout(true)}
                  className="w-full bg-brand-black text-white py-6 rounded-2xl font-bold uppercase tracking-[0.3em] text-[11px] shadow-2xl hover:bg-brand-wood transition-all flex items-center justify-center gap-3 active:scale-95"
                >
                  Continuar al Pago <Icons.Check size={16} />
                </button>
                <button 
                  onClick={clearCart}
                  className="w-full mt-4 py-2 text-[9px] text-brand-black/20 uppercase font-bold tracking-widest hover:text-red-500 transition-colors"
                >
                  Vaciar Carrito
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Checkout Form Modal */}
      {showCheckout && (
        <div className="fixed inset-0 z-[500] animate-fade flex items-center justify-center p-4 bg-brand-black/98 backdrop-blur-2xl">
           <div className="bg-brand-gray/90 backdrop-blur-md rounded-[3rem] w-full max-w-lg p-10 md:p-12 relative shadow-2xl animate-scale-in border border-white/10">
              <button onClick={() => setShowCheckout(false)} className="absolute top-8 right-8 text-white/20 hover:text-white transition-all">
                <Icons.X size={20} />
              </button>
              
              <div className="text-center mb-10">
                <h3 className="text-2xl font-serif font-bold text-white mb-2">Información de Envío</h3>
                <p className="text-[9px] text-brand-wood font-bold uppercase tracking-widest">Completa tus datos para el despacho</p>
              </div>

              <form onSubmit={handleCheckoutSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[9px] font-bold text-white/40 uppercase tracking-widest ml-4">Nombre Completo</label>
                  <input required className="w-full p-5 bg-brand-black/40 rounded-2xl border border-white/5 outline-none font-bold text-white focus:border-brand-wood transition-all" value={customerData.name} onChange={e => setCustomerData({...customerData, name: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] font-bold text-white/40 uppercase tracking-widest ml-4">Teléfono / WhatsApp</label>
                  <input required type="tel" className="w-full p-5 bg-brand-black/40 rounded-2xl border border-white/5 outline-none font-bold text-white focus:border-brand-wood transition-all" value={customerData.phone} onChange={e => setCustomerData({...customerData, phone: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] font-bold text-white/40 uppercase tracking-widest ml-4">Dirección de Envío</label>
                  <input required className="w-full p-5 bg-brand-black/40 rounded-2xl border border-white/5 outline-none font-bold text-white focus:border-brand-wood transition-all" value={customerData.address} onChange={e => setCustomerData({...customerData, address: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] font-bold text-white/40 uppercase tracking-widest ml-4">Ciudad / Departamento</label>
                  <input required className="w-full p-5 bg-brand-black/40 rounded-2xl border border-white/5 outline-none font-bold text-white focus:border-brand-wood transition-all" value={customerData.city} onChange={e => setCustomerData({...customerData, city: e.target.value})} />
                </div>

                <button type="submit" className="w-full bg-brand-wood text-white py-6 rounded-2xl font-bold uppercase tracking-[0.3em] text-[11px] shadow-2xl hover:bg-white hover:text-brand-black transition-all mt-6 active:scale-95">
                  Finalizar Pedido • ${formatPrice(cartTotal)}
                </button>
              </form>
           </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-brand-black py-20 md:py-32 px-6 text-center pattern-lines border-t border-white/5">
        <div className="relative z-10">
          <img src={LOGO_URL} className="w-20 h-20 md:w-24 md:h-24 rounded-full object-cover mx-auto mb-8 md:mb-10 border border-brand-wood/20" alt="Logo" />
          <h3 className="text-4xl md:text-6xl font-serif text-white mb-6 tracking-tighter font-black uppercase">RH</h3>
          <p className="text-[10px] md:text-sm uppercase tracking-[1em] text-brand-wood font-black mb-12 md:mb-16">Zarzal Valle, Colombia</p>
          <div className="text-white/20 text-[8px] md:text-[9px] font-bold uppercase tracking-[1em] border-t border-white/5 pt-12">
            © 2026 RH ROPA Y ACCESORIOS
          </div>
        </div>
      </footer>

      {/* Wholesale Code Modal */}
      {showWholesaleModal && (
        <div className="fixed inset-0 bg-brand-black/95 backdrop-blur-2xl z-[300] flex items-center justify-center p-4 animate-fade">
          <div className="bg-brand-gray/90 backdrop-blur-md rounded-[2.5rem] p-8 md:p-12 w-full max-w-md shadow-2xl border border-white/10 animate-scale-in text-center">
            <h3 className="text-xl md:text-2xl font-serif font-bold text-white mb-2">Modo Mayorista</h3>
            <p className="text-white/40 text-xs md:text-sm mb-8 leading-relaxed">Ingresa tu código de cliente exclusivo para activar la tarifa de precios especiales.</p>
            <form onSubmit={confirmWholesale}>
              <input 
                autoFocus
                type="text" 
                placeholder="CÓDIGO" 
                className="w-full bg-brand-black/40 border border-white/10 p-5 rounded-2xl mb-6 text-center font-bold tracking-widest focus:border-brand-wood outline-none uppercase text-lg text-white"
                value={wholesaleCode}
                onChange={(e) => setWholesaleCode(e.target.value)}
              />
              <div className="flex gap-3">
                <button type="button" onClick={() => setShowWholesaleModal(false)} className="flex-1 py-4 text-white/40 font-bold uppercase tracking-widest text-[9px]">Cerrar</button>
                <button type="submit" className="flex-1 bg-brand-wood text-white py-4 rounded-xl font-bold uppercase tracking-widest text-[9px] hover:bg-white hover:text-brand-black transition-all shadow-lg">Validar</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-brand-black/98 backdrop-blur-2xl z-[200] flex items-center justify-center p-4 md:p-8 animate-fade">
          <div className="bg-brand-gray/95 backdrop-blur-md rounded-[2rem] md:rounded-[3rem] w-full max-w-4xl max-h-[90vh] overflow-y-auto relative shadow-2xl border border-white/5">
            <button onClick={() => setSelectedProduct(null)} className="absolute top-4 right-4 md:top-8 md:right-8 z-10 bg-brand-black/40 text-white p-2.5 md:p-4 rounded-full hover:bg-brand-wood hover:text-white transition-all shadow-md backdrop-blur-md">
              <Icons.X size={18} />
            </button>

            <div className="flex flex-col md:flex-row">
              <div className="w-full md:w-[45%] bg-brand-black/20 md:sticky md:top-0">
                <img src={selectedProduct.image || 'https://via.placeholder.com/600'} className="w-full h-[35vh] md:h-full object-cover opacity-90" alt={selectedProduct.name} />
              </div>

              <div className="flex-1 p-6 md:p-12 lg:p-16 flex flex-col justify-center">
                <span className="inline-block text-brand-wood text-[7px] md:text-[10px] font-bold uppercase tracking-[0.4em] mb-2 md:mb-6">Colección Exclusiva {isWholesale && '• MAYORISTA'}</span>
                <h2 className="text-2xl md:text-5xl font-serif font-bold mb-2 md:mb-6 text-white leading-tight">{selectedProduct.name}</h2>
                
                <div className="mb-4 md:mb-8">
                  {isWholesale ? (
                    <div className="flex flex-col">
                      <span className="text-white/20 text-sm md:text-xl line-through font-light mb-0.5">P. Normal: ${formatPrice(selectedProduct.price)}</span>
                      <span className="text-3xl md:text-6xl font-black text-brand-wood">${formatPrice(selectedProduct.wholesale_price || selectedProduct.price)}</span>
                    </div>
                  ) : (
                    <span className="text-3xl md:text-6xl font-light text-white block">${formatPrice(selectedProduct.price)}</span>
                  )}
                </div>
                
                <p className="text-white/50 text-sm md:text-lg font-light leading-relaxed italic mb-6 md:mb-12 line-clamp-3 md:line-clamp-none">
                  {selectedProduct.description || 'Una pieza atemporal diseñada para quienes valoran la distinción y la exclusividad en cada detalle.'}
                </p>

                <div className="flex flex-col sm:flex-row gap-2 md:gap-4">
                  <button 
                    onClick={() => { addToCart(selectedProduct); setSelectedProduct(null); setIsCartOpen(true); }}
                    className="flex-1 bg-brand-wood text-white hover:bg-white hover:text-brand-black transition-colors py-4 md:py-6 rounded-xl md:rounded-2xl font-bold uppercase tracking-[0.2em] text-[9px] md:text-[11px] shadow-lg flex items-center justify-center gap-2"
                  >
                    <Icons.ShoppingBag size={18} /> Añadir al Carrito
                  </button>
                  <button className="flex-1 border border-white/10 hover:border-brand-wood text-white hover:text-brand-wood transition-all py-4 md:py-6 rounded-xl md:rounded-2xl font-bold uppercase tracking-[0.2em] text-[9px] md:text-[11px] hidden md:block">
                    <Icons.WhatsApp size={18} /> Consultar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
