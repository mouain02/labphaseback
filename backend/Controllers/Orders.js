const Order = require('../Models/Orders');

exports.createOrder = async (req, res) => {
  try {
    console.log('Creating order with data:', req.body);
    const order = new Order(req.body);
    const savedOrder = await order.save();
    console.log('Order saved successfully:', savedOrder);
    res.status(201).send(savedOrder);
  } catch (err) {
    console.error('Order creation error:', err.message);
    console.error('Full error:', err);
    res.status(500).send({ 
      msg: 'Error creating order', 
      error: err.message,
      details: err.errors ? Object.keys(err.errors).map(k => `${k}: ${err.errors[k].message}`) : []
    });
  }
};

exports.getOrders = async (_req, res) => {
  try {
    const orders = await Order.find();
    res.status(200).send(orders);
  } catch (err) {
    res.status(500).send({ msg: 'Error fetching orders', error: err.message });
  }
};

exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).send({ msg: 'Order not found' });
    res.status(200).send(order);
  } catch (err) {
    res.status(500).send({ msg: 'Error fetching order', error: err.message });
  }
};

exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!order) return res.status(404).send({ msg: 'Order not found' });
    res.status(200).send(order);
  } catch (err) {
    res.status(500).send({ msg: 'Error updating order', error: err.message });
  }
};

exports.deleteOrder = async (req, res) => {
  try {
    const result = await Order.findByIdAndDelete(req.params.id);
    if (!result) return res.status(404).send({ msg: 'Order not found' });
    res.status(200).send({ msg: 'Order deleted' });
  } catch (err) {
    res.status(500).send({ msg: 'Error deleting order', error: err.message });
  }
};
