const TicketRepository = require('../repositories/ticket-repository')

class TicketController{

    async getAllTickets(req, res){
        try{
            const tickets = await TicketRepository.findAll()
            res.status(200).json({
                success:true,
                message:"Tickets listados",
                data:tickets
            })
        }catch(error){
            res.status(500).json({
                success:false,
                message:"Erro ao buscar os tickets", 
                error: error.message
            })
        }
    }

    async getTicketById(req, res){
        try{
            const {id} = req.params;
            //const {nome} = req.params;
            const ticket = await TicketRepository.findById(id)

            if(!ticket){
                return res.status(404).json({
                    success:false,
                    message:"Não encontramos o indentificador"
                })
            }

            res.status(200).json({
                success:true,
                data:ticket,
                message:"Ticket encontrado"
            }) 

        }catch(error){
             res.status(500).json({
                success:false,
                message:"Erro ao buscar o ticket",
                error:error.message
            })
        }
    }

    async createTicket(req,res){
        try {
            const ticketData = req.body
            const newTicket = await TicketRepository.create(ticketData)
            res.status(201).json({
                success:true,
                data:newTicket,
                message:"Ticket criado com sucesso"
            })
        } catch (error) {
            res.status(500).json({
                success:false,
                message:"Erro ao criar o ticket"
            })
        }
    }

    async updateTicket(req,res){
        try {
            const {id} = req.params
            const ticketData = req.body
            const tickettUpdated = await  TicketRepository.update(id , ticketData)

            if(!tickettUpdated){
                return res.status(404).json({
                    success:false,
                    message:"Não encontramos o ticket"
                })
            }

            res.status(200).json({
                success:true,
                message:"Atualizado com sucesso",
                
            })

        } catch (error) {
            res.status(500).json({
                success:false,
                message:"Erro ao buscar o ticket"
            })
        }
    }

    async deleteTicket(req,res){
        try {
            const {id} = req.params
            const deletedTicket = await TicketRepository.delete(id)

            if(!deletedTicket){
                return res.status(404).json({
                    success:false,
                    message:"Ticket não encontrado"
                })
            }

            res.status(200).json({
                success:true,
                message:"Ticket deletado com sucesso"
            })
            
        } catch (error) {
            res.status(500).json({
                success:false,
                message:"Erro ao buscar os tickets"
            })
        }
    }

}

module.exports = new TicketController()