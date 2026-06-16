import { b as ensure_array_like, e as escape_html, c as attr_class, a as attr } from "../../../../chunks/index.js";
import { N as Navbar } from "../../../../chunks/Navbar.js";
import { C as CreditCardIcon } from "../../../../chunks/credit-card.js";
import { I as InfoIcon } from "../../../../chunks/info.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    Navbar($$renderer2, { title: "Ödemeler" });
    $$renderer2.push(`<!----> <div class="p-6"><div class="mb-6"><h1 class="text-2xl font-bold text-gray-800">Ödeme Geçmişi</h1> <p class="text-gray-500">Tüm ödemelerinizi görüntüleyin</p></div> <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">`);
    if (data.payments.length > 0) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<table class="w-full"><thead class="bg-gray-50"><tr><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tarih</th><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tür</th><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tutar</th><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Durum</th><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Yöntem</th><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Not</th></tr></thead><tbody class="divide-y divide-gray-200"><!--[-->`);
      const each_array = ensure_array_like(data.payments);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let payment = each_array[$$index];
        $$renderer2.push(`<tr class="hover:bg-gray-50"><td class="px-6 py-4 text-sm text-gray-800">${escape_html(new Date(payment.created_at).toLocaleDateString("tr-TR"))}</td><td class="px-6 py-4"><span${attr_class(`px-2 py-1 text-xs font-medium rounded-full ${payment.payment_type === "online" ? "bg-blue-100 text-blue-700" : "bg-green-100 text-green-700"}`)}>${escape_html(payment.payment_type === "online" ? "Online" : "Elden")}</span></td><td class="px-6 py-4"><span class="font-medium text-gray-800">${escape_html(Number(payment.amount).toLocaleString("tr-TR"))} ${escape_html(payment.currency || "₺")}</span></td><td class="px-6 py-4"><span${attr_class(`px-2 py-1 text-xs font-medium rounded-full ${payment.payment_status === "completed" ? "bg-green-100 text-green-700" : payment.payment_status === "pending" ? "bg-yellow-100 text-yellow-700" : "bg-red-100 text-red-700"}`)}>${escape_html(payment.payment_status)}</span></td><td class="px-6 py-4 text-sm text-gray-500">${escape_html(payment.payment_method || "-")} `);
        if (payment.card_last_four) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<span class="text-gray-400">(••••${escape_html(payment.card_last_four)})</span>`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> `);
        if (payment.received_by) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<span class="text-gray-400">(${escape_html(payment.received_by)})</span>`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></td><td class="px-6 py-4 text-sm text-gray-500 max-w-[200px] truncate">${escape_html(payment.notes || "-")}</td></tr>`);
      }
      $$renderer2.push(`<!--]--></tbody></table>`);
    } else {
      $$renderer2.push("<!--[-1-->");
      $$renderer2.push(`<div class="p-8 text-center text-gray-500"><img${attr("src", CreditCardIcon)} alt="" class="w-10 h-10 mb-3"/> <p>Henüz ödeme kaydınız bulunmuyor.</p></div>`);
    }
    $$renderer2.push(`<!--]--></div> <div class="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-6"><div class="flex items-start gap-3"><img${attr("src", InfoIcon)} alt="" class="w-6 h-6"/> <div><h3 class="font-semibold text-blue-800">Ödeme Bildirimi</h3> <p class="text-sm text-blue-700 mt-1">Elden ödeme yaptıysanız veya yeni bir ödeme bildirimi göndermek istiyorsanız, admin ile iletişime geçin veya destek talebi oluşturun.</p></div></div></div></div>`);
  });
}
export {
  _page as default
};
