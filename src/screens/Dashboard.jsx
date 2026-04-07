import { useState } from 'react';
import { Bell, Zap, Clock, CheckCircle2, TrendingUp, Star, Wallet, XCircle, FileCheck2, Home, GitBranch, CreditCard, UserCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const [isActive, setIsActive] = useState(false);

  return (
    <div className="page-container fade-in" style={{ padding: '20px', paddingBottom: '90px' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1 className="brand-title" style={{ fontSize: '1.8rem', margin: 0, lineHeight: 1 }}>Quickie</h1>
        <Link to="/notifications" style={{ padding: '8px', position: 'relative', cursor: 'pointer', display: 'block' }}>
          <Bell size={24} color="var(--text-secondary)" />
          {/* Notification Dot */}
          <div style={{ position: 'absolute', top: '8px', right: '8px', width: '8px', height: '8px', backgroundColor: 'var(--accent-orange)', borderRadius: '50%' }}></div>
        </Link>
      </div>

      {/* Active Toggle Switch */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '10px', marginBottom: '30px' }}>
        <span style={{ fontSize: '0.8rem', fontWeight: 'bold', letterSpacing: '1px', color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
          {isActive ? 'ACTIVE' : 'DEACTIVE'}
        </span>
        <div 
          onClick={() => setIsActive(!isActive)}
          style={{
            width: '60px', height: '30px', 
            borderRadius: '15px', 
            background: isActive ? 'rgba(255, 255, 255, 0.2)' : 'rgba(255, 255, 255, 0.1)',
            position: 'relative',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
          }}
        >
          <div style={{
            position: 'absolute',
            top: '3px',
            left: isActive ? '33px' : '3px',
            width: '24px', height: '24px', borderRadius: '50%',
            background: '#FFFFFF',
            transition: 'all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
            boxShadow: '0 2px 5px rgba(0,0,0,0.5)'
          }} />
        </div>
      </div>

      {/* 2-Column Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        
        {/* ACTIVE ORDER */}
        <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Zap size={16} color="var(--accent-orange)" />
            <span style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-secondary)', letterSpacing: '1px' }}>ACTIVE ORDER</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '4px' }}>4,250 ft</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Order: Vishal M</div>
            </div>
            <div style={{ color: 'var(--accent-cyan)' }}>
              {/* Using Zap as a stand-in for the bike icon for now */}
              <Zap size={32} />
            </div>
          </div>
        </div>

        {/* PENDING ORDER */}
        <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Clock size={16} color="var(--accent-orange)" />
            <span style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-secondary)', letterSpacing: '1px' }}>PENDING ORDER</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '4px' }}>0</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Sai Restaurant</div>
            </div>
            <div style={{ color: 'var(--accent-orange)' }}>
              <CheckCircle2 size={32} /> 
            </div>
          </div>
        </div>

        {/* COMPLETED ORDER */}
        <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <CheckCircle2 size={16} color="#4CAF50" />
            <span style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-secondary)', letterSpacing: '1px' }}>COMPLETED ORDER</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flex: 1 }}>
            <div style={{ fontSize: '1.2rem', fontWeight: '700' }}>Flat 3</div>
            <div style={{ color: '#4CAF50' }}>
               <CheckCircle2 size={32} />
            </div>
          </div>
        </div>

        {/* TOTAL ORDER */}
        <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <TrendingUp size={16} color="var(--accent-orange)" />
            <span style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-secondary)', letterSpacing: '1px' }}>TOTAL ORDER</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flex: 1 }}>
            <div style={{ fontSize: '1.2rem', fontWeight: '700' }}>Total: 10</div>
            <div style={{ color: 'var(--accent-orange)' }}>
               <TrendingUp size={32} />
            </div>
          </div>
        </div>

        {/* REVIEW */}
        <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Star size={16} color="var(--text-secondary)" />
            <span style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-secondary)', letterSpacing: '1px' }}>REVIEW</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '8px' }}>Avg: 4.8 / 5</div>
              <div style={{ display: 'flex', gap: '2px', color: '#FFD700' }}>
                <Star size={14} fill="#FFD700" />
                <Star size={14} fill="#FFD700" />
                <Star size={14} fill="#FFD700" />
                <Star size={14} fill="#FFD700" />
                <Star size={14} fill="rgba(255,215,0,0.3)" />
              </div>
            </div>
            <div style={{ color: '#FFD700' }}>
               <Star size={32} />
            </div>
          </div>
        </div>

        {/* EARNING */}
        <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Wallet size={16} color="var(--accent-orange)" />
            <span style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-secondary)', letterSpacing: '1px' }}>EARNING</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '4px' }}>Today: ₹ 2,450</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Today: ₹ 2,450</div>
            </div>
            <div style={{ color: 'var(--accent-orange)' }}>
               <Wallet size={32} />
            </div>
          </div>
        </div>

        {/* CANCELLED ORDER */}
        <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <XCircle size={16} color="#f44336" />
            <span style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-secondary)', letterSpacing: '1px' }}>CANCELLED ORDER</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '4px' }}>Cancelled: 1</div>
               <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Total: 4</div>
            </div>
            <div style={{ color: '#f44336' }}>
               <XCircle size={32} />
            </div>
          </div>
        </div>

        {/* DOCUMENT STATUS */}
        <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FileCheck2 size={16} color="#4CAF50" />
            <span style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-secondary)', letterSpacing: '1px' }}>DOCUMENT STATUS</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: '0.9rem', fontWeight: '600', marginBottom: '8px' }}>Driver ID: Verified</div>
              <div style={{ fontSize: '0.9rem', fontWeight: '600' }}>Insurance: Valid</div>
            </div>
            <div style={{ color: '#4CAF50' }}>
               <FileCheck2 size={32} />
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Navigation */}
      <div style={{
        position: 'fixed', bottom: '0', left: '0', right: '0',
        height: '80px',
        backgroundColor: 'rgba(13, 13, 18, 0.85)',
        backdropFilter: 'blur(15px)',
        borderTop: '1px solid var(--glass-border)',
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        padding: '0 10px',
        maxWidth: '480px',
        margin: '0 auto',
        zIndex: 100
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
          <Home size={24} color="var(--accent-cyan)" style={{ filter: 'drop-shadow(0 0 5px rgba(0,242,255,0.5))' }} />
          <span style={{ fontSize: '0.65rem', color: 'var(--accent-cyan)', fontWeight: 'bold' }}>HOME</span>
        </div>
        <Link to="/orders" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', opacity: 0.5, cursor: 'pointer', textDecoration: 'none' }}>
          <GitBranch size={24} color="white" />
          <span style={{ fontSize: '0.65rem', color: 'white' }}>ORDERS</span>
        </Link>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', opacity: 0.5, cursor: 'pointer' }}>
          <CreditCard size={24} color="white" />
          <span style={{ fontSize: '0.65rem', color: 'white' }}>CREDITS</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', opacity: 0.5, cursor: 'pointer' }}>
          <UserCircle2 size={24} color="white" />
          <span style={{ fontSize: '0.65rem', color: 'white' }}>PROFILE</span>
        </div>
      </div>

    </div>
  );
}
