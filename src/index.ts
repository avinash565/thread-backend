import express from 'express'
import { expressMiddleware } from '@as-integrations/express5';
// import { prisma } from './lib/db.js';
import createAplloGraphqlServer from './graphql/index.js';

async function init() {

    const app = express();
    const PORT = Number(process.env.PORT) || 8000

    app.use(express.json())



    app.get('/', (req, res) => {
        res.json({ message: "server is up and running" })
    })

    const gqlServer = await createAplloGraphqlServer()
    app.use('/graphql', expressMiddleware(gqlServer));

    app.listen(PORT, () => console.log(`server started at port: ${PORT}`))

}

init(); //calling the function