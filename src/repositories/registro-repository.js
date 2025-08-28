const Registro = require ('../models/registro') //importando a model do ticket

class RegistroRepository {
    //buscar todos 
    async findAll(){
        //buscar todos os produtos ativos 
        //{active:true} : é um filtro 
        return await Registro.find({active:true});
    }

    //busca por ID 
    async findById(id){
        return await Registro.findById(id)
    }

    //criar o produto 
    async create(registroData){
        //criando uma instancia para salvar no mongo __> pega do parametro e ja monta no new Product
        const registro = new Registro(registroData)
        return await registro.save()

    }

    async update(id, registroData){
        return await Registro.findByIdAndUpdate(
            id,
            registroData
        )
    }

    async delete(id){
        return await Registro.findByIdAndUpdate(
            id,
            {active:false}
        )
    }



}


module.exports = new RegistroRepository();
