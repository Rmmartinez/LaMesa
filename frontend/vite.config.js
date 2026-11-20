import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import { defineConfig } from "vite";
import fs from "node:fs";

function servirDatabase() {
  return {
    name: "servir-database",
    configureServer(server) {
      server.middlewares.use("/database", (req, res) => {
        const ruta = req.url.split("?")[0];
        // La carpeta database está en la raíz del repo, un nivel arriba de /frontend
        const archivo = new URL("../database" + ruta, import.meta.url);

        if (!fs.existsSync(archivo) || fs.statSync(archivo).isDirectory()) {
          res.statusCode = 404;
          res.end();
          return;
        }

        // determinar el tipo de contenido según la extensión del archivo, para las imágenes PNG y los archivos JSON
        const tipo = ruta.endsWith(".png")
          ? "image/png"
          : "application/json; charset=utf-8";
        res.setHeader("Content-Type", tipo);
        fs.createReadStream(archivo).pipe(res);
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    servirDatabase(),
  ],
});
