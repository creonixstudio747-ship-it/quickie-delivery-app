import { createContext, useContext, useState } from 'react';

const OrderContext = createContext();

export const useOrders = () => useContext(OrderContext);

const INITIAL_ORDERS = [
  {
    id: '#22456',
    name: 'Vishal mistry',
    avatar: 'https://i.pravatar.cc/150?u=vishal',
    address: '538 Stokes Walls, North Frankie',
    distance: '4,250 ft',
    time: '07 : 30 pm',
    status: 'Active', 
    payout: 150.00,
    reason: ''
  },
  {
    id: '#22457',
    name: 'Parth mistry',
    avatar: 'https://i.pravatar.cc/150?u=parth',
    address: '402 Esteban Inlet, Jaquelinview, Macao',
    distance: '3,100 ft',
    time: '07 : 45 pm',
    status: 'Active',
    payout: 200.50,
    reason: ''
  }
];

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState(INITIAL_ORDERS);

  const acceptOrder = (id) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status: 'Pending' } : o));
  };

  const rejectOrder = (id) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status: 'Cancel', reason: 'Driver Rejected' } : o));
  };

  const markDelivered = (id) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status: 'Delivered', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) } : o));
  };

  return (
    <OrderContext.Provider value={{ orders, acceptOrder, rejectOrder, markDelivered }}>
      {children}
    </OrderContext.Provider>
  );
};
