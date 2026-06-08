import express from "express";
import path from "path";
import nunjucks from "nunjucks";
import { createServer as createViteServer } from "vite";
import { createClient } from "@supabase/supabase-js";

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
  
  // Serve the user's local media directory directly from absolute path
  app.use('/media', express.static('/var/www/morestream/media'));
  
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

  app.get("/api/admin/users", async (req, res) => {
    try {
      let url = (process.env.VITE_SUPABASE_URL || '').trim();
      const key = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim(); // Must be service role key to list users

      if (!url || !key) {
        return res.status(400).json({ error: "Configurações do Supabase ausentes no servidor (SUPABASE_SERVICE_ROLE_KEY obrigatória)." });
      }

      // Cleanup URL just in case user pasted something with trailing slash or path route
      try {
        if (!url.startsWith('http')) {
          url = `https://${url}`;
        }
        const urlObj = new URL(url);
        url = urlObj.origin; // Just get https://xxxxx.supabase.co
        console.log("Using Supabase URL for admin:", url);
      } catch (err) {
        console.error("Invalid URL format:", url);
        return res.status(400).json({ error: "URL do Supabase inválida." });
      }

      // Initialize Supabase admin client
      const supabaseAdmin = createClient(url, key, {
        auth: {
          autoRefreshToken: false,
          persistSession: false
        }
      });

      // Fetch users using admin API
      const { data, error } = await supabaseAdmin.auth.admin.listUsers();

      if (error) {
        console.error("Supabase Error:", error);
        return res.status(500).json({ error: "Erro ao buscar usuários do Supabase." });
      }

      res.json({ users: data.users || [] });
    } catch (e: any) {
      console.error(e);
      res.status(500).json({ error: e.message });
    }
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
