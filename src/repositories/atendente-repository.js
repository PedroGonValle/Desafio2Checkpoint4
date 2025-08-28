const Atendente = require ('../models/atendente') //importando a model do ticket

class AtendenteRepository {
    //buscar todos 
    async findAll(){
        //buscar todos os produtos ativos 
        //{active:true} : é um filtro 
        return await Atendente.find({active:true});
    }

    //busca por ID 
    async findById(id){
        return await Atendente.findById(id)
    }

    //criar o produto 
    async create(atendenteData){
        //criando uma instancia para salvar no mongo __> pega do parametro e ja monta no new Product
        const atendente = new Atendente(atendenteData)
        return await atendente.save()

    }

    async update(id, atendenteData){
        return await Atendente.findByIdAndUpdate(
            id,
            atendenteData
        )
    }

    async delete(id){
        return await Atendente.findByIdAndUpdate(
            id,
            {active:false}
        )
    }



}


module.exports = new AtendenteRepository();
