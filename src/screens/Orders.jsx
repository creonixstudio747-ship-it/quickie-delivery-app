import { useState } from 'react';
import { ChevronLeft, Bell, Bike, Home, GitBranch, CreditCard, UserCircle2, CheckCircle2, Navigation, AlertCircle, Wallet } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useOrders } from '../context/OrderContext';

export default function Orders() {
  const [isActive, setIsActive] = useState(true);
  const [activeTab, setActiveTab] = useState('Active');
  
  const { orders, acceptOrder, rejectOrder, markDelivered } = useOrders();
  const navigate = useNavigate();

  const tabs = ['Active', 'Pending', 'Delivered', 'Cancel', 'Total order'];

  const renderActiveOrders = () => {
    const activeOrders = orders.filter(o => o.status === 'Active');
    if (activeOrders.length === 0) {
      return <div style={{ textAlign: 'center', marginTop: '40px', color: 'var(--text-secondary)' }}>Waiting for new orders...</div>;
    }

    return (
      <>
        {activeOrders.map(order => (
          <div key={order.id} style={{ 
            padding: '16px', borderRadius: '16px', 
            border: '1px solid var(--accent-cyan)',
            boxShadow: '0 0 15px rgba(0, 242, 255, 0.15), inset 0 0 10px rgba(0, 242, 255, 0.05)',
            backgroundColor: 'rgba(13, 13, 18, 0.6)', backdropFilter: 'blur(10px)',
            marginBottom: '16px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <div style={{ width: '45px', height: '45px', borderRadius: '50%', overflow: 'hidden', border: '2px solid rgba(0, 242, 255, 0.3)' }}>
                <img src={order.avatar} alt={order.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', letterSpacing: '0.5px', marginBottom: '2px' }}>ACTIVE ORDER <span style={{ color: 'var(--accent-cyan)' }}>{order.id}</span></div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <span style={{ fontSize: '1.1rem', fontWeight: '600' }}>{order.name}</span>
                  <span style={{ fontSize: '0.85rem', fontWeight: '700' }}>{order.distance}</span>
                  <Bike size={16} color="var(--accent-cyan)" />
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '200px' }}>
                  {order.address}
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'center' }}>
                <div style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>Delivery time</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ fontSize: '0.9rem', fontWeight: '700' }}>{order.time}</div>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#4CAF50' }}></div>
                </div>
              </div>
            </div>
            
            {/* Holographic Buttons */}
            <div style={{ display: 'flex', gap: '12px' }}>
              <div onClick={() => rejectOrder(order.id)} style={{
                flex: 1, padding: '12px', textAlign: 'center', borderRadius: '10px', cursor: 'pointer',
                border: '1px solid rgba(244,67,54,0.5)', background: 'rgba(244,67,54,0.1)',
                color: '#f44336', fontWeight: 'bold', fontSize: '0.9rem',
                boxShadow: '0 0 10px rgba(244,67,54,0.2), inset 0 0 5px rgba(244,67,54,0.1)',
                transition: 'all 0.2s ease'
              }}>REJECT</div>
              <div onClick={() => acceptOrder(order.id)} style={{
                flex: 1, padding: '12px', textAlign: 'center', borderRadius: '10px', cursor: 'pointer',
                border: '1px solid rgba(76,175,80,0.5)', background: 'rgba(76,175,80,0.1)',
                color: '#4CAF50', fontWeight: 'bold', fontSize: '0.9rem',
                boxShadow: '0 0 10px rgba(76,175,80,0.2), inset 0 0 5px rgba(76,175,80,0.1)',
                transition: 'all 0.2s ease'
              }}>ACCEPT</div>
            </div>
          </div>
        ))}
        {activeOrders.length > 0 && (
          <div style={{ textAlign: 'center', marginTop: '20px', color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.5' }}>
            There are {activeOrders.length} orders<br />are active !
          </div>
        )}
      </>
    );
  };

  const renderPendingOrders = () => {
    const pendingOrders = orders.filter(o => o.status === 'Pending');
    if (pendingOrders.length === 0) return <div style={{ textAlign: 'center', marginTop: '40px', color: 'var(--text-secondary)' }}>No orders in progress.</div>;

    return pendingOrders.map(order => (
      <div key={order.id} style={{ 
        padding: '16px', borderRadius: '16px', 
        border: '1px solid rgba(255,152,0,0.5)',
        boxShadow: '0 0 15px rgba(255,152,0,0.1)',
        backgroundColor: 'rgba(13, 13, 18, 0.6)', backdropFilter: 'blur(10px)',
        marginBottom: '16px'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '45px', height: '45px', borderRadius: '50%', overflow: 'hidden', border: '2px solid rgba(255,152,0, 0.5)' }}>
                <img src={order.avatar} alt={order.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div>
                <div style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', letterSpacing: '0.5px', marginBottom: '2px' }}>IN PROGRESS <span style={{ color: 'var(--accent-orange)' }}>{order.id}</span></div>
                <div style={{ fontSize: '1.1rem', fontWeight: '600' }}>{order.name}</div>
              </div>
          </div>
          <div style={{ padding: '8px', borderRadius: '50%', background: 'rgba(0, 242, 255, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(0, 242, 255, 0.4)', color: 'var(--accent-cyan)' }}>
             <Navigation size={20} />
          </div>
        </div>

        {/* Glassy Mark Delivered Button */}
        <div onClick={() => markDelivered(order.id)} style={{
          width: '100%', padding: '14px', borderRadius: '12px', textAlign: 'center', cursor: 'pointer',
          background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,0.1)',
          color: 'white', fontWeight: '600', letterSpacing: '1px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.3)',
          display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px'
        }}>
          Mark as Delivered <ChevronLeft style={{ transform: 'rotate(180deg)' }} size={16} />
        </div>
      </div>
    ));
  };

  const renderDeliveredOrders = () => {
    const deliveredOrders = orders.filter(o => o.status === 'Delivered');
    if (deliveredOrders.length === 0) return <div style={{ textAlign: 'center', marginTop: '40px', color: 'var(--text-secondary)' }}>No orders completed yet.</div>;

    return deliveredOrders.map(order => (
      <div key={order.id} style={{ 
        padding: '16px', borderRadius: '16px', 
        border: '1px solid rgba(76,175,80,0.3)',
        backgroundColor: 'rgba(76,175,80,0.05)',
        marginBottom: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <CheckCircle2 size={24} color="#4CAF50" />
          <div>
            <div style={{ fontSize: '1rem', fontWeight: '600', color: 'white' }}>{order.name}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{order.id}</div>
          </div>
        </div>
        <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 'bold' }}>{order.time}</div>
      </div>
    ));
  };

  const renderCancelOrders = () => {
    const canceledOrders = orders.filter(o => o.status === 'Cancel');
    if (canceledOrders.length === 0) return <div style={{ textAlign: 'center', marginTop: '40px', color: 'var(--text-secondary)' }}>No canceled orders.</div>;

    return canceledOrders.map(order => (
       <div key={order.id} style={{ 
        padding: '16px', borderRadius: '16px', 
        border: '1px solid rgba(244,67,54,0.3)',
        backgroundColor: 'rgba(244,67,54,0.05)',
        marginBottom: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <AlertCircle size={24} color="#f44336" />
          <div>
            <div style={{ fontSize: '1rem', fontWeight: '600', color: 'white' }}>{order.name}</div>
            <div style={{ fontSize: '0.75rem', color: '#f44336' }}>{order.reason}</div>
          </div>
        </div>
        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{order.id}</div>
      </div>
    ));
  };

  const renderTotalOrders = () => {
    const deliveredOrders = orders.filter(o => o.status === 'Delivered');
    const totalEarnings = deliveredOrders.reduce((sum, order) => sum + order.payout, 0);

    return (
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: '20px' }}>
        <div style={{ textAlign: 'center', padding: '20px', background: 'rgba(255,255,255,0.02)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
          <Wallet size={32} color="#4CAF50" style={{ marginBottom: '10px' }} />
          <div style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>Today's Total</div>
          <div style={{ fontSize: '2.5rem', fontWeight: '800', color: 'white' }}>{deliveredOrders.length} <span style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', fontWeight: 'normal' }}>Orders</span></div>
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {deliveredOrders.map(order => (
            <div key={order.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Order {order.id}</span>
              <span style={{ fontSize: '1rem', fontWeight: '700', color: '#4CAF50', textShadow: '0 0 10px rgba(76,175,80,0.5)' }}>₹ {order.payout.toFixed(2)}</span>
            </div>
          ))}
          {deliveredOrders.length === 0 && <div style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '20px' }}>No earnings yet today.</div>}
        </div>

        <div style={{ padding: '20px', background: 'rgba(76,175,80,0.1)', borderRadius: '16px', border: '1px solid rgba(76,175,80,0.3)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '1.2rem', fontWeight: '600' }}>Total Payout:</span>
          <span style={{ fontSize: '1.5rem', fontWeight: '800', color: '#4CAF50' }}>₹ {totalEarnings.toFixed(2)}</span>
        </div>
      </div>
    );
  };

  const renderContent = () => {
    switch(activeTab) {
      case 'Active': return renderActiveOrders();
      case 'Pending': return renderPendingOrders();
      case 'Delivered': return renderDeliveredOrders();
      case 'Cancel': return renderCancelOrders();
      case 'Total order': return renderTotalOrders();
      default: return renderActiveOrders();
    }
  };

  return (
    <div className="page-container fade-in" style={{ padding: '20px', paddingBottom: '100px', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div onClick={() => navigate(-1)} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
            <ChevronLeft size={28} color="var(--accent-orange)" />
          </div>
          <h1 style={{ fontSize: '1.4rem', margin: 0, fontWeight: '700' }}>Active order</h1>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div 
            onClick={() => setIsActive(!isActive)}
            style={{
              width: '50px', height: '26px', 
              borderRadius: '13px', 
              background: isActive ? '#4CAF50' : 'rgba(255, 255, 255, 0.1)',
              position: 'relative',
              cursor: 'pointer',
              transition: 'background 0.3s ease',
            }}
          >
            <div style={{
              position: 'absolute', top: '2px', left: isActive ? '26px' : '2px',
              width: '22px', height: '22px', borderRadius: '50%', background: '#FFFFFF',
              transition: 'all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
              boxShadow: '0 2px 4px rgba(0,0,0,0.3)'
            }} />
          </div>

          <div onClick={() => navigate('/notifications')} style={{ position: 'relative', cursor: 'pointer' }}>
            <Bell size={24} color="var(--accent-orange)" fill="var(--accent-orange)" />
            <div style={{ position: 'absolute', top: '-2px', right: '-2px', width: '10px', height: '10px', backgroundColor: 'white', borderRadius: '50%', border: '2px solid #0D0D12' }}></div>
          </div>
        </div>
      </div>

      {/* Tab Bar */}
      <div style={{ display: 'flex', overflowX: 'auto', gap: '20px', marginBottom: '25px', paddingBottom: '10px', borderBottom: '1px solid rgba(255,255,255,0.05)', msOverflowStyle: 'none', scrollbarWidth: 'none' }} className="hide-scrollbar">
        {tabs.map((tab) => (
          <div key={tab} onClick={() => setActiveTab(tab)} style={{ 
            fontSize: '1rem', fontWeight: activeTab === tab ? '600' : '400',
            color: activeTab === tab ? 'var(--accent-cyan)' : 'var(--text-secondary)',
            whiteSpace: 'nowrap', position: 'relative', cursor: 'pointer', transition: 'color 0.2s'
          }}>
            {tab}
            {activeTab === tab && (
              <div style={{ position: 'absolute', bottom: '-11px', left: 0, width: '100%', height: '2px', backgroundColor: 'var(--accent-cyan)' }} />
            )}
          </div>
        ))}
      </div>

      {/* Dynamic Content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {renderContent()}
      </div>

      {/* Bottom Navigation */}
      <div style={{
        position: 'fixed', bottom: '0', left: '0', right: '0',
        height: '80px', backgroundColor: 'rgba(13, 13, 18, 0.95)',
        borderTop: '1px solid var(--glass-border)',
        display: 'flex', justifyContent: 'space-around', alignItems: 'center',
        padding: '0 10px', maxWidth: '480px', margin: '0 auto', zIndex: 100
      }}>
        <div onClick={() => navigate('/dashboard')} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', opacity: 0.5, cursor: 'pointer' }}>
          <Home size={24} color="white" />
          <span style={{ fontSize: '0.65rem', color: 'white', fontWeight: 'bold' }}>HOME</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
          <div style={{ padding: '6px', backgroundColor: 'var(--accent-cyan)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 10px rgba(0, 242, 255, 0.5)' }}>
            <GitBranch size={22} color="#0D0D12" strokeWidth={2.5} />
          </div>
          <span style={{ fontSize: '0.65rem', color: 'var(--accent-cyan)', fontWeight: 'bold' }}>ORDERS</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', opacity: 0.5, cursor: 'pointer' }}>
          <CreditCard size={24} color="white" />
          <span style={{ fontSize: '0.65rem', color: 'white' }}>CREDITS</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', opacity: 0.5, cursor: 'pointer' }}>
          <UserCircle2 size={24} color="white" />
          <span style={{ fontSize: '0.65rem', color: 'white' }}>PROFILE</span>
        </div>
      </div>
      
      <style>{`
        .hide-scrollbar::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
}
