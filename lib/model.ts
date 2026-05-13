import { ModelConfigSchema, type ModelConfig } from "./types";

function loadModel(): ModelConfig {
  const slug = process.env.MODEL_SLUG;

  if (!slug) {
    throw new Error(
      "MODEL_SLUG is not set.\n" +
        "Add MODEL_SLUG=<slug> to .env.local for local dev, " +
        "or set it in Vercel environment variables for production."
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const registry = require("../content") as Record<string, unknown>;
  const raw = registry[slug];

  if (raw === undefined) {
    throw new Error(
      `No model registered for slug "${slug}".\n` +
        `Add the following line to content/index.ts:\n` +
        `  export { config as ${slug} } from "./${slug}/config";`
    );
  }

  return ModelConfigSchema.parse(raw);
}

// Evaluated once at build time (SSG) or server startup.
export const model = loadModel();
