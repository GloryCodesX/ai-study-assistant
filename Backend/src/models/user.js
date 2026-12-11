const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
    name: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        minLength: 1,
        maxLength: 30 

    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase:true,
        trim:true
    },

    password: {
        type: String,
        required: true,
        trim:true,
        minLength: 5,
        maxLength: 72


    },
     role: { 
        type: String,
         enum: ["user", "admin"], 
         default: "user" 
        },
         passwordResetToken: { 
            type: String, 
            select: false
         },
          passwordResetExpires: { 
            type: Date, 
            select: false 
        },
},

{
    timestamps: true,
},
);

module.exports = mongoose.model("User", userSchema);