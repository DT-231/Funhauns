import { copyFileSync, mkdirSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const dist = dirname(require.resolve("decap-cms/dist/decap-cms.js"));
const target = "public/admin/vendor";
mkdirSync(target, { recursive: true });
for (const file of readdirSync(dist)) {
  if (file.endsWith("decap-cms.js") || /\.(wasm|css|LICENSE\.txt)$/.test(file))
    copyFileSync(join(dist, file), join(target, file));
}
