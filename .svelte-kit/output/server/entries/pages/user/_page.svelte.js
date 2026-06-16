import { e as escape_html, c as attr_class, b as ensure_array_like, a as attr, d as derived } from "../../../chunks/index.js";
import { N as Navbar } from "../../../chunks/Navbar.js";
const AlertTriangleIcon = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='currentColor'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%20class='feather%20feather-alert-triangle'%3e%3cpath%20d='M10.29%203.86L1.82%2018a2%202%200%200%200%201.71%203h16.94a2%202%200%200%200%201.71-3L13.71%203.86a2%202%200%200%200-3.42%200z'%3e%3c/path%3e%3cline%20x1='12'%20y1='9'%20x2='12'%20y2='13'%3e%3c/line%3e%3cline%20x1='12'%20y1='17'%20x2='12.01'%20y2='17'%3e%3c/line%3e%3c/svg%3e";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    const daysRemaining = derived(() => () => {
      if (!data.subscription) return 0;
      const now = /* @__PURE__ */ new Date();
      const expires = new Date(data.subscription.expires_at);
      const diff = expires.getTime() - now.getTime();
      return Math.max(0, Math.ceil(diff / (1e3 * 60 * 60 * 24)));
    });
    Navbar($$renderer2, { title: "Ana Sayfa" });
    $$renderer2.push(`<!----> <div class="p-6"><div class="mb-6"><h1 class="text-2xl font-bold text-gray-800">Hoş Geldiniz, ${escape_html(data.user.name)}</h1> <p class="text-gray-500">BerberVakti | KuaförVakti portalinize hoş geldiniz</p></div> `);
    if (data.subscription) {
      $$renderer2.push("<!--[0-->");
      const plan = data.plan;
      $$renderer2.push(`<div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6"><div class="flex items-center justify-between mb-4"><div><h2 class="text-lg font-semibold text-gray-800">${escape_html(plan?.name)} Paketi</h2> <p class="text-sm text-gray-500">${escape_html(data.subscription.billing_period === "yearly" ? "Yıllık" : "Aylık")} Abonelik</p></div> <span${attr_class(`px-3 py-1 text-sm font-medium rounded-full ${data.subscription.status === "active" ? "bg-green-100 text-green-700" : data.subscription.status === "trial" ? "bg-blue-100 text-blue-700" : "bg-red-100 text-red-700"}`)}>${escape_html(data.subscription.status === "active" ? "Aktif" : data.subscription.status === "trial" ? "Deneme" : "Süresi Dolmuş")}</span></div> <div class="grid grid-cols-1 md:grid-cols-3 gap-6"><div class="text-center p-4 bg-gray-50 rounded-lg"><p class="text-sm text-gray-500 mb-1">Kalan Gün</p> <p class="text-3xl font-bold text-primary-600">${escape_html(daysRemaining()())}</p> <p class="text-xs text-gray-400">gün</p></div> <div class="text-center p-4 bg-gray-50 rounded-lg"><p class="text-sm text-gray-500 mb-1">Ödenen Tutar</p> <p class="text-3xl font-bold text-gray-800">${escape_html(Number(data.subscription.price_paid).toLocaleString("tr-TR"))}</p> <p class="text-xs text-gray-400">₺</p></div> <div class="text-center p-4 bg-gray-50 rounded-lg"><p class="text-sm text-gray-500 mb-1">Bitiş Tarihi</p> <p class="text-xl font-bold text-gray-800">${escape_html(new Date(data.subscription.expires_at).toLocaleDateString("tr-TR"))}</p></div></div></div> `);
      if (data.planFeatures.length > 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6"><h3 class="text-lg font-semibold text-gray-800 mb-4">Paket Özellikleri</h3> <div class="grid grid-cols-1 md:grid-cols-2 gap-3"><!--[-->`);
        const each_array = ensure_array_like(data.planFeatures);
        for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
          let feature = each_array[$$index];
          $$renderer2.push(`<div class="flex items-center gap-3"><span class="text-green-500">${escape_html(feature.feature_value === "true" ? "✓" : feature.feature_value === "false" ? "✗" : "•")}</span> <span class="text-gray-700">${escape_html(feature.feature_label)}</span> `);
          if (feature.feature_value && feature.feature_value !== "true" && feature.feature_value !== "false") {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<span class="text-gray-500">(${escape_html(feature.feature_value)})</span>`);
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--></div>`);
        }
        $$renderer2.push(`<!--]--></div></div>`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]-->`);
    } else {
      $$renderer2.push("<!--[-1-->");
      $$renderer2.push(`<div class="bg-yellow-50 border border-yellow-200 rounded-xl p-6"><div class="flex items-center gap-3"><img${attr("src", AlertTriangleIcon)} alt="" class="w-6 h-6"/> <div><h2 class="font-semibold text-yellow-800">Aktif Aboneliğiniz Yok</h2> <p class="text-sm text-yellow-700 mt-1">Abonelik paketinizi görüntülemek veya yeni bir paket satın almak için admin ile iletişime geçin.</p></div></div></div>`);
    }
    $$renderer2.push(`<!--]--></div>`);
  });
}
export {
  _page as default
};
