const model = require("../models/cliente");

// Mostrar el formulario
const create = (req, res) => {
  res.render("cliente/create");
};

// Guardar datos en la base
const store = async (req, res) => {
  const { dato, fecha } = req.body;

  try {
    const result = await model.store(dato, fecha);
    res.render("cliente/create", { mensaje: "Cliente agregado correctamente", clienteId: result.insertId });
  } catch (error) {
    console.error(error);
    res.render("cliente/create", { mensaje: "Error al agregar cliente" });
  }
};

const index= async(req,res)=>{
  try{
    const cliente = await model.findAll();
    res.render("cliente/index",{cliente});
  }catch (error){
    res.render("cliente/index",{error:"Error al obtener los clientes"});
  }
}

const show = async (req, res)=>{
  const {id} = req.params;
  try{
    const cliente = await model.findById(id);
    res.render("cliente/show", {cliente});
  } catch (error){
    res.render("cliente/show", {error: "Error al obtener el cliente"});
  }
}
const edit = async (req, res)=>{
  const {id} = req.params;
  try{
    const cliente = await model.findById(id);
    res.render('cliente/edit', {cliente});
  } catch (error){
    res.render("cliente/edit", {error: "Error al obtener el cliente"});
  }
}
const update = async (req, res) => {
  const {id} = req.params;
  const { dato, fecha} = req.body;
  try{
    await model.update(id, dato, fecha);
  res.redirect(`/cliente`);
  } catch (error){
    res.render("cliente", {error: "error al actualizar el cliente"});
  }
}

const destroy = async (req, res) => {
  const { id } = req.params;
  try {
    await model.destroy(id);
    res.redirect('/cliente');
  } catch(error){
    res.render("cliente", {error: "Error al eliminar un cliente"});
  }
}
module.exports = { create, store, index, show, update, edit, destroy};
