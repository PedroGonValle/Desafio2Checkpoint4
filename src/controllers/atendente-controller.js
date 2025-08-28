const AtendenteRepository = require('../repositories/atendente-repository')

class AtendenteController{

    async getAllAtendente(req, res){
        try{
            const atendentes = await AtendenteRepository.findAll()
            res.status(200).json({
                success:true,
                message:"Atendentes listados",
                data:atendentes
            })
        }catch(error){
            res.status(500).json({
                success:false,
                message:"Erro ao buscar os atendentes", 
                error: error.message
            })
        }
    }

    async getAtendenteById(req, res){
        try{
            const {id} = req.params;
            //const {nome} = req.params;
            const atendente = await AtendenteRepository.findById(id)

            if(!atendente){
                return res.status(404).json({
                    success:false,
                    message:"Nao encontramos o indentificador"
                })
            }

            res.status(200).json({
                success:true,
                data:atendente,
                message:"Atendente encontrado"
            }) 

        }catch(error){
             res.status(500).json({
                success:false,
                message:"Erro ao buscar os atendentes",
                error:error.message
            })
        }
    }

    async createAtendente(req,res){
        try {
            const atendenteData = req.body
            const newAtendente = await AtendenteRepository.create(atendenteData)
            res.status(201).json({
                success:true,
                data:newAtendente,
                message:"Atendente criado com sucesso"
            })
        } catch (error) {
            res.status(500).json({
                success:false,
                message:"Erro ao buscar os atendentes"
            })
        }
    }

    async updateAtendente(req,res){
        try {
            const {id} = req.params
            const atendenteData = req.body
            const atendenteUpdated = await  AtendenteRepository.update(id , atendenteData)

            if(!atendenteUpdated){
                return res.status(404).json({
                    success:false,
                    message:"Nao encontramos o atendente"
                })
            }

            res.status(200).json({
                success:true,
                message:"Atualizado com sucesso",
                
            })

        } catch (error) {
            res.status(500).json({
                success:false,
                message:"Erro ao buscar os atendentes"
            })
        }
    }

    async deleteAtendente(req,res){
        try {
            const {id} = req.params
            const deletedAtendente = await AtendenteRepository.delete(id)

            if(!deletedAtendente){
                return res.status(404).json({
                    success:false,
                    message:"Atendente nao encontrado"
                })
            }

            res.status(200).json({
                success:true,
                message:"Atendente deletado com sucesso"
            })
            
        } catch (error) {
            res.status(500).json({
                success:false,
                message:"Erro ao buscar os atendentes"
            })
        }
    }

}

module.exports = new AtendenteController()