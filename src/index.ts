import Fastify from "fastify";
import multipart from "@fastify/multipart";
import videoRoutes from "./routes/video_routes";

const app = Fastify({ logger: true });

app.register(multipart)

app.register(videoRoutes)
app.get("/health", async () => ({ status: "ok" }));
app.listen({ port: 3000, host: "0.0.0.0" }).catch((err) => {
  app.log.error(err);
  process.exit(1);
});
