import express from 'express'
import { expressMiddleware } from '@as-integrations/express5';
// import { prisma } from './lib/db.js';
import createAplloGraphqlServer from './graphql/index.js';
import UserService from './services/user.js';

async function init() {

    const app = express();
    const PORT = Number(process.env.PORT) || 8000

    app.use(express.json())



    app.get('/', (req, res) => {
        res.json({ message: "server is up and running" })
    })

    const gqlServer = await createAplloGraphqlServer()
    app.use('/graphql', expressMiddleware(gqlServer, {context: async ({req})=>{
        // @ts-ignore
        const token = req.headers['token'];

        try {
            const user = UserService.decodeJWTToken(token as string);
            return { user };
        } catch (error) {
            return {};
        }
    } 
}));

    app.listen(PORT, () => console.log(`server started at port: ${PORT}`))

}

init(); //calling the function