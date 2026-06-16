import { h as head, a as attr, c as attr_class, d as derived } from "../../../chunks/index.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let phone = "";
    const isValidPhone = derived(() => /^5\d{9}$/.test(phone));
    head("md5u01", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Giriş - BerberVakti | KuaförVakti</title>`);
      });
    });
    $$renderer2.push(`<div class="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center p-4"><div class="w-full max-w-md"><div class="text-center mb-8"><h1 class="text-4xl font-bold text-primary-400 mb-2">BerberVakti | KuaförVakti</h1> <p class="text-gray-400">Telefon numaranızla giriş yapın</p></div> <div class="bg-gray-800 rounded-2xl shadow-xl p-8 border border-gray-700">`);
    {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> `);
    {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<div class="space-y-6"><div><label for="phone" class="block text-sm font-medium text-gray-300 mb-2">Telefon Numarası</label> <input type="tel" id="phone"${attr("value", phone)} inputmode="numeric" pattern="[5][0-9]*" maxlength="10" placeholder="5xx xxx xx xx" class="w-full px-4 py-3 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-center text-lg tracking-wider"/> <p class="mt-2 text-xs text-gray-500">Başında 0 veya + olmadan girin</p></div> <button type="button"${attr("disabled", !isValidPhone(), true)}${attr_class(`w-full py-3 px-4 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${isValidPhone() ? "bg-primary-600 hover:bg-primary-700 text-white" : "bg-gray-700 text-gray-400"}`)}>Kod Gönder</button></div>`);
    }
    $$renderer2.push(`<!--]--></div> <p class="mt-6 text-center text-sm text-gray-500">BerberVakti | KuaförVakti'ne hoş geldiniz</p></div></div>`);
  });
}
export {
  _page as default
};
