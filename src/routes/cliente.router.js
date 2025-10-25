const express = require("express");
const router = express.Router();
const controller = require("../controllers/cliente.controller");

// Rutas del cliente
router.get("/create", controller.create);  // formulario
router.post("/", controller.store);        // guardar datos
router.get('/', controller.index);
router.get('/:id', controller.show);
router.get('/:id/edit', controller.edit);
router.put('/:id', controller.update);
router.delete('/:id', controller.destroy);
module.exports = router;
