import { type FastifyPluginAsync } from "fastify";


const videoRoutes: FastifyPluginAsync = async (fastify) =>{
    fastify.get("/videos/:id",async(request,reply)=>{
        const {id} = request.params as {id: string};
        return {id, status:"processing"}
    })
    fastify.post("/videos",async(request,reply)=>{

    })
}

export default videoRoutes