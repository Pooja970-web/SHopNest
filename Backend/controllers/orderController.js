const Order = require('../model/Order');
const Product = require('../model/Product');
const sendEmail = require('../utils/sendEmail');

const addOrderItems = async (req, res) => {
  try {
    const { items, address, paymentId } = req.body;
    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'No order items' });
    }

    // Price aur total server pe calculate hoga
    let totalAmount = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await Product.findById(item.productId);
      if (!product) {
        return res.status(404).json({ message: `Product not found: ${item.productId}` });
      }
      orderItems.push({
        productId: product._id,
        qty: item.qty,
        price: product.price,
      });
      totalAmount += product.price * item.qty;
    }

    const order = new Order({
      user: req.user._id,
      items: orderItems,
      totalAmount,
      address,
      paymentId,
    });

    const createdOrder = await order.save();

    // Email fail ho to bhi order save rahe
    try {
      const message = `Hello ${req.user.name}, your order has been placed!\nOrder ID: ${createdOrder._id}\nTotal Amount: $${totalAmount.toFixed(2)}\nShipping to: ${address.street}, ${address.city}\nThank you for shopping with ShopNest!`;
      await sendEmail(req.user.email, 'ShopNest - Order Confirmation', message);
    } catch (emailError) {
      console.error('Order email failed:', emailError.message);
    }

    res.status(201).json(createdOrder);
  } catch (error) {
    console.error('addOrderItems error:', error);
    res.status(500).json({ message: error.message });
  }
};

const MyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).populate(`items.productId`,`name price`);   // was userId
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getOrders = async (req, res) => {
  try {
    const orders = await Order.find({}).populate('user', 'id name');   // was userId
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (order) {
      order.status = req.body.status || order.status;
      const updatedOrder = await order.save();
      res.json(updatedOrder);
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { addOrderItems,MyOrders, getOrders, updateOrderStatus };