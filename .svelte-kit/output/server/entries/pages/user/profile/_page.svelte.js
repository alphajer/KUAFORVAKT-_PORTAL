import { e as escape_html, a as attr, c as attr_class } from "../../../../chunks/index.js";
import { N as Navbar } from "../../../../chunks/Navbar.js";
import { I as InfoIcon } from "../../../../chunks/info.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    Navbar($$renderer2, { title: "Profil" });
    $$renderer2.push(`<!----> <div class="p-6"><div class="mb-6"><h1 class="text-2xl font-bold text-gray-800">Profil Bilgilerim</h1> <p class="text-gray-500">Kullanıcı bilgilerinizi görüntüleyin</p></div> <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6"><div class="flex items-center gap-6 mb-6 pb-6 border-b border-gray-200"><div class="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center"><span class="text-3xl text-primary-600 font-bold">${escape_html(data.user.name.charAt(0))}</span></div> <div><h2 class="text-xl font-semibold text-gray-800">${escape_html(data.user.name)}</h2> <p class="text-gray-500">BerberVakti | KuaförVakti Üyesi</p></div></div> <div class="grid grid-cols-1 md:grid-cols-2 gap-6"><div><label class="block text-sm font-medium text-gray-500 mb-1">Telefon Numarası</label> <p class="text-gray-800">${escape_html(data.user.tel_no || "-")}</p></div> <div><label class="block text-sm font-medium text-gray-500 mb-1">Slug Kodu</label> <p class="text-gray-800 font-mono">${escape_html(data.user.slug_code || "-")}</p></div> <div class="md:col-span-2"><label class="block text-sm font-medium text-gray-500 mb-1">Site Adresi</label> <p class="text-gray-800">`);
    if (data.user.url) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<a${attr("href", data.user.url)} target="_blank" class="text-primary-600 hover:underline">${escape_html(data.user.url)}</a>`);
    } else {
      $$renderer2.push("<!--[-1-->");
      $$renderer2.push(`-`);
    }
    $$renderer2.push(`<!--]--></p></div> <div><label class="block text-sm font-medium text-gray-500 mb-1">Hesap Durumu</label> <span${attr_class(`px-2 py-1 text-sm font-medium rounded-full ${data.user.is_active ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`)}>${escape_html(data.user.is_active ? "Aktif" : "Pasif")}</span></div> <div><label class="block text-sm font-medium text-gray-500 mb-1">Üyelik Tarihi</label> <p class="text-gray-800">${escape_html(data.user.created_at ? new Date(data.user.created_at).toLocaleDateString("tr-TR") : "-")}</p></div></div></div> <div class="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-6"><div class="flex items-start gap-3"><img${attr("src", InfoIcon)} alt="" class="w-6 h-6"/> <div><h3 class="font-semibold text-blue-800">Bilgi</h3> <p class="text-sm text-blue-700 mt-1">Profil bilgilerinizi değiştirmek için admin panelinden talep oluşturabilirsiniz. Slug kodunuz ve site adresiniz public olarak görüntülenir.</p></div></div></div></div>`);
  });
}
export {
  _page as default
};
