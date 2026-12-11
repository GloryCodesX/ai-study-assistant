// models/Conversation.js
const { Schema, model } = require('mongoose');

const messageSchema = new Schema(
  {
    role: { 
        type: String, 
        enum: ['user', 'assistant'],
        required: true 
        },
    content: { 
        type: String,
        required: true 
    },
  },
  { timestamps: true }
);

const conversationSchema = new Schema(
  {
    user: { 
        type: Schema.Types.ObjectId, 
        ref: 'User', 
        required: true, 
        index: true
     },
    title: { 
        type: String,
        default: 'New chat'
         },
    document: { 
        type: Schema.Types.ObjectId, 
        ref: 'Document'
     }, // optional: chat about a file
    messages: [messageSchema],
  },
  { timestamps: true }
);

module.exports = model('Conversation', conversationSchema);