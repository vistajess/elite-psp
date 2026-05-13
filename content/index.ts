// Registry of all model configs in this deployment.
// When forking the template for a new model:
//   1. Delete the line below
//   2. Add: export { config as <slug> } from "./<slug>/config";
export { config as mae } from "./mae/config";
