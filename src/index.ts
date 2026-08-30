import express from 'express' 
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@as-integrations/express5';
import { prisma } from './lib/db.js';
async function init() {
    
    const app = express();
    const PORT = Number(process.env.PORT) || 8000

    app.use(express.json())
    
    //create graphql server
    const gqlServer = new ApolloServer({
        typeDefs: `
        type Query{
        hello: String
        say(name: String): String
        }

        type Mutation {
         createUser(firstName: String!, lastName: String!, email: String!, password: String!): Boolean
        }
        `, //Schema

        resolvers: {
            Query:{
                hello: () => `hey there, i am a graphql server`,
                say: (_, {name}: {name: string}) => `hey ${name}, how are you `
            },
            Mutation: {
                createUser: async(_, {firstName, lastName, email, password}: 
                    {firstName: string; 
                    lastName: string; 
                    email: string; 
                    password: string }
                    ) => {
                        await prisma.user.create({
                            data: {
                                email,
                                firstName,
                                lastName,
                                password,
                                salt: "random_salt"
                            }
                        });
                        return true;
                    }
            }
        }
    })

    //start the gql server
    await gqlServer.start()
    
    app.get('/',(req,res)=>{
        res.json({message: "server is up and running"})
    })

    app.use('/graphql', expressMiddleware(gqlServer));
    
    app.listen(PORT , () => console.log(`server started at port: ${PORT}`))

}

init(); //calling the function