
import { useEffect, useState } from 'react';

function AdminDashboard() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const response = await fetch('http://localhost:8083/api/orders');

      if (!response.ok) {
        throw new Error('Unable to fetch orders');
      }

      const data = await response.json();
      setOrders(data);
    } catch (error) {
      console.error(error);
      alert('Unable to load orders. Check your backend.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      const response = await fetch(
        `http://localhost:8083/api/orders/${id}/status`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status })
        }
      );

      if (!response.ok) throw new Error('Update failed');

      await fetchOrders();
      alert('Order status updated!');
    } catch (error) {
      console.error(error);
      alert('Unable to update order status.');
    }
  };

  const delivered = orders.filter(
    order => order.status === 'Delivered'
  ).length;

  const pending = orders.length - delivered;

  return (
    <div className="admin-dashboard">
      <h1>⚙️ Admin Dashboard</h1>
      <p>Manage FoodieHub customer orders</p>

      <div className="admin-summary">
        <div className="admin-card">
          <h3>Total Orders</h3>
          <h2>{orders.length}</h2>
        </div>

        <div className="admin-card">
          <h3>Pending Orders</h3>
          <h2>{pending}</h2>
        </div>

        <div className="admin-card">
          <h3>Delivered Orders</h3>
          <h2>{delivered}</h2>
        </div>
      </div>

      <h2>Customer Orders</h2>

      {loading ? (
        <p>Loading orders...</p>
      ) : orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <div className="admin-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Food Name</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Status</th>
                <th>Update Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order.id}>
                  <td>{order.id}</td>
                  <td>{order.foodName}</td>
                  <td>₹{order.price}</td>
                  <td>{order.quantity}</td>
                  <td>{order.status || 'Order Placed'}</td>
                  <td>
                    <select
                      value={order.status || 'Order Placed'}
                      onChange={e =>
                        updateStatus(order.id, e.target.value)
                      }
                    >
                      <option>Order Placed</option>
                      <option>Preparing</option>
                      <option>Out for Delivery</option>
                      <option>Delivered</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <button className="admin-refresh" onClick={fetchOrders}>
        Refresh Orders
      </button>
    </div>
  );
}

export default AdminDashboard;
