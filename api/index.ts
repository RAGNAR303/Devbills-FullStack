import type { VercelRequest, VercelResponse } from "@vercel/node";
import serverless from "serverless-http";
import app from "../src/app";
import initializeFirebaseAdmin from "./src/config/firebase";
import { prismaConnect } from "./src/config/prisma";
import { initializeGlobalCategories } from "./src/services/globalCategories.service";

const handler = serverless(app);

// Inicializações que só precisam acontecer uma vez
(async () => {
  try {
    initializeFirebaseAdmin();
    console.log("✅ Firebase Admin inicializado");

    await prismaConnect();
    await initializeGlobalCategories();
    console.log("✅ Banco e categorias carregados");
  } catch (error) {
    console.error("❌ Erro ao inicializar serviços:", error);
  }
})();

export default async (req: VercelRequest, res: VercelResponse) => {
  return handler(req, res);
};
