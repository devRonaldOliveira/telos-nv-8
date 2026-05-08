const mongoose = require('mongoose');

const { generateHash } = require('../utils/hashProvider');

const UserSchema = new mongoose.Schema({
    name : {
        type: String,
        required: true
    },
    email : {
        type: String, 
        required: true,
        unique: true,
        lowercase: true,
    },
    password : {
        type: String,
        required: true
    },
    age : {
        type: Number,
    },
},
    {
        timestamps: true
    });
UserSchema.pre('save', async function() {
    if (this.isModified('password')) {
        this.password = await generateHash(this.password);
    }
});

UserSchema.pre('findOneAndUpdate', async function() {
    const update = this.getUpdate();

    if (update.password) {
        try {
            update.password = await generateHash(update.password);
        } catch (err) {
            throw new Error("Erro ao processar a senha para atualização");
        }
    }
});
module.exports = mongoose.model('users', UserSchema);
