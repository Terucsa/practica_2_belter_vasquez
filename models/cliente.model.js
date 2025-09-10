import mongoose from 'mongoose';

const clientModel = new mongoose.Schema({
    primerNombre: {
        type: String,
        required: true,
        trim: true
    },
    segundoNombre: {
        type: String,
        trim: true,
        required: false
    },
    primerApellido: {
        type: String,
        required: true,
        trim: true
    },
    segundoApellido: {
        type: String,
        required: false,
        trim: true
    },
    nit: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    direcciones: {
        type: [String]
    },
    telefonos: {
        type: [String]
    }
}, {
    timestamps: true,
    collection: 'clientes',
});

const Client = mongoose.model('Client', clientModel);

export default Client;