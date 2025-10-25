const pool = require('./mysql');
const store = async (dato, fecha) => {
  const sql = "INSERT INTO cliente (dato, fecha) VALUES(?,?)";
  try{
    const [result] = await pool.query(sql, [dato, fecha ]);
    return result;
  }catch (error){
    console.error('Error al crear cliente:', error);
      throw error;
  }
}
const findAll = async () => {
  const sql = 'SELECT * FROM cliente';
  try {
    const [rows] = await pool.query(sql);
    return rows;
  } catch(error) {
    console.error('Error al obtener clientes:', error);
    throw error;
  }
};
const findById = async (id) => {
  const sql= 'SELECT * FROM cliente WHERE ID_CLIENTE = ?';
  try{
    const [rows] = await pool.query(sql, [id]);
    return rows[0];
  } catch(error){
    console.error('Error al obtener cliente por ID', error);
    throw error;
  }
};
const update = async (id, dato, fecha ) => {
  const sql = 'UPDATE cliente SET dato = ?, fecha = ?, WHERE ID_CLIENTE = ?';
  try{
    const [result] = await pool.query(sql, [dato, fecha]);
    return result;
  } catch (error){
    console.error('Error al actualizar clientes:', error);
    throw error;
  }
};
const destroy = async (id) => {
  const sql = 'DELETE FROM cliente WHERE ID_CLIENTE = ?';
  try{
    const [result] = await pool.query(sql, [id]);
    return result;
  } catch (error){
    console.error('Error al eliminar cliente:', error);
    throw error;
  }
}
module.exports = { store, findAll, findById, update, destroy }; 