import express from "express";
import path from "path";
import nunjucks from "nunjucks";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Add robust body parsing if not already existing
  app.use(express.json());

  // Configure Nunjucks (Jinja2 equivalent for Node)
  nunjucks.configure('views', {
    autoescape: true,
    express: app
  });
  
  // API routes FIRST
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Example backend route
  app.get("/api/hello", (req, res) => {
    res.json({ message: "Hello from Node.js Backend!" });
  });

  // Jinja2 / Nunjucks test route
  app.get("/api/jinja2", (req, res) => {
    const name = req.query.name || 'Visitante';
    const templateString = `Olá, {{ name }}! Este texto foi renderizado usando a sintaxe Jinja2 através do Nunjucks no backend.`;
    
    // Render the string
    const rendered = nunjucks.renderString(templateString, { name });
    
    res.json({ message: rendered });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production serving of static files
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
