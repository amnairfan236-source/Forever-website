import React, { useCallback, useEffect, useState } from "react";
import axios from "axios";

const Orders = ({ token, backendUrl }) => {
  const [orders, setOrders] = useState([]);

  const fetchAllOrders = useCallback(async () => {
    if (!token) return;
    try {
      const response = await axios.post(
        `${backendUrl}/api/order/list`,
        {},
        { headers: { token } }
      );
      if (response.data.success) {
        setOrders(response.data.orders || []);
      }
    } catch (error) {
      console.log(error.message);
    }
  }, [backendUrl, token]);

  const statusHandler = async (event, orderId) => {
    try {
      const response = await axios.post(
        `${backendUrl}/api/order/status`,
        { orderId, status: event.target.value },
        { headers: { token } }
      );
      if (response.data.success) {
        fetchAllOrders();
      }
    } catch (error) {
      alert(error.message);
    }
  };

  useEffect(() => {
    fetchAllOrders();
  }, [fetchAllOrders]);

  return (
    <div>
      <h3 className="text-lg font-semibold mb-4">Orders Page</h3>
      <div className="flex flex-col gap-4">
        {orders.map((order) => (
          <div
            key={order._id}
            className="grid grid-cols-1 sm:grid-cols-[2fr_1fr_1fr] gap-4 border-2 border-gray-200 p-5 bg-white text-sm"
          >
            <div>
              <p className="font-semibold">
                {order.address?.firstName} {order.address?.lastName}
              </p>
              <p className="text-gray-600">{order.address?.street}, {order.address?.city}</p>
              <p className="text-gray-600">{order.address?.phone}</p>
            </div>
            <div>
              <p>Items: {order.items?.length || 0}</p>
              <p>Payment: {order.paymentMethod}</p>
              <p>Status: {order.payment ? "Paid" : "Pending"}</p>
            </div>
            <div className="flex flex-col gap-2 sm:items-end">
              <p className="font-semibold">${order.amount}</p>
              <select
                onChange={(e) => statusHandler(e, order._id)}
                value={order.status || "Order Placed"}
                className="p-2 font-medium border border-gray-300 rounded bg-white"
              >
                <option value="Order Placed">Order Placed</option>
                <option value="Packing">Packing</option>
                <option value="Shipped">Shipped</option>
                <option value="Out for delivery">Out for delivery</option>
                <option value="Delivered">Delivered</option>
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;