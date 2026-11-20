import { test, expect } from "@playwright/test";
const privatePaths = ["/giris", "/kayit", "/hesabim", "/mfa", "/yonetim", "/davetiye-bilgileri", "/davetiyelerim", "/davetiyelerim/demo/duzenle", "/davetiyelerim/demo/galeri", "/davetiyem/demo", "/davetiye/demo", "/davetiye/demo/opengraph-image", "/eposta-dogrula", "/sifremi-unuttum", "/sifre-sifirla", "/on-bilgilendirme-formu", "/mesafeli-satis-sozlesmesi", "/iptal-ve-iade", "/api/auth/register", "/api/auth/refresh", "/api/invitations", "/api/rsvp", "/api/admin/summary", "/api/public-gallery/demo/photo"];
test("server rejects private URLs and write requests, including forged headers", async ({ request }) => {
  for (const path of privatePaths) {
    for (const method of ["GET", "POST", "DELETE"]) {
      const response = await request.fetch(path, { method, headers: { "x-middleware-subrequest": "proxy:proxy:proxy:proxy:proxy", Authorization: "Bearer synthetic-invalid" } });
      expect(response.status(), `${method} ${path}`).toBe(404);
      expect(response.headers()["cache-control"]).toContain("no-store");
    }
  }
  for (const path of ["/", "/sablonlar", "/sablonlar/black-harlequin"]) {
    expect((await request.post(path, { headers: { "Next-Action": "synthetic-action" }, data: "test" })).status()).toBe(404);
  }
});
test("production catalogue works with no API and no sales markup", async ({ request }) => {
  for (const path of ["/", "/sablonlar", "/sablonlar/kategori/dugun", "/sablonlar/kategori/nisan", "/sablonlar/hikaye-kitabi", "/sablonlar/nikah-tezhibi", "/sablonlar/black-harlequin?etkinlik=nisan", "/gizlilik", "/cerez-politikasi", "/kvkk-aydinlatma-metni", "/kullanim-sartlari"]) {
    const r = await request.get(path); expect(r.status(), path).toBe(200);
    expect(r.headers()["content-security-policy"]).toContain("connect-src 'self';");
    expect(r.headers()["x-robots-tag"]).toContain("noindex");
    const html = await r.text();
    expect(html).not.toMatch(/Yayınlamadan önce|ŞİRKET UNVANI|Davetiyemi Yayınla|Ücretsiz Başla/);
    expect(html).not.toMatch(/href="\/(?:giris|kayit|yonetim|davetiye-bilgileri)(?:[?"/])/);
  }
});
test("stale account/draft values never enter samples; RSVP is demo; no API requests", async ({ page }) => {
  const apiRequests: string[] = [];
  await page.route("**/api/**", route => { apiRequests.push(new URL(route.request().url()).pathname); return route.abort(); });
  await page.addInitScript(() => {
    localStorage.setItem("zarify.auth", JSON.stringify({ token: "synthetic-expired", expiresAtUtc: "2000-01-01T00:00:00Z", user: { id: "test", firstName: "PRIVATE_SENTINEL", role: "admin" } }));
    localStorage.setItem("zarify.admin-session", "1");
    localStorage.setItem("zarify.invitationDraft", JSON.stringify({ brideName: "PRIVATE_SENTINEL", groomName: "PRIVATE_SENTINEL", venueName: "PRIVATE_SENTINEL", weddingDate: "2030-01-01", weddingTime: "12:00" }));
  });
  for (const path of ["/", "/sablonlar/hikaye-kitabi", "/sablonlar/nikah-tezhibi", "/sablonlar/black-harlequin"]) {
    await page.goto(path); await expect(page.locator("body")).not.toContainText("PRIVATE_SENTINEL");
    await expect(page.locator('a[href^="/kayit"],a[href^="/giris"],a[href^="/yonetim"]')).toHaveCount(0);
  }
  const form = page.locator("form");
  await form.locator('input[name="name"]').fill("DEMO_ONLY");
  await form.getByRole("button", { name: "Demoyu Dene" }).click();
  await expect(page.getByRole("status")).toContainText("Yanıtınız gönderilmedi veya kaydedilmedi");
  await expect.poll(() => apiRequests.length).toBe(0);
  const stored = await page.evaluate(() => Object.entries(localStorage));
  expect(stored.filter(([k]) => k.startsWith("zarify.rsvp."))).toHaveLength(0);
  expect(stored.find(([k]) => k === "zarify.invitationDraft")?.[1]).toContain("PRIVATE_SENTINEL");
});
for (const width of [390, 768, 1280]) {
  test(`responsive samples at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const slug of ["black-harlequin", "hikaye-kitabi", "nikah-tezhibi"]) {
      await page.goto(`/sablonlar/${slug}`);
      if (slug === "hikaye-kitabi") {
        await page.getByRole("button", { name: "Aç", exact: true }).click();
        await expect(page.getByRole("heading", { name: "Elif & Kerem" })).toBeVisible();
        const book = page.locator('[data-open="true"]');
        await expect.poll(() => book.evaluate(el => el.getAnimations({ subtree: true }).filter(a => a.playState === "running").length)).toBe(0);
        const heading = page.getByRole("heading", { name: "Elif & Kerem" });
        const bounds = await heading.boundingBox();
        expect(bounds).not.toBeNull();
        await heading.click({ position: { x: bounds!.width * 0.9, y: bounds!.height * 0.5 } });
        await expect(page.locator('span[aria-live="polite"]')).toHaveText(/2\s*\/\s*6/);
        await expect(page.getByRole("heading", { name: "Birlikte bir ömre" })).toBeVisible();
        const previousPage = page.getByRole("button", { name: "Önceki sayfa" });
        await previousPage.focus();
        await previousPage.press("Enter");
        await expect(page.locator('span[aria-live="polite"]')).toHaveText(/1\s*\/\s*6/);
      }
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      expect(await page.locator("img").evaluateAll(images => images.filter(image => image instanceof HTMLImageElement && image.complete && image.naturalWidth === 0).length)).toBe(0);
      await page.screenshot({ path: `../artifacts/showcase-${slug}-${width}.png` });
    }
  });
}
