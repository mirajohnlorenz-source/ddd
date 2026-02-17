const express = require('express');
const router = express.Router();    
const data = require('../models/roomModel');

// GET Routes for /rooms with optional filtering
router.get('/rooms', (req, res) => {
  const { type, price, features, isBooked } = req.query;
  let filteredRooms = rooms;

  // filter
  if (type) {
    filteredRooms = filteredRooms.filter(room => room.type.toLowerCase() === type.toLowerCase());
  }

  if (price) {
    filteredRooms = filteredRooms.filter(room => room.price <= parseFloat(price));
  }

  if (features) {
    filteredRooms = filteredRooms.filter(room => room.features.some(feature => feature.toLowerCase().includes(features.toLowerCase())));
  }

  if (isBooked !== undefined) {
    filteredRooms = filteredRooms.filter(room => room.isBooked === (isBooked === "true"));
  }

  return filteredRooms.length === 0 ?
    res.status(404).json({
      status: 404,
      message: 'No rooms found matching the criteria.',
    }) :
    res.status(200).json({
      status: 200,
      message: 'Retrieved rooms successfully.',
      data: filteredRooms,
    });
});

// POST Routes for /rooms
router.post('/rooms', (req, res) => {
  const { type, price, features, isBooked } = req.body;

  // Validations: Check if required fields are missing
  if (!type || !price || !features || isBooked === undefined) {
    return res.status(400).json({
      status: 400,
      message: 'Bad Request: Type, Price, Features, and IsBooked are required.',
    });
  }

  const newItem = { id: rooms.length + 1, type, price, features, isBooked };
  rooms.push(newItem);
  res.status(201).json({
    status: 201,
    message: 'Room created successfully.',
    data: newItem,
  });
});

// PUT Routes for /rooms/:id
router.put('/rooms/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = rooms.findIndex((r) => r.id === id);

  if (index === -1) {
    return res.status(404).json({
      status: 404,
      message: `Room with ID ${id} not found`,
    });
  }

  rooms[index] = { id, ...req.body };
  res.status(200).json({
    status: 200,
    message: 'Room updated successfully.',
    data: rooms[index],
  });
});

// DELETE Routes for /rooms/:id
router.delete('/rooms/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = rooms.findIndex((r) => r.id === id);

  if (index === -1) {
    return res.status(404).json({
      status: 404,
      message: `Room with ID ${id} not found`,
    });
  }

  rooms.splice(index, 1);
  res.status(203).json({
    status: 203,
    message: 'Room deleted successfully.',
  });
});

module.exports = router;