import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

export const CartDrawer = () => {
  const { 
    cartItems, 
    isCartOpen, 
    setIsCartOpen, 
    updateQuantity, 
    removeFromCart, 
    cartTotal, 
    clearCart 
  } = useCart();
  
  const { user, token } = useAuth();
  
  const [checkoutStep, setCheckoutStep] = useState('cart'); // 'cart', 'checkout', 'success'
  const [orderInfo, setOrderInfo] = useState({
    name: user ? user.username : '',
    email: user ? user.email : '',
    diningType: 'dine-in', // 'dine-in' or 'takeaway'
    tableNumber: '',
    address: '',
  });
  
  const [placing, setPlacing] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);
  const [error, setError] = useState(null);

  // Sync user state if they log in after cart is open
  React.useEffect(() => {
    if (user) {
      setOrderInfo(prev => ({
        ...prev,
        name: user.username,
        email: user.email
      }));
    }
  }, [user]);

  if (!isCartOpen) return null;

  const handleCheckoutSubmit = async (e) => {
    e.preventDefault();
    setPlacing(true);
    setError(null);

    const orderPayload = {
      customer_name: orderInfo.name,
      email: orderInfo.email,
      items: cartItems.map(item => ({
        product_id: item._id,
        name: item.name,
        quantity: item.quantity,
        price: item.price
      })),
      total_amount: cartTotal,
      dining_type: orderInfo.diningType,
      table_number: orderInfo.diningType === 'dine-in' ? orderInfo.tableNumber : null,
      delivery_address: orderInfo.diningType === 'takeaway' ? orderInfo.address : null,
    };

    try {
      const data = await api.placeOrder(orderPayload, token);
      setPlacedOrder(data.order);
      setCheckoutStep('success');
      clearCart();
    } catch (err) {
      console.error("Order submission failed:", err);
      setError(err.message || "Failed to submit order. Please try again.");
    } finally {
      setPlacing(false);
    }
  };

  const handleClose = () => {
    setIsCartOpen(false);
    // Reset steps on close if succeeded
    if (checkoutStep === 'success') {
      setCheckoutStep('cart');
      setPlacedOrder(null);
    }
  };

  return (
    <div style={styles.overlay} onClick={handleClose}>
      <div style={styles.drawer} onClick={(e) => e.stopPropagation()}>
        
        {/* Drawer Header */}
        <div style={styles.header}>
          <div style={styles.headerTitle}>
            <ShoppingBag size={20} color="var(--text-primary)" />
            <span style={styles.headerText}>
              {checkoutStep === 'cart' && 'Your Cart'}
              {checkoutStep === 'checkout' && 'Checkout details'}
              {checkoutStep === 'success' && 'Order Placed!'}
            </span>
          </div>
          <button style={styles.closeBtn} onClick={handleClose} aria-label="Close cart">
            <X size={20} color="var(--text-primary)" />
          </button>
        </div>

        {/* Step 1: Cart Items List */}
        {checkoutStep === 'cart' && (
          <div style={styles.body}>
            {cartItems.length === 0 ? (
              <div style={styles.emptyContainer}>
                <ShoppingBag size={48} color="var(--text-secondary)" style={{ opacity: 0.3 }} />
                <p style={styles.emptyText}>Your cart is currently empty.</p>
                <button style={styles.continueShopping} onClick={handleClose}>
                  Start Ordering
                </button>
              </div>
            ) : (
              <>
                <div style={styles.itemsList}>
                  {cartItems.map((item) => (
                    <div key={item._id} style={styles.cartItem}>
                      <img src={item.image} alt={item.name} style={styles.itemImg} />
                      <div style={styles.itemMeta}>
                        <h4 style={styles.itemName}>{item.name}</h4>
                        <span style={styles.itemPrice}>₹{item.price.toFixed(2)}</span>
                        
                        {/* Quantity Controls */}
                        <div style={styles.qtyRow}>
                          <button style={styles.qtyBtn} onClick={() => updateQuantity(item._id, -1)}>
                            <Minus size={12} />
                          </button>
                          <span style={styles.qtyVal}>{item.quantity}</span>
                          <button style={styles.qtyBtn} onClick={() => updateQuantity(item._id, 1)}>
                            <Plus size={12} />
                          </button>
                        </div>
                      </div>
                      <button style={styles.removeBtn} onClick={() => removeFromCart(item._id)} title="Remove item">
                        <Trash2 size={16} color="var(--text-secondary)" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Cart Summary & CTA */}
                <div style={styles.summaryBox}>
                  <div style={styles.summaryRow}>
                    <span>Subtotal</span>
                    <span style={styles.boldText}>₹{cartTotal.toFixed(2)}</span>
                  </div>
                  <div style={styles.summaryRow}>
                    <span>Estimated Tax</span>
                    <span>₹0.00</span>
                  </div>
                  <div style={{ ...styles.summaryRow, borderTop: '1px solid rgba(74, 53, 37, 0.08)', paddingTop: '16px', marginTop: '8px' }}>
                    <span style={styles.totalLabel}>Total</span>
                    <span style={styles.totalPrice}>₹{cartTotal.toFixed(2)}</span>
                  </div>

                  <button style={styles.checkoutBtn} onClick={() => setCheckoutStep('checkout')}>
                    CHECKOUT <ArrowRight size={16} />
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {/* Step 2: Checkout Form */}
        {checkoutStep === 'checkout' && (
          <div style={styles.body}>
            <form onSubmit={handleCheckoutSubmit} style={styles.checkoutForm}>
              <h3 style={styles.formSectionTitle}>Customer Information</h3>
              
              <div style={styles.inputBlock}>
                <label style={styles.label}>Name</label>
                <input 
                  type="text" 
                  placeholder="Enter full name" 
                  required 
                  value={orderInfo.name}
                  onChange={(e) => setOrderInfo({ ...orderInfo, name: e.target.value })}
                />
              </div>

              <div style={styles.inputBlock}>
                <label style={styles.label}>Email Address</label>
                <input 
                  type="email" 
                  placeholder="Enter email address" 
                  required 
                  value={orderInfo.email}
                  onChange={(e) => setOrderInfo({ ...orderInfo, email: e.target.value })}
                />
              </div>

              <h3 style={styles.formSectionTitle}>Dining Options</h3>
              <div style={styles.diningSelect}>
                <button 
                  type="button"
                  style={orderInfo.diningType === 'dine-in' ? styles.diningTabActive : styles.diningTab}
                  onClick={() => setOrderInfo({ ...orderInfo, diningType: 'dine-in' })}
                >
                  Dine In
                </button>
                <button 
                  type="button"
                  style={orderInfo.diningType === 'takeaway' ? styles.diningTabActive : styles.diningTab}
                  onClick={() => setOrderInfo({ ...orderInfo, diningType: 'takeaway' })}
                >
                  Takeaway
                </button>
              </div>

              {orderInfo.diningType === 'dine-in' ? (
                <div style={styles.inputBlock}>
                  <label style={styles.label}>Table Number</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Table 4" 
                    required 
                    value={orderInfo.tableNumber}
                    onChange={(e) => setOrderInfo({ ...orderInfo, tableNumber: e.target.value })}
                  />
                </div>
              ) : (
                <div style={styles.inputBlock}>
                  <label style={styles.label}>Delivery / Pickup Address</label>
                  <textarea 
                    placeholder="Enter delivery address or write 'Store Pickup'" 
                    required 
                    value={orderInfo.address}
                    onChange={(e) => setOrderInfo({ ...orderInfo, address: e.target.value })}
                    rows="2"
                  ></textarea>
                </div>
              )}

              {error && <p style={styles.formError}>{error}</p>}

              {/* Form Buttons */}
              <div style={styles.formActions}>
                <button type="button" style={styles.backBtn} onClick={() => setCheckoutStep('cart')}>
                  Back
                </button>
                <button type="submit" style={styles.submitOrderBtn} disabled={placing}>
                  {placing ? 'PLACING ORDER...' : `PLACE ORDER (₹${cartTotal.toFixed(2)})`}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Step 3: Success Confirmation */}
        {checkoutStep === 'success' && placedOrder && (
          <div style={styles.successBody}>
            <div style={styles.successIconWrapper}>
              <CheckCircle2 size={64} color="var(--accent-pink-dark)" />
            </div>
            
            <h3 style={styles.successTitle}>Order Confirmed!</h3>
            <p style={styles.successMessage}>
              Thank you for dining with Lattea, <strong>{placedOrder.customer_name}</strong>! 
              Your order has been recorded.
            </p>

            <div style={styles.receiptBox}>
              <div style={styles.receiptRow}>
                <span>Order ID</span>
                <span style={styles.receiptVal}>#{placedOrder._id ? placedOrder._id.substring(18) : 'Success'}</span>
              </div>
              <div style={styles.receiptRow}>
                <span>Status</span>
                <span style={styles.receiptBadge}>{placedOrder.order_status}</span>
              </div>
              <div style={styles.receiptRow}>
                <span>Total Paid</span>
                <span style={styles.receiptVal}>₹{placedOrder.total_amount.toFixed(2)}</span>
              </div>
              <div style={{ ...styles.receiptRow, flexDirection: 'column', alignItems: 'flex-start', border: 0, gap: '4px' }}>
                <span>Items:</span>
                <div style={styles.receiptItems}>
                  {placedOrder.items.map((it, idx) => (
                    <div key={idx} style={styles.receiptItem}>
                      • {it.name} x{it.quantity} (₹{(it.price * it.quantity).toFixed(2)})
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <button style={styles.doneBtn} onClick={handleClose}>
              CONTINUE BROWSING
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(74, 53, 37, 0.4)',
    backdropFilter: 'blur(4px)',
    zIndex: 1000,
    display: 'flex',
    justifyContent: 'flex-end',
  },
  drawer: {
    width: '100%',
    maxWidth: '440px',
    height: '100%',
    backgroundColor: 'var(--bg-primary)',
    boxShadow: '-10px 0 40px rgba(0,0,0,0.1)',
    display: 'flex',
    flexDirection: 'column',
    animation: 'slideLeft 0.4s cubic-bezier(0.25, 1, 0.5, 1) forwards',
  },
  header: {
    padding: '24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid rgba(74, 53, 37, 0.08)',
  },
  headerTitle: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  headerText: {
    fontFamily: 'var(--font-serif)',
    fontSize: '22px',
    fontWeight: '600',
    color: 'var(--text-primary)',
  },
  closeBtn: {
    padding: '8px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    ':hover': {
      backgroundColor: 'rgba(74, 53, 37, 0.05)',
    }
  },
  body: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    overflowY: 'auto',
    padding: '24px',
  },
  emptyContainer: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '16px',
    textAlign: 'center',
  },
  emptyText: {
    fontSize: '14px',
    color: 'var(--text-secondary)',
  },
  continueShopping: {
    backgroundColor: 'var(--text-primary)',
    color: 'var(--bg-primary)',
    padding: '12px 24px',
    borderRadius: '24px',
    fontSize: '13px',
    fontWeight: '500',
    marginTop: '8px',
  },
  itemsList: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    overflowY: 'auto',
    paddingBottom: '20px',
  },
  cartItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    borderBottom: '1px solid rgba(74, 53, 37, 0.04)',
    paddingBottom: '16px',
  },
  itemImg: {
    width: '70px',
    height: '70px',
    borderRadius: '12px',
    objectFit: 'cover',
    boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
  },
  itemMeta: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  itemName: {
    fontFamily: 'var(--font-serif)',
    fontSize: '16px',
    fontWeight: '600',
    color: 'var(--text-primary)',
  },
  itemPrice: {
    fontSize: '14px',
    fontWeight: '500',
    color: 'var(--text-secondary)',
  },
  qtyRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginTop: '6px',
  },
  qtyBtn: {
    border: '1px solid rgba(74, 53, 37, 0.15)',
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    backgroundColor: 'var(--white)',
    color: 'var(--text-primary)',
    transition: 'var(--transition-fast)',
    ':hover': {
      borderColor: 'var(--text-primary)',
    }
  },
  qtyVal: {
    fontSize: '13px',
    fontWeight: '600',
    color: 'var(--text-primary)',
  },
  removeBtn: {
    padding: '8px',
    borderRadius: '50%',
    cursor: 'pointer',
    ':hover': {
      backgroundColor: 'rgba(232, 197, 200, 0.1)',
    }
  },
  summaryBox: {
    borderTop: '1px solid rgba(74, 53, 37, 0.08)',
    paddingTop: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    marginTop: 'auto',
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '14px',
    color: 'var(--text-secondary)',
  },
  boldText: {
    fontWeight: '600',
    color: 'var(--text-primary)',
  },
  totalLabel: {
    fontSize: '16px',
    fontWeight: '600',
    color: 'var(--text-primary)',
  },
  totalPrice: {
    fontSize: '22px',
    fontWeight: 'bold',
    color: 'var(--text-primary)',
  },
  checkoutBtn: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    backgroundColor: 'var(--text-primary)',
    color: 'var(--bg-primary)',
    padding: '14px',
    borderRadius: '30px',
    fontWeight: '500',
    fontSize: '14px',
    letterSpacing: '0.05em',
    marginTop: '12px',
    cursor: 'pointer',
    transition: 'var(--transition-smooth)',
  },
  checkoutForm: {
    display: 'flex',
    flexDirection: 'column',
    gap: '18px',
  },
  formSectionTitle: {
    fontFamily: 'var(--font-serif)',
    fontSize: '18px',
    fontWeight: '600',
    borderBottom: '1px solid rgba(74, 53, 37, 0.06)',
    paddingBottom: '6px',
    marginTop: '10px',
  },
  inputBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  label: {
    fontSize: '12px',
    fontWeight: '600',
    color: 'var(--text-secondary)',
    letterSpacing: '0.02em',
  },
  diningSelect: {
    display: 'flex',
    gap: '12px',
  },
  diningTab: {
    flex: 1,
    padding: '12px',
    border: '1px solid rgba(74, 53, 37, 0.15)',
    borderRadius: '12px',
    textAlign: 'center',
    cursor: 'pointer',
    fontSize: '14px',
    color: 'var(--text-secondary)',
    transition: 'var(--transition-fast)',
  },
  diningTabActive: {
    flex: 1,
    padding: '12px',
    backgroundColor: 'var(--text-primary)',
    color: 'var(--bg-primary)',
    borderRadius: '12px',
    textAlign: 'center',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'var(--transition-fast)',
  },
  formActions: {
    display: 'flex',
    gap: '12px',
    marginTop: '16px',
  },
  backBtn: {
    padding: '14px 20px',
    border: '1px solid rgba(74, 53, 37, 0.15)',
    borderRadius: '30px',
    fontSize: '14px',
    cursor: 'pointer',
    color: 'var(--text-secondary)',
  },
  submitOrderBtn: {
    flex: 1,
    padding: '14px',
    backgroundColor: 'var(--text-primary)',
    color: 'var(--bg-primary)',
    borderRadius: '30px',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
  },
  formError: {
    color: '#D04848',
    fontSize: '13px',
    fontWeight: '500',
  },
  successBody: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '40px 24px',
    textAlign: 'center',
    overflowY: 'auto',
  },
  successIconWrapper: {
    marginBottom: '20px',
    animation: 'bounceIn 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards',
  },
  successTitle: {
    fontSize: '28px',
    fontFamily: 'var(--font-serif)',
    color: 'var(--text-primary)',
    marginBottom: '10px',
  },
  successMessage: {
    fontSize: '14px',
    color: 'var(--text-secondary)',
    lineHeight: '1.6',
    marginBottom: '24px',
  },
  receiptBox: {
    backgroundColor: 'var(--bg-secondary)',
    width: '100%',
    padding: '20px',
    borderRadius: '16px',
    border: '1px dashed rgba(74, 53, 37, 0.15)',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    marginBottom: '32px',
  },
  receiptRow: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '13px',
    color: 'var(--text-secondary)',
    borderBottom: '1px solid rgba(74, 53, 37, 0.05)',
    paddingBottom: '8px',
  },
  receiptVal: {
    fontWeight: '600',
    color: 'var(--text-primary)',
  },
  receiptBadge: {
    backgroundColor: '#E6EFE9',
    color: '#347047',
    padding: '2px 8px',
    borderRadius: '12px',
    fontSize: '11px',
    fontWeight: '600',
  },
  receiptItems: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    alignItems: 'flex-start',
    width: '100%',
    marginTop: '4px',
  },
  receiptItem: {
    fontSize: '12px',
    color: 'var(--text-secondary)',
  },
  doneBtn: {
    backgroundColor: 'var(--text-primary)',
    color: 'var(--bg-primary)',
    width: '100%',
    padding: '14px',
    borderRadius: '30px',
    fontSize: '13px',
    fontWeight: '500',
    letterSpacing: '0.05em',
    cursor: 'pointer',
  }
};

// Add CSS keyframe for slide-in drawer
const drawerAnimations = `
@keyframes slideLeft {
  from { transform: translateX(100%); }
  to { transform: translateX(0); }
}
@keyframes bounceIn {
  from { opacity: 0; transform: scale(0.3); }
  50% { opacity: 0.9; transform: scale(1.1); }
  80% { transform: scale(0.89); }
  to { opacity: 1; transform: scale(1); }
}
`;
if (typeof document !== 'undefined') {
  const styleEl = document.createElement('style');
  styleEl.innerHTML = drawerAnimations;
  document.head.appendChild(styleEl);
}
export default CartDrawer;
