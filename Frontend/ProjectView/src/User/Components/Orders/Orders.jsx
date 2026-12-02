import { useEffect, useState } from "react";
import "../Styles/Orders.css"
import { formatDate } from "../../../FormatDate/formatDate";
import {Link} from "react-router-dom"
function Orders() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const getOrders = async () => {
      try {
        const response = await fetch("http://localhost:5182/api/orders", {
          credentials: "include",
        });

        if (!response.ok) {
          return;
        }

        const data = await response.json();
        setOrders(data);
      } catch {
        setError("Failed to conntect to server");
      }
    };

    getOrders();
  }, []);

  return (
    <section className="orders">
      <div className="section-heading">
        <h2>My Orders</h2>
        <p>View and track your recent orders.</p>
      </div>

      {error && <p>{error}</p>}

      {!error && orders.length === 0 && <p className="empty-order">No orders found.</p>}

      {orders?.map((order, index) => (
        <div className="order" key={order.id}>
          <div className="order-header">
            <div className="order-title">
              <h3>Order {index + 1}</h3>
              <span>Created At :  {formatDate(order.createdAt)}</span>
            </div>

            <div className="status">
              <h4>{order.status}</h4>
            </div>
          </div>

          <div className="order-content">
            <div className="items-image">
              {order?.items?.map((item, itemIndex) => (
                <img
                  key={itemIndex}
                  src={item.imageUrl}
                  width="150"
                />
              ))}
            </div>

            <div className="order-info">
              <h4>Total Price: ${order.totalPrice}</h4>
              <Link to={`/order/details/${order.id}`}>View Details</Link>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}

export default Orders;
