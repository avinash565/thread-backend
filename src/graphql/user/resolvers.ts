import type { CreateUserPayload } from "../../services/user.js";
import UserService from "../../services/user.js";

const queries = {
    getUserToken: async (_: any, payload: {email: string; password: string}) => {
        const token = await UserService.getUserToken({
            email: payload.email,
            password: payload.password,
        });
        return token
    },
    getCurrentLoggedInUser: async (_: any, parameters: any, context: any)=>{
        if(context && context.user){
            const id = context.user.id;
            const user = await UserService.getUserById(id);
            return user;
        }else{

            throw new Error('i dont know who are your??');
        }
    }
};
const mutation = {
    createUser: async (_: any , payload: CreateUserPayload) => {
        const res = await UserService.createUser(payload);
        return res.id
    },
};

export const resolvers = {queries,mutation};