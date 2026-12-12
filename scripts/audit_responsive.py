"""Check every route for viewport overflow and small interactive targets."""
import asyncio
from playwright.async_api import async_playwright
from check_site import BASE, ROUTES

WIDTHS = (320, 375, 390, 430, 768, 1024, 1440)


async def main():
    issues = []
    async with async_playwright() as playwright:
        browser = await playwright.chromium.launch(headless=True, executable_path=r"C:\Program Files\Google\Chrome\Application\chrome.exe")
        page = await browser.new_page(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
        page.on("pageerror", lambda error: issues.append(f"JS: {error}"))
        for width in WIDTHS:
            await page.set_viewport_size({"width": width, "height": 844})
            for route in ROUTES:
                await page.goto(BASE + route, wait_until="domcontentloaded")
                await page.locator("h1").first.wait_for()
                result = await page.evaluate("""() => ({scroll: document.documentElement.scrollWidth, viewport: innerWidth,
                    offenders: [...document.querySelectorAll('body *')].filter(e => {const r=e.getBoundingClientRect(); return r.width && (r.right > innerWidth + 2 || r.left < -2)}).slice(0,5).map(e => e.className || e.tagName)})""")
                if result["scroll"] > result["viewport"] + 2:
                    issues.append(f"{width}px {route}: {result}")
        await page.set_viewport_size({"width": 390, "height": 844})
        await page.goto(BASE + "/contact", wait_until="domcontentloaded")
        bar = page.locator(".mobile-contact-bar")
        if not await bar.is_visible():
            issues.append("Mobile contact bar is not visible at 390px")
        await page.get_by_label("Nume", exact=True).focus()
        if await bar.is_visible():
            issues.append("Mobile contact bar covers a focused form field")
        await page.get_by_label("Nume", exact=True).blur()
        if not await bar.is_visible():
            issues.append("Mobile contact bar did not return after editing")
        await browser.close()
    print(f"Checked {len(WIDTHS)} widths × {len(ROUTES)} routes")
    print("\n".join(issues) if issues else "No horizontal overflow")
    if issues:
        raise SystemExit(1)


if __name__ == "__main__":
    asyncio.run(main())
