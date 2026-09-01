import { ApolloServer } from '@apollo/server';
import {User} from './user/index.js'

async function createAplloGraphqlServer() {
     //create graphql server
        const gqlServer = new ApolloServer({
         typeDefs: `
            ${User.typeDefs}
            type Query{
              ${User.queries}
            }
    
            type Mutation {
               ${User.mutation}
            }
            `, //Schema
    
            resolvers: {
                Query:{
                    ...User.resolvers.queries
                },
                Mutation:{
                    ...User.resolvers.mutation
                },
               
            },
        });
    
        //start the gql server
        await gqlServer.start()

        return gqlServer;
}

export default createAplloGraphqlServer;