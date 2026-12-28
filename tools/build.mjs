// 흩어진 파일을, 두 번 누르면 바로 열리는 한 파일로 묶는다
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const read = (path) => readFileSync(path, "utf8");
const imports = Object.fromEntries(["main", "timer", "view", "alarm"].map((name) => {
  const code = read(`src/${name}.js`).replace(/(["'])\.\/(\w+)\.js\1/g, '"app/$2.js"');
  return [`app/${name}.js`, "data:text/javascript;charset=utf-8," + encodeURIComponent(code)];
}));
let page = read("index.html").replace(/<link rel="stylesheet" href="([^"]+)">/g, (_, path) => `<style>\n${read(path)}</style>`);
page = page.replace("</head>", () => `<script type="importmap">${JSON.stringify({ imports })}</script>\n</head>`).replace('"./src/main.js"', '"app/main.js"');
mkdirSync("final", { recursive: true });
writeFileSync("final/classroom-timer.html", page);
