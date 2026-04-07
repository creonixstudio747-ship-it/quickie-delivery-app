import { ChevronLeft, Bell, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useOrders } from '../context/OrderContext';

export default function Notifications() {
  const navigate = useNavigate();
  const { orders } = useOrders();

  // Find the first active order to show as a notification (mock logic)
  const activeOrder = orders.find(o => o.status === 'Active');

  return (
    <div className="page-container fade-in" style={{ backgroundColor: '#05050A', padding: '20px', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div onClick={() => navigate(-1)} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
            <ChevronLeft size={28} color="white" />
          </div>
          <h1 style={{ fontSize: '1.4rem', margin: 0, fontWeight: '700', color: 'white' }}>Notification</h1>
        </div>
        
        <div style={{ position: 'relative' }}>
          <Bell size={24} color="var(--accent-orange)" fill="var(--accent-orange)" style={{ filter: 'drop-shadow(0 0 8px rgba(255,87,34,0.6))' }} />
          <div style={{ position: 'absolute', top: '-2px', right: '-2px', width: '10px', height: '10px', backgroundColor: 'white', borderRadius: '50%', border: '2px solid #05050A' }}></div>
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1 }}>
        {activeOrder ? (
           <div 
            onClick={() => navigate(`/order/${activeOrder?.id.replace('#', '')}`)}
            style={{ 
              padding: '20px', borderRadius: '16px', cursor: 'pointer',
              border: '1px solid rgba(255,255,255,0.1)',
              background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(10px)',
              display: 'flex', flexDirection: 'column', gap: '16px'
           }}>
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
               <div style={{ fontSize: '0.9rem', color: 'var(--accent-cyan)', fontWeight: '600', letterSpacing: '1px' }}>NEW ORDER ALERT</div>
               <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Just now</div>
             </div>

             <div>
               <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>Pickup</div>
               <div style={{ fontSize: '1rem', fontWeight: '600', color: 'white' }}>Rominus Pizza & Burger</div>
             </div>

             <div>
               <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>Delivery</div>
               <div style={{ fontSize: '1rem', fontWeight: '600', color: 'white' }}>{activeOrder.address}</div>
             </div>

             <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '16px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', color: 'var(--accent-cyan)' }}>
               <span style={{ fontSize: '0.85rem', fontWeight: '600', letterSpacing: '0.5px' }}>Tap to View Details</span>
               <ChevronRight size={16} />
             </div>
           </div>
        ) : (
          <div style={{ textAlign: 'center', color: 'var(--text-secondary)', marginTop: '40px' }}>
            No new notifications.
          </div>
        )}
      </div>

    </div>
  );
}
