"""Pruebas sin red desde la raíz del sitio. Requiere beautifulsoup4 y Pillow."""
import json
import re
import xml.etree.ElementTree as ET
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit

from bs4 import BeautifulSoup
from PIL import Image

BASE = 'https://la-tasca-santori.pages.dev/'
pages = {p: BeautifulSoup(p.read_text(), 'html.parser') for p in Path('.').rglob('*.html')}


def local(url):
    path = Path(unquote(urlsplit(url).path.lstrip('/')))
    if path.is_dir():
        return path / 'index.html'
    return path if path.suffix else path.with_suffix('.html')


def one(doc, selector):
    matches = doc.select(selector)
    assert len(matches) == 1, selector
    return matches[0]


links = set()
for path, doc in pages.items():
    source = BASE + str(path)
    for asset in re.findall(r"""url\(['"]?([^'"\)\s][^'"\)]{0,140})['"]?\)""", path.read_text()):
        if not asset.startswith(('#', 'data:')):
            assert local(urljoin(source, asset)).is_file(), (path, asset)
    for tag in doc.select('a[href], link[href], [src], [poster], [data-holiday-src]'):
        for key in ('href', 'src', 'poster', 'data-holiday-src'):
            if not tag.get(key):
                continue
            target = urljoin(source, tag[key])
            if urlsplit(target).hostname == 'wa.me':
                assert urlsplit(target).path in ('/5492944788994', '/5492944555129'), path
            if not target.startswith(BASE):
                continue
            links.add(target)
            dest = local(target)
            assert dest.is_file(), (path, target)
            fragment = unquote(urlsplit(target).fragment)
            if fragment and dest in pages:
                assert pages[dest].find(id=fragment), (path, target)

assert f'Sitemap: {BASE}sitemap.xml' in Path('robots.txt').read_text()
entries = ET.parse('sitemap.xml').findall('{http://www.sitemaps.org/schemas/sitemap/0.9}url')
urls = {x.findtext('{*}loc') for x in entries}
assert len(entries) == len(urls) == 11
for path in pages.keys() - {local(url) for url in urls}:
    assert 'noindex' in one(pages[path], 'meta[name=robots]')['content'], path
assert '/compras-datos.json\n  X-Robots-Tag: noindex' in Path('_headers').read_text()

titles, summaries, entities = set(), set(), {}
for entry in entries:
    url = entry.findtext('{*}loc')
    assert url.startswith(BASE) and not urlsplit(url).query and '#' not in url
    doc = pages[local(url)]
    one(doc, 'h1')
    assert one(doc, 'link[rel=canonical]')['href'] == url
    assert not doc.select('meta[name=robots][content*=noindex]')
    title = one(doc, 'title').text
    summary = one(doc, 'meta[name=description]')['content']
    assert title not in titles and summary not in summaries
    titles.add(title)
    summaries.add(summary)
    assert doc.select('link[rel=icon]')
    og = {x['property'][3:]: x['content'] for x in doc.select('meta[property^="og:"]')}
    assert (og['url'], og['title'], og['description']) == (url, title, summary)
    assert og['image'].startswith(BASE) and 'fiestas' not in og['image']
    with Image.open(local(og['image'])) as img:
        assert img.size == (int(og['image:width']), int(og['image:height']))
    for key in ['title', 'description', 'image', 'image:alt']:
        assert one(doc, f'meta[name="twitter:{key}"]')['content'] == og[key]

    alt = {x.get('hreflang'): x.get('href') for x in entry.findall('{http://www.w3.org/1999/xhtml}link')}
    assert bool(alt) == url.endswith(('/la-tasca/', '/santori/'))
    assert {x['hreflang']: x['href'] for x in doc.select('link[hreflang]')} == alt
    if alt:
        assert set(alt) == {'es-AR', 'en', 'pt-BR', 'x-default'}
        assert alt['x-default'] == alt['es-AR']
        assert alt[doc.html['lang']] == url
        for other in alt.values():
            assert other in urls
            assert {x['hreflang']: x['href'] for x in pages[local(other)].select('link[hreflang]')} == alt
    elif url != BASE:
        continue

    graph = json.loads(one(doc, 'script[type="application/ld+json"]').string)['@graph']
    assert not re.search(r'"(aggregateRating|review|ratingValue|award|priceRange)"', json.dumps(graph))
    site, = [x for x in graph if x['@type'] == 'WebSite']
    page, = [x for x in graph if x['@type'] == 'WebPage']
    assert (page['url'], page['name'], page['description']) == (url, title, summary)
    assert page['isPartOf']['@id'] == site['@id'] == BASE + '#website'
    restaurants = [x for x in graph if x['@type'] == 'Restaurant']
    refs = [page['mainEntity']] if alt else page['about']
    assert len(restaurants) == (1 if alt else 2)
    assert {x['@id'] for x in refs} == {x['@id'] for x in restaurants}
    for r in restaurants:
        identity = r['@id']
        assert entities.setdefault(identity, r) == r, url
        assert r['url'] + '#restaurant' == identity
        assert all(local(img).is_file() for img in r['image'])
        assert r['address']['addressLocality'] == 'Villa La Angostura'
        assert r['address']['streetAddress'] == 'Av. Arrayanes 6155'
        assert r['geo']['@type'] == 'GeoCoordinates'
        assert r['hasMap'].startswith('https://www.google.com/maps/place/')
        assert f"!3d{r['geo']['latitude']}!4d{r['geo']['longitude']}!" in r['hasMap']
        assert [(h['opens'], h['closes']) for h in r['openingHoursSpecification']] == [
            ('12:00', '15:30'), ('20:00', '23:30')]
        if alt:
            assert r['url'] == alt['es-AR']
            assert doc.find('a', href='https://wa.me/' + re.sub(r'\D', '', r['telephone']))
            assert doc.find('a', href=r['sameAs'][0])
            assert r['menu'] == r['hasMenu']
            for target in (r['hasMenu'], r['acceptsReservations']):
                assert local(target).is_file()
                assert any(urljoin(url, a['href']).replace('.html?', '?').split('&')[0] == target
                           for a in doc.select('a[href]')), (url, target)
assert {r['name'] for r in entities.values()} == {'La Tasca', 'Santori'}
print(len(pages), 'HTML,', len(urls), 'canónicas,', len(links), 'destinos internos,', len(entities), 'restaurantes')

manifest = json.loads(Path('audio-menu/manifest-v2.json').read_text())
assert set(manifest) == {'es', 'en', 'pt'}
recordings = {audio for lang in manifest.values() for audio in lang.values()}
for audio in recordings:
    assert (Path('audio-menu') / audio).is_file(), audio
print(len(recordings), 'audios del manifiesto localizados')
