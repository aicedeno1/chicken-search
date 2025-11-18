const express = require('express');
const { MongoClient } = require('mongodb');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

const uri = "mongodb+srv://cedeno:cedeno1@cluster0.zfqak3j.mongodb.net/exam1?retryWrites=true&w=majority";
const client = new MongoClient(uri);

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Endpoint para buscar chicken por chickenId
app.get('/api/chicken/:id', async (req, res) => {
  try {
    await client.connect();
    const database = client.db('chickenFarm');
    const collection = database.collection('chickens');
    
    const chickenId = parseInt(req.params.id);
    const chicken = await collection.findOne({ chickenId: chickenId });
    
    if (chicken) {
      res.json({ success: true, data: chicken });
    } else {
      res.json({ success: false, message: 'Chicken not found' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
