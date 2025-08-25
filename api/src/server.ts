import app from "./app";
import { env } from "./config/env";
import initializeFirebaseAdmin from "./config/firebase";
import { prismaConnect } from "./config/prisma";
import { initializeGlobalCategories } from "./services/globalCategories.service";

const PORT = env.PORT || 3000;

const startServer = async () => {
  try {
    initializeFirebaseAdmin();
    console.log("✅ Firebase Admin inicializado");

    await prismaConnect();
    await initializeGlobalCategories();

    app.listen({ port: PORT }, () => {
      console.log(`🚀 Servidor rodando na porta ${PORT}`);
    });
  } catch (error) {
    console.error("❌ Erro ao iniciar o servidor:", error);
  }
};

startServer();
