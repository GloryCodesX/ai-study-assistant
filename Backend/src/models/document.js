// models/Document.js
const { Schema, model } = require('mongoose');

module.exports = model('Document', new Schema(
  {
    user: { 
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true, 
        index: true
         },
    originalName: String,
    mimeType: String,
    size: Number,
    path: String,          // where the file lives on disk / S3 key
    text: String,          // extracted text (this is what the AI reads)
    summary: String,       // cached so you don't pay twice
  },
  { timestamps: true }
));