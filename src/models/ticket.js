const mongoose = require ('mongoose')
const ticketSchema = new mongoose.Schema({

    titulo:{
        type:String, 
        required:true,
        trim:true 
    },
    telefone:{
        type:String,
        required:false,
    },
    active:{
        type:Boolean,
        default:true
    }

});

module.exports = mongoose.model('Ticket' , ticketSchema);