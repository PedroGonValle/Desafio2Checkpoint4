const RegistroRepository = require('../repositories/registro-repository')

class RegistroController{

    async getAllRegistros(req, res){
        try{
            const registros = await RegistroRepository.findAll()
            res.status(200).json({
                success:true,
                message:"Registros listados",
                data:registros
            })
        }catch(error){
            res.status(500).json({
                success:false,
                message:"Erro ao buscar os registros", 
                error: error.message
            })
        }
    }

    async getRegistroById(req, res){
        try{
            const {id} = req.params;
            //const {nome} = req.params;
            const registro = await RegistroRepository.findById(id)

            if(!registro){
                return res.status(404).json({
                    success:false,
                    message:"Nao encontramos o indentificador"
                })
            }

            res.status(200).json({
                success:true,
                data:registro,
                message:"Produto encontrado"
            }) 

        }catch(error){
             res.status(500).json({
                success:false,
                message:"Erro ao buscar os registros",
                error:error.message
            })
        }
    }

    async createRegistro(req,res){
        try {
            const registroData = req.body
            const newRegistro = await RegistroRepository.create(registroData)
            res.status(201).json({
                success:true,
                data:newRegistro,
                message:"Registro criado com sucesso"
            })
        } catch (error) {
            res.status(500).json({
                success:false,
                message:"Erro ao buscar os registros",
                error: error.message
            })
        }
    }

    async updateRegistro(req,res){
        try {
            const {id} = req.params
            const registroData = req.body
            const registroUpdated = await  RegistroRepository.update(id , registroData)

            if(!registroUpdated){
                return res.status(404).json({
                    success:false,
                    message:"Nao encontramos o registro"
                })
            }

            res.status(200).json({
                success:true,
                message:"Atualizado com sucesso",
                
            })

        } catch (error) {
            res.status(500).json({
                success:false,
                message:"Erro ao buscar os registros"
            })
        }
    }

    async deleteRegistro(req,res){
        try {
            const {id} = req.params
            const deletedRegistro = await RegistroRepository.delete(id)

            if(!deletedRegistro){
                return res.status(404).json({
                    success:false,
                    message:"Registro nao encontrado"
                })
            }

            res.status(200).json({
                success:true,
                message:"Registro deletado com sucesso"
            })
            
        } catch (error) {
            res.status(500).json({
                success:false,
                message:"Erro ao buscar os registros"
            })
        }
    }

}

module.exports = new RegistroController()