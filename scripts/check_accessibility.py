"""Automated WCAG spot check on representative pages."""
import asyncio
from pathlib import Path
from playwright.async_api import async_playwright

BASE = "http://127.0.0.1:4173"
AXE = Path("node_modules/axe-core/axe.min.js").resolve()


async def main():
    findings = []
    async with async_playwright() as playwright:
        browser = await playwright.chromium.launch(
            headless=True,
            executable_path=r"C:\Program Files\Google\Chrome\Application\chrome.exe",
        )
        for width in (390, 1440):
            page = await browser.new_page(viewport={"width": width, "height": 900})
            for route in ("/", "/preturi", "/atelier", "/contact"):
                await page.goto(BASE + route, wait_until="networkidle")
                await page.add_script_tag(path=str(AXE))
                result = await page.evaluate("""async () => axe.run(document, {
                  runOnly: { type: 'tag', values: ['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa'] }
                })""")
                for violation in result["violations"]:
                    findings.append((width, route, violation["id"], violation["impact"],
                                     [node["target"] for node in violation["nodes"][:3]]))
            await page.close()
        await browser.close()
    print("WCAG findings:")
    for finding in findings:
        print(str(finding).encode('ascii', 'backslashreplace').decode())
    print(f"Total violations: {len(findings)}")


if __name__ == "__main__":
    asyncio.run(main())
