import type { Express } from "express";
import { type Server } from "http";
// import { registerContactRoute } from "./contact";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // application routes, prefixed with /api
  // Contact form is disabled for now. To re-enable it, uncomment the line below
  // and add <ContactForm /> back to client/src/pages/home.tsx (see server/contact.ts for setup).
  // registerContactRoute(app);

  return httpServer;
}
