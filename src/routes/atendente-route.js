const express = require('express')
const router = express.Router()
const  AtendenteController = require('../controllers/atendente-controller')


router.get('/',AtendenteController.getAllAtendente)
router.get('/:id', AtendenteController.getAtendenteById)
router.post('/' , AtendenteController.createAtendente)
router.put('/:id' , AtendenteController.updateAtendente)
router.delete('/:id', AtendenteController.deleteAtendente)

module.exports = router