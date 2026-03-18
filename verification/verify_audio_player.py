from playwright.sync_api import sync_playwright, expect

def test_audio_player(page):
    page.goto("http://localhost:4000")
    page.wait_for_load_state("networkidle")

    # Use a more specific locator for the play button
    # It's inside the hero section, has a red background, and is circular
    play_button = page.locator("section button.w-24.h-24").first

    # Or just use the one with the Play icon
    # play_button = page.locator("button:has(svg.lucide-play)")

    print("Taking initial screenshot...")
    page.screenshot(path="verification/1_initial_state.png")

    print("Clicking play button...")
    play_button.click()

    page.wait_for_timeout(1000)

    print("Taking playing screenshot...")
    page.screenshot(path="verification/2_playing_state.png")

if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        try:
            test_audio_player(page)
        except Exception as e:
            print(f"Error: {e}")
            page.screenshot(path="verification/error.png")
        finally:
            browser.close()
