const mongoose = require ('mongoose')
const registroSchema = new mongoose.Schema({

    ticket:{
        type:String, 
        required:true,
        trim:true
    },
    historico:{
        type:String,
        required:false,
    },
    idAtendente:{
        type:Number,
        required:true
    },
    motivo:{
        type:String,
        required:true
    },
    active:{
        type:Boolean,
        default:true
    }
    

});

module.exports = mongoose.model('Registro' , registroSchema);