
from playwright.sync_api import Page, expect, sync_playwright
import time

def verify_homepage(page: Page):
    # Go to the homepage
    page.goto("http://localhost:4000")

    # Wait for the page to load and animations to potentially start
    time.sleep(2)

    # Verify Hero Section text
    expect(page.get_by_text("The Voice")).to_be_visible()
    expect(page.get_by_text("Loud Silence is a")).to_be_visible()
    expect(page.get_by_text("LYRICIST")).to_be_visible()

    # Take a screenshot of the hero section
    page.screenshot(path="verification/hero.png")

    # Scroll down to project showcase
    page.mouse.wheel(0, 1000)
    time.sleep(2)
    expect(page.get_by_text("Latest Heat")).to_be_visible()
    page.screenshot(path="verification/showcase.png")

    # Scroll to Services
    page.mouse.wheel(0, 1000)
    time.sleep(2)
    expect(page.get_by_text("What We")).to_be_visible()
    page.screenshot(path="verification/services.png")

    # Scroll to Contact
    page.mouse.wheel(0, 1000)
    time.sleep(2)
    expect(page.get_by_text("Let's Make")).to_be_visible()
    page.screenshot(path="verification/contact.png")

if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page(viewport={'width': 1280, 'height': 720})
        try:
            verify_homepage(page)
        finally:
            browser.close()
