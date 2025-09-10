import Client from '../models/cliente.model.js';

const getClientes = async () => {
  const clientes = await Client.find();
  console.log(clientes);
  if (!clientes){
    const error = new Error('DATA_NOT_FOUND');
    error.code('DATA_NOT_FOUND');
    throw error;
  }

  return clientes;
}

const postCliente = async (data) => {
  const cliente = await Client.findOne({nit: data.nit});

  if (cliente){
    const error = new Error('AUTH_ERROR');
    error.code = 'AUTH_ERROR';
    throw error;
  }
  
  const nuevoCliente = await Client.insertOne(data);
  
  return nuevoCliente.insertedId;
}

export { 
  getClientes,
  postCliente
};


