import { mkdir, writeFile } from "node:fs/promises";
const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Statically Aligned</title>
  </head>
  <body>
    <main>
      <h1>Hello, world!</h1>
    </main>
  </body>
</html>
`;
await mkdir("dist", { recursive: true });
await writeFile("dist/index.html", html);
