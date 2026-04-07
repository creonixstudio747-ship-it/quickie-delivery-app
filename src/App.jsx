import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './screens/Login';
import Register from './screens/Register';
import Success from './screens/Success';
import Dashboard from './screens/Dashboard';
import Orders from './screens/Orders';
import Notifications from './screens/Notifications';
import OrderDetail from './screens/OrderDetail';
import { OrderProvider } from './context/OrderContext';

function App() {
  return (
    <OrderProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/success" element={<Success />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/order/:id" element={<OrderDetail />} />
        </Routes>
      </BrowserRouter>
    </OrderProvider>
  );
}

export default App;
