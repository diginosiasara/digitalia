// Copia la web (index.html, manifest, sw.js, iconos) a android/www
const fs = require("fs"), path = require("path");
const raiz = path.join(__dirname, ".."), www = path.join(__dirname, "www");
fs.rmSync(www, { recursive: true, force: true }); fs.mkdirSync(www, { recursive: true });
for (const f of ["index.html", "manifest.webmanifest", "sw.js"]) fs.copyFileSync(path.join(raiz, f), path.join(www, f));
fs.cpSync(path.join(raiz, "icons"), path.join(www, "icons"), { recursive: true });
console.log("Web copiada a android/www");
