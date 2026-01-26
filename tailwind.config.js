console.log("salam");
import { register } from "@swc-node/register/register"
import { readDefaultTsConfig } from "@swc-node/register/read-default-tsconfig"
import path from "path"
import tailwindConfig from "./tailwind.config.ts"

console.log("path", path);
console.log("__dirname", __dirname);
register(readDefaultTsConfig(path.join(__dirname, "tsconfig.json")))
// module.exports = require("./tailwind.config.ts").default
export default tailwindConfig;
