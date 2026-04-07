import { useState } from 'react';
import { ChevronLeft, Phone, Navigation, Clock, CreditCard } from 'lucide-react';
import { useParams, useNavigate } from 'react-router-dom';
import { useOrders } from '../context/OrderContext';

export default function OrderDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { orders, acceptOrder, rejectOrder } = useOrders();
  const [isActive, setIsActive] = useState(true);

  // Re-add hashtag the param stripped out for routing
  const orderId = `#${id}`;
  const order = orders.find(o => o.id === orderId);

  if (!order) {
    return <div style={{ color: 'white', padding: '20px', textAlign: 'center' }}>Order not found or no longer active.</div>;
  }

  const handleAccept = () => {
    acceptOrder(orderId);
    navigate('/orders');
  };

  const handleReject = () => {
    rejectOrder(orderId);
    navigate('/orders');
  };

  return (
    <div className="page-container fade-in" style={{ backgroundColor: '#05050A', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* Header */}
      <div style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div onClick={() => navigate(-1)} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
            <ChevronLeft size={28} color="white" />
          </div>
          <h1 style={{ fontSize: '1.2rem', margin: 0, fontWeight: '700', color: 'white' }}>Active order detail</h1>
        </div>
        
        {/* Active Toggle Switch */}
        <div 
          onClick={() => setIsActive(!isActive)}
          style={{
            width: '46px', height: '24px', 
            borderRadius: '12px', 
            background: isActive ? '#4CAF50' : 'rgba(255, 255, 255, 0.1)',
            position: 'relative', cursor: 'pointer', transition: 'background 0.3s ease',
          }}
        >
          <div style={{
            position: 'absolute', top: '2px', left: isActive ? '24px' : '2px',
            width: '20px', height: '20px', borderRadius: '50%', background: '#FFFFFF',
            transition: 'all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)', boxShadow: '0 2px 4px rgba(0,0,0,0.3)'
          }} />
        </div>
      </div>

      <div style={{ flex: 1, padding: '0 20px', overflowY: 'auto', paddingBottom: '120px' }}>
        {/* Light Peach-Grey Card Overlay for readability */}
        <div style={{ 
          background: 'rgba(235, 225, 220, 0.08)', // Light Peach-Grey transparent tint over dark theme
          borderRadius: '20px', padding: '20px',
          border: '1px solid rgba(255,255,255,0.05)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
          display: 'flex', flexDirection: 'column', gap: '20px'
        }}>
          
          {/* Section 1: Customer & Restaurant Info */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <img src={order.avatar} alt="Profile" style={{ width: '50px', height: '50px', borderRadius: '50%', border: '2px solid var(--accent-cyan)' }} />
              <div>
                <div style={{ fontSize: '1.1rem', fontWeight: '700', color: 'white' }}>{order.name}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--accent-cyan)', letterSpacing: '0.5px' }}>ORDER {order.id}</div>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(0,0,0,0.3)', padding: '12px', borderRadius: '12px' }}>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Pickup Restaurant</div>
              <div style={{ fontSize: '0.95rem', fontWeight: '600', color: 'white' }}>Rominus Pizza & Burger</div>
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <div style={{ padding: '8px', borderRadius: '50%', background: 'rgba(0,242,255,0.1)', color: 'var(--accent-cyan)' }}><Phone size={18} /></div>
              <div style={{ padding: '8px', borderRadius: '50%', background: 'rgba(0,242,255,0.1)', color: 'var(--accent-cyan)' }}><Navigation size={18} /></div>
            </div>
          </div>

          {/* Section 2: Automated Itemized Billing */}
          <div style={{ borderTop: '1px dashed rgba(255,255,255,0.2)', paddingTop: '20px' }}>
            <h3 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '1px' }}>Order Summary</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '16px', color: '#E0E0E0', fontSize: '0.95rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>1x Pizza</span><span>₹ 180.00</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>1x Burger</span><span>₹ 120.00</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>1x French fries</span><span>₹ 40.00</span></div>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Delivery fees</span><span>₹ 20.00</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Platform fees</span><span>₹ 5.00</span></div>
            </div>

            <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', margin: '16px 0' }}></div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <span style={{ fontSize: '1.2rem', fontWeight: '700', color: 'white' }}>Total</span>
              <span style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--accent-cyan)', textShadow: '0 0 10px rgba(0,242,255,0.4)' }}>₹ 365.00</span>
            </div>

            {/* Time Estimates */}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', background: 'rgba(0,0,0,0.2)', padding: '12px', borderRadius: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Clock size={16} color="var(--accent-orange)" />
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)' }}>Pickup</span>
                  <span style={{ fontSize: '0.85rem', fontWeight: '600', color: 'white' }}>07:15 pm</span>
                </div>
              </div>
              <div style={{ width: '1px', background: 'rgba(255,255,255,0.1)' }}></div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Clock size={16} color="var(--accent-orange)" />
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)' }}>Delivery</span>
                  <span style={{ fontSize: '0.85rem', fontWeight: '600', color: 'white' }}>{order.time}</span>
                </div>
              </div>
            </div>

            {/* Payment Badge */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}>
              <CreditCard size={18} color="var(--text-secondary)" />
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Payment Mode: <span style={{ color: 'white', fontWeight: '600' }}>Debit Card</span></span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Buttons */}
      <div style={{ 
        position: 'fixed', bottom: 0, left: 0, right: 0, padding: '20px',
        background: 'linear-gradient(to top, #05050A 80%, transparent)',
        display: 'flex', gap: '16px'
      }}>
        <button onClick={handleReject} style={{
          flex: 1, padding: '16px', borderRadius: '12px', border: '1px solid rgba(244,67,54,0.6)', 
          background: 'rgba(244,67,54,0.05)', color: '#f44336', fontWeight: '700', fontSize: '1rem',
          boxShadow: '0 0 15px rgba(244,67,54,0.15)', cursor: 'pointer'
        }}>
          REJECT
        </button>
        <button onClick={handleAccept} style={{
          flex: 1, padding: '16px', borderRadius: '12px', border: 'none',
          background: 'var(--accent-orange)', color: '#05050A', fontWeight: '800', fontSize: '1rem',
          boxShadow: '0 0 20px rgba(255,87,34,0.4)', cursor: 'pointer'
        }}>
          ACCEPT
        </button>
      </div>
      
    </div>
  );
}
