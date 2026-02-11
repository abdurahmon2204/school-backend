const mongoose = require('mongoose');

const classSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true // Masalan: "11-A"
    },
    teacher: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', // Sinf rahbari (O'qituvchi)
        required: true
    },
    students: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User' // Shu sinf o'quvchilari
    }]
}, { timestamps: true });

module.exports = mongoose.model('Class', classSchema);