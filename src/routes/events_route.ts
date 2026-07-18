import { type FastifyPluginAsync } from "fastify";


const eventRoute: FastifyPluginAsync = async (fastify) =>{
    fastify.post("/events",async(request,reply)=>{

    })
}

export default eventRoute