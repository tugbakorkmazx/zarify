import Link from "next/link";
export function ShowcaseInformation({ title }: { title: string }) {
  return <main className="paper-ground min-h-svh px-5 py-12 text-soot"><article className="mx-auto max-w-3xl">
    <Link href="/" className="underline">← Zarify</Link><h1 className="my-8 font-display text-4xl">{title}</h1>
    <div className="space-y-5 font-body text-lg leading-relaxed">
      <p>Zarify’ın bu sürümü dijital davetiye tasarımlarının tanıtımı içindir. Üyelik, sipariş, ödeme ve gerçek katılım bildirimi kabul edilmez.</p>
      <p>Önizlemelerdeki isimler, tarihler ve mekânlar örnek içeriktir. Demo formlarındaki bilgiler sunucuya gönderilmez ve kaydedilmez.</p>
      <p>Tanıtım sayfaları reklam veya analiz çerezi yerleştirmez. Dil tercihi sayfa içinde tutulur; örnek zarf animasyonu oturum belleğini kullanabilir. Barındırma hizmeti, siteyi sunmak ve güvenliğini sağlamak için bağlantı ve istek günlükleri işleyebilir.</p>
      <p>Bu tanıtım sürümü bir satış veya hizmet sözleşmesi oluşturmaz. Müşteri işlemleri ayrı bir yayın aşamasında açılacaktır.</p>
    </div></article></main>;
}
