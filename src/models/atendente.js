const mongoose = require ('mongoose')
const atendenteSchema = new mongoose.Schema({


    idDepartamento:{
        type:Number, 
        required:true,
    },
    idSetor:{
        type:Number, 
        required:true,
        
    },
    active:{
        type:Boolean,
        default:true
    }
   

});

module.exports = mongoose.model('Atendente' , atendenteSchema);