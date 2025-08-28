const Ticket = require ('../models/ticket') //importando a model do ticket

class TicketRepository {
    //buscar todos 
    async findAll(){
        //buscar todos os produtos ativos 
        //{active:true} : é um filtro 
        return await Ticket.find({active:true});
    }

    //busca por ID 
    async findById(id){
        return await Ticket.findById(id)
    }

    //criar o produto 
    async create(ticketData){
        //criando uma instancia para salvar no mongo __> pega do parametro e ja monta no new Product
        const ticket = new Ticket(ticketData)
        return await ticket.save()

    }

    async update(id, ticketData){
        return await Ticket.findByIdAndUpdate(
            id,
            ticketData
        )
    }

    async delete(id){
        return await Ticket.findByIdAndUpdate(
            id,
            {active:false}
        )
    }



}


module.exports = new TicketRepository();
