"""Local visual and interaction smoke check. Run with: python scripts/check_site.py"""
import asyncio
from pathlib import Path
from playwright.async_api import async_playwright

BASE = "http://127.0.0.1:4173"
OUT = Path("qa-artifacts")
ROUTES = [
    "/", "/reparatii", "/reparatii/inlocuire-folie-display", "/reparatii/inlocuire-baterie",
    "/reparatii/conector-incarcare", "/reparatii/placa-de-baza", "/reparatii/camere-foto",
    "/reparatii/probleme-sunet", "/reparatii/probleme-software",
    "/reparatii/diagnosticare-telefon", "/reparatii/transfer-date-telefoane",
    "/reparatii/recuperare-date", "/preturi", "/atelier", "/despre-noi",
    "/contact", "/confidentialitate", "/cookies", "/nu-exista",
]
WIDTHS = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920]


async def main():
    OUT.mkdir(exist_ok=True)
    issues = []
    async with async_playwright() as playwright:
        browser = await playwright.chromium.launch(
            headless=True,
            executable_path=r"C:\Program Files\Google\Chrome\Application\chrome.exe",
        )
        page = await browser.new_page(viewport={"width": 1440, "height": 900}, device_scale_factor=1)
        page.on("pageerror", lambda error: issues.append(f"JS: {error}"))
        for route in ROUTES:
            response = await page.goto(BASE + route, wait_until="networkidle")
            heading = await page.locator("h1").first.text_content()
            if not response or response.status != 200 or not heading:
                issues.append(f"Route failed: {route}: {response.status if response else 'no response'}")
            broken = await page.locator("img").evaluate_all("els => els.filter(img => img.complete && img.naturalWidth === 0).map(img => img.alt)")
            if broken:
                issues.append(f"Broken images on {route}: {broken}")
            if route in ("/reparatii", "/despre-noi", "/contact"):
                for img in await page.locator("img").all():
                    await img.scroll_into_view_if_needed()
                    await img.evaluate('(node) => node.decode().catch(() => {})')
                if route == "/contact":
                    await page.locator(".contact-map-frame iframe").scroll_into_view_if_needed()
                    await page.wait_for_timeout(1500)
                await page.evaluate('window.scrollTo(0, 0)')
                await page.screenshot(path=str(OUT / f"new-{route[1:]}.png"), full_page=True)
        for route, expected in (
            ("/reparatii/inlocuire-baterie", "risc de incendiu sau explozie"),
            ("/reparatii/conector-incarcare", "se descarcă în timp ce este conectat"),
            ("/reparatii/camere-foto", "LiDAR cu infraroșu"),
            ("/reparatii/probleme-software", "malware sau viruși"),
            ("/reparatii/transfer-date-telefoane", "contacte, fotografii și fișiere"),
        ):
            await page.goto(BASE + route, wait_until="domcontentloaded")
            if expected not in (await page.locator("main").text_content() or ""):
                issues.append(f"Missing updated service copy: {route}")
        for old, new in (("inlocuire-display", "inlocuire-folie-display"), ("reparatii-tablete", "transfer-date-telefoane")):
            await page.goto(BASE + "/reparatii/" + old, wait_until="domcontentloaded")
            await page.wait_for_url("**/reparatii/" + new)
        for width in WIDTHS:
            await page.set_viewport_size({"width": width, "height": 900})
            await page.goto(BASE, wait_until="networkidle")
            overflow = await page.evaluate("document.documentElement.scrollWidth > window.innerWidth")
            if overflow:
                issues.append(f"Horizontal overflow: {width}px")
            if width in (390, 1440):
                for img in await page.locator('img').all():
                    await img.scroll_into_view_if_needed()
                    await img.evaluate('(node) => node.decode().catch(() => {})')
                await page.evaluate('window.scrollTo(0, 0)')
                await page.screenshot(path=str(OUT / f"home-{width}.png"), full_page=True)
        await page.set_viewport_size({"width": 390, "height": 844})
        await page.goto(BASE + "/preturi", wait_until="networkidle")
        await page.get_by_label("Marca telefonului").select_option("altul")
        await page.get_by_label("Scrie marca").fill("Samsung")
        await page.get_by_label("Modelul telefonului").fill("Galaxy S23")
        await page.get_by_label("Tipul de reparație").select_option("inlocuire-folie-display")
        if "SAMSUNG GALAXY S23" not in (await page.locator(".price-result").text_content()).upper():
            issues.append("Pricing inquiry did not update")
        await page.get_by_label("Marca telefonului").select_option("Apple")
        if await page.get_by_label("Marca telefonului").locator("option").count() != 17:
            issues.append("Expected 15 phone brands plus placeholder and other brand")
        await page.get_by_label("Tipul de reparație").select_option("alta-problema")
        if not await page.get_by_label("Mesajul tău").is_visible():
            issues.append("Other problem message did not open")
        await page.get_by_label("Mesajul tău").fill("Telefonul se oprește singur")
        whatsapp_link = await page.get_by_role("link", name="Trimite pe WhatsApp").get_attribute("href")
        if not whatsapp_link or "Telefonul%20se%20opre%C8%99te%20singur" not in whatsapp_link:
            issues.append("Other problem was not included in the WhatsApp message")
        await page.screenshot(path=str(OUT / "pricing-390.png"), full_page=True)
        await page.goto(BASE + "/contact", wait_until="networkidle")
        await page.wait_for_function("() => Object.keys(document.querySelector('.contact-request-form') || {}).some(key => key.startsWith('__reactFiber$'))")
        map_frame = page.locator(".contact-map-frame iframe")
        if await map_frame.count() != 1 or "47.7421599" not in (await map_frame.get_attribute("src") or ""):
            issues.append("Contact map does not point to the supplied location")
        await page.evaluate("window.__opened = ''; window.open = url => { window.__opened = url; return null; }")
        await page.get_by_label("Nume", exact=True).fill("Popescu")
        await page.get_by_label("Prenume", exact=True).fill("Ana")
        await page.get_by_label("Număr de telefon").fill("0712345678")
        await page.get_by_label("Problema", exact=True).fill("Telefonul nu se încarcă")
        await page.get_by_role("button", name="Trimite mesaj").click()
        opened = await page.evaluate("window.__opened")
        if not opened or "Popescu" not in opened or "0712345678" not in opened or "Telefonul%20nu%20se" not in opened:
            issues.append(f"Contact form did not prepare a complete WhatsApp message: {opened!r}")
        await page.screenshot(path=str(OUT / "contact-390.png"), full_page=True)
        await page.goto(BASE + "/reparatii/placa-de-baza", wait_until="networkidle")
        await page.get_by_role("link", name="Contactează").click()
        if not page.url.endswith("/contact"):
            issues.append("Service contact button did not open Contact page")
        await page.goto(BASE + "/atelier", wait_until="networkidle")
        for img in await page.locator('img').all():
            await img.scroll_into_view_if_needed()
            await img.evaluate('(node) => node.decode().catch(() => {})')
        await page.evaluate('window.scrollTo(0, 0)')
        await page.screenshot(path=str(OUT / "workshop-390.png"), full_page=True)
        await page.get_by_role("button", name="Mărește imaginea").first.click()
        if not await page.get_by_role("dialog", name="Imagine mărită din atelier").is_visible():
            issues.append("Workshop lightbox did not open")
        await page.keyboard.press("Escape")
        if await page.get_by_role("dialog", name="Imagine mărită din atelier").count():
            issues.append("Workshop lightbox did not close")
        await page.goto(BASE, wait_until="networkidle")
        await page.get_by_role("button", name="Deschide meniul").click()
        if not await page.get_by_role("dialog", name="Meniu de navigare").is_visible():
            issues.append("Mobile menu did not open")
        await page.keyboard.press("Escape")
        if await page.get_by_role("dialog", name="Meniu de navigare").count():
            issues.append("Mobile menu did not close")
        await browser.close()
    print(f"Checked {len(ROUTES)} routes and {len(WIDTHS)} viewport widths.")
    print("Issues:", issues[:12] or "none")
    if len(issues) > 12:
        print(f"... and {len(issues) - 12} more")
    if issues:
        raise SystemExit(1)


if __name__ == "__main__":
    asyncio.run(main())
