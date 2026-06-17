const Request = require('../models/Request');

// Create a new request
exports.createRequest = async (req, res) => {
  try {
    const { type, name, address, contact, description } = req.body;
    const request = await Request.create({
      type,
      name,
      address,
      contact,
      description,
      createdBy: req.user.id, // set by auth middleware
    });
    res.status(201).json(request);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all requests for the logged-in user (or all if admin)
exports.getRequests = async (req, res) => {
  try {
    let filter = {};
    // If not admin, only show own requests
    if (req.user.role !== 'admin') {
      filter.createdBy = req.user.id;
    }
    const requests = await Request.find(filter).populate('createdBy', 'name email');
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update request status (admin only)
exports.updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const request = await Request.findByIdAndUpdate(id, { status }, { new: true });
    if (!request) return res.status(404).json({ message: 'Request not found' });
    res.json(request);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};