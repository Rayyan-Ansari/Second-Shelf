const Item = require('../models/Item');

// Create a new item
exports.createItem = async (req, res) => {
  try {
    const { itemName, price, condition, contactInfo } = req.body;

    if (!itemName || !price || !condition || !contactInfo) {
      return res.status(400).json({ 
        message: 'All fields are required' 
      });
    }

    const newItem = new Item({
      itemName,
      price,
      condition,
      contactInfo
    });

    const savedItem = await newItem.save();
    res.status(201).json(savedItem);
  } catch (error) {
    console.error('Error creating item:', error);
    res.status(500).json({ 
      message: 'Server error while creating item' 
    });
  }
};

// Get all available items
exports.getItems = async (req, res) => {
  try {
    const items = await Item.find({ status: 'Available' })
      .sort({ createdAt: -1 });
    
    res.status(200).json(items);
  } catch (error) {
    console.error('Error fetching items:', error);
    res.status(500).json({ 
      message: 'Server error while fetching items' 
    });
  }
};

// Mark item as sold
exports.markItemAsSold = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedItem = await Item.findByIdAndUpdate(
      id,
      { status: 'Sold' },
      { new: true }
    );

    if (!updatedItem) {
      return res.status(404).json({ 
        message: 'Item not found' 
      });
    }

    res.status(200).json(updatedItem);
  } catch (error) {
    console.error('Error marking item as sold:', error);
    res.status(500).json({ 
      message: 'Server error while marking item as sold' 
    });
  }
};
