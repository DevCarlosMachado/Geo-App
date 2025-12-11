const mongoose = require('mongoose');

const PlaceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },

    local: { type: String, required: true }, // Novo campo
    laboratorio: { type: String, required: true }, // Novo campo
    dateTime: { type: Date, required: true }, // Novo campo: data e hora do defeito

    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true },

    // Armazena foto em base64
    photo: { type: String, default: null },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Place', PlaceSchema);
