import * as server from '../entries/pages/user/_layout.server.ts.js';

export const index = 3;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/user/_layout.svelte.js')).default;
export { server };
export const server_id = "src/routes/user/+layout.server.ts";
export const imports = ["_app/immutable/nodes/3.Dw-IRmHF.js"];
export const stylesheets = [];
export const fonts = [];
