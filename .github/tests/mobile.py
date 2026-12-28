"""Offline mobile smoke tests. Run from repo root with Playwright and Chromium."""
import re
from pathlib import Path
from shutil import which
from urllib.parse import unquote, urlsplit

from playwright.sync_api import sync_playwright

BASE = 'https://la-tasca-santori.pages.dev'


def serve(route):
    request = route.request
    url = urlsplit(request.url)
    if url.netloc != urlsplit(BASE).netloc or request.method != 'GET':
        return route.abort()
    file = Path(unquote(url.path[1:])).resolve()
    if not file.is_relative_to(Path.cwd()):
        return route.abort()
    if file.is_dir():
        file = file / 'index.html'
    elif not file.suffix:
        file = file.with_suffix('.html')
    if file.is_file():
        return route.fulfill(path=file)
    route.fulfill(status=404, path='404.html')


urls = re.findall('<loc>(.*?)</loc>', Path('sitemap.xml').read_text())
urls.extend(BASE + path for path in [
    '/?lang=en', '/?lang=pt', '/cartas?restaurante=santori&lang=pt&utm_source=qr',
    '/reservas?restaurante=Santori&fecha=2026-12-31',
    '/reservas?restaurante=La%20Tasca', '/missing-test',
])
errors = []
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=which('chromium'))
    for url in urls:
        page = browser.new_page(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True)
        page.set_default_timeout(4000)
        page.route('**/*', serve)
        page.on('pageerror', lambda exc: errors.append(str(exc)))
        page.add_init_script("""
          window.lcp = window.shift = 0;
          new PerformanceObserver(list => list.getEntries().forEach(e => window.lcp = e.startTime))
            .observe({type:'largest-contentful-paint', buffered:true});
          new PerformanceObserver(list => list.getEntries().forEach(e => {
            if (!e.hadRecentInput) window.shift += e.value;
          })).observe({type:'layout-shift', buffered:true});
        """)
        response = page.goto(url)
        page.wait_for_timeout(800)
        assert response.status == (404 if 'missing-test' in url else 200)
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), url
        assert page.locator('img:not([alt])').count() == 0
        assert page.locator('h1').count() == 1
        print(url[len(BASE):], page.evaluate('[window.lcp, window.shift]'), flush=True)
        if urlsplit(url).path == '/':
            assert page.locator('.review-grid a').count() == 3
            assert page.locator('#guest-reviews-title').inner_text() in [
                'Opiniones y reconocimientos', 'Reviews and awards', 'Avaliações e reconhecimentos']
            assert page.locator('#fi26-takeaway-notice').count() == 1
            page.locator('.home-brand-reserve').last.evaluate('el => el.click()')
            assert page.locator('#cl-reservation-dialog').is_visible()
            assert 'restaurante=Santori' in page.locator('#cl-reservation-dialog iframe').get_attribute('src')
        elif 'cartas?' in url:
            assert page.locator('#readerTitle').inner_text() == 'Santori'
            page.locator('[data-restaurant=tasca]').first.evaluate('el => el.click()')
            assert page.locator('#readerTitle').inner_text() == 'La Tasca'
            assert 'utm_source=qr' in page.url and 'lang=pt' in page.url
        elif 'reservas?' in url:
            assert page.locator('[name=venue]').input_value() == ('Santori' if 'Santori' in url else 'La Tasca')
        elif url.endswith('/pedidos'):
            page.locator('[data-card-step="1"]').first.evaluate('el => el.click()')
            assert page.locator('#qtyTotal').text_content() == '1'
        elif url.endswith(('/la-tasca/', '/santori/')):
            page.locator('a[href^="https://wa.me/"]').first.evaluate('el => el.click()')
            assert page.locator('.locality-dialog').is_visible()
        assert not errors, errors
        page.close()
    browser.close()
