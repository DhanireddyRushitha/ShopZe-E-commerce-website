import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useShop } from '../../context/ShopContext';
import { useAuth } from '../../context/AuthContext';
import OrderCard from '../../components/OrderCard/OrderCard';
import EmptyState from '../../components/EmptyState/EmptyState';
import './Orders.css';

const Orders = () => {
  const { orders } = useShop();
  const { user } = useAuth();
  const navigate = useNavigate();

  // Filter orders placed by the currently logged-in user
  const userOrders = orders.filter((order) => order.userId === user?.id);

  return (
    <div className="container orders-page">
      <header>
        <h1 className="orders-title">My Orders</h1>
        <p className="orders-subtitle">Track the status of your premium pieces</p>
      </header>

      {userOrders.length > 0 ? (
        <div className="orders-list animate-fade-in">
          {userOrders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No Orders Found"
          description="You haven't placed any orders yet. Start exploring our premium collections."
          actionLabel="Go to Shop"
          onAction={() => navigate('/shop')}
        />
      )}
    </div>
  );
};

export default Orders;
