// Convierte dist-artifact/index.html en el formato que publica un Artifact:
// sin <!doctype>/<html>/<head>/<body>, con <title> y estilos al principio.
import { readFileSync, writeFileSync } from "node:fs";

const html = readFileSync("dist-artifact/index.html", "utf8");
const head = html.match(/<head>([\s\S]*?)<\/head>/)[1]
  .replace(/<meta charset[^>]*>/i, "")
  .replace(/<meta name="viewport"[^>]*>/i, "");
const body = html.match(/<body>([\s\S]*?)<\/body>/)[1];
// Los scripts de módulo se mueven al final para que el #root exista al ejecutarse.
const scripts = [];
const headSinScripts = head.replace(/<script\b[\s\S]*?<\/script>/g, (s) => (scripts.push(s), ""));
writeFileSync("dist-artifact/cafe-candela.html", `${headSinScripts.trim()}\n${body.trim()}\n${scripts.join("\n")}\n`);
console.log("dist-artifact/cafe-candela.html listo");
