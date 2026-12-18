// Creación de constantes y servicios de configuración
const express = require('express');
const cors = require('cors');
const { MongoClient } = require('mongodb'); // cliente de Mongo
const e = require('express');
//const booking = require('booking')

require('dotenv').config()

const server = express();
const PORT = process.env.PORT || 3000;

server.use(express.json());
server.use(cors({origin:'http://localhost:4200'}));

// Conexión a la Base de datos Mongo
const client = new MongoClient(process.env.MONGO_URI);
const db = client.db('liga-deportiva');

// arrancar el servidor
async function arrancarServidor () {
    try {
        await client.connect();
        console.log('MongoDB conectado');
        
        server.listen(PORT, () => {
            console.log(`Servidor escuchando en el puerto: ${PORT}`);
        })
    } catch (error) {
        console.error('Error al conectar:' , error);
        process.exit(1); // no es necesario todavia
    }

}

arrancarServidor();


// Ruta principal
server.get('/', (req,res) => {
    res.send('Servidor OK')
});

// api - obtener arbitros
server.get('/arbitros' , async (req,res) => {
    try {
        //json con el contenido de mi consulta a bd
        const arbitros = await db.collection('usuarios').find({
            
        }).project({
            nombre : 1,
            deporte: 1,
            partidos_arbitrados: 1
        }).toArray();

        res.json(arbitros);

    } catch (error) {
        console.error(error);
        res.status(500).json ({
            mensaje : "Error al obtener árbitros.",
        })
    }
});
