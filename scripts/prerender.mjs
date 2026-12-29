import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import React from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

const server = await createServer({
  server: { middlewareMode: true },
  appType: "custom",
});

try {
  const { default: App } = await server.ssrLoadModule("/src/App.jsx");
  const markup = renderToString(React.createElement(App));
  const htmlPath = join(process.cwd(), "dist", "index.html");
  const html = readFileSync(htmlPath, "utf8");
  const root = '<div id="root"></div>';

  if (!html.includes(root)) {
    throw new Error("Expected an empty #root element in the Vite HTML shell.");
  }

  writeFileSync(htmlPath, html.replace(root, `<div id="root">${markup}</div>`), "utf8");
  console.log(`Pre-rendered ${markup.length.toLocaleString()} characters of portfolio HTML.`);
} finally {
  await server.close();
}
