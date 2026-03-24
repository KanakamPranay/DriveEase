import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import Home from './pages/Home';
import Cars from './pages/Cars';
import CarDetail from './pages/CarDetail';
import BookCar from './pages/BookCar';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Account from './pages/Account';
import MyBookings from './pages/MyBookings';
import BookingDetail from './pages/BookingDetail';
import Pay from './pages/Pay';
import Contact from './pages/Contact';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminCars from './pages/admin/AdminCars';
import AdminBookings from './pages/admin/AdminBookings';
import AdminMessages from './pages/admin/AdminMessages';
import AdminUsers from './pages/admin/AdminUsers';
import AdminLayout from './components/admin/AdminLayout';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="page-loader"><div className="spinner" /></div>;
  return user ? children : <Navigate to="/login" />;
};

const AdminRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="page-loader"><div className="spinner" /></div>;
  return user?.role === 'admin' ? children : <Navigate to="/" />;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public layout */}
        <Route path="/" element={<><Navbar /><Home /><Footer /></>} />
        <Route path="/cars" element={<><Navbar /><Cars /><Footer /></>} />
        <Route path="/cars/:id" element={<><Navbar /><CarDetail /><Footer /></>} />
        <Route path="/login" element={<><Navbar /><Login /><Footer /></>} />
        <Route path="/signup" element={<><Navbar /><Signup /><Footer /></>} />
        <Route path="/contact" element={<><Navbar /><Contact /><Footer /></>} />

        {/* Protected */}
        <Route path="/book/:id" element={<PrivateRoute><Navbar /><BookCar /><Footer /></PrivateRoute>} />
        <Route path="/account" element={<PrivateRoute><Navbar /><Account /><Footer /></PrivateRoute>} />
        <Route path="/my-bookings" element={<PrivateRoute><Navbar /><MyBookings /><Footer /></PrivateRoute>} />
        <Route path="/bookings/:id" element={<PrivateRoute><Navbar /><BookingDetail /><Footer /></PrivateRoute>} />
        <Route path="/pay/:id" element={<PrivateRoute><Navbar /><Pay /><Footer /></PrivateRoute>} />

        {/* Admin */}
        <Route path="/admin" element={<AdminRoute><AdminLayout /></AdminRoute>}>
          <Route index element={<AdminDashboard />} />
          <Route path="cars" element={<AdminCars />} />
          <Route path="bookings" element={<AdminBookings />} />
          <Route path="messages" element={<AdminMessages />} />
          <Route path="users" element={<AdminUsers />} />
        </Route>

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
