// models/FlashcardSet.js
const { Schema, model } = require('mongoose');

module.exports = model('FlashcardSet', new Schema(
  {
    user: { 
        type: Schema.Types.ObjectId,
        ref: 'User', 
        required: true, 
        index: true
         },
    document: { 
        type: Schema.Types.ObjectId, 
        ref: 'Document' 
    },
    title: String,
    cards: [{
         question: String, 
         answer: String 
        }],
  },
  { timestamps: true }
));