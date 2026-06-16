import { e as escape_html } from "./index.js";
import "clsx";
function Navbar($$renderer, $$props) {
  const { title } = $$props;
  $$renderer.push(`<header class="bg-white shadow-sm border-b border-gray-200"><div class="px-6 py-4"><h2 class="text-xl font-semibold text-gray-800">${escape_html(title)}</h2></div></header>`);
}
export {
  Navbar as N
};
