"""Run from repo root with beautifulsoup4 and html5lib installed."""
import json
import re
import xml.etree.ElementTree as ET
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit

import html5lib
from bs4 import BeautifulSoup

BASE = 'https://la-tasca-santori.pages.dev/'
pages = {}
for path in Path('.').rglob('*.html'):
    source = path.read_text()
    parser = html5lib.HTMLParser()
    parser.parse(source)
    assert not parser.errors, (path, parser.errors[:3])
    pages[path] = BeautifulSoup(source, 'html.parser')


def local(url):
    path = Path(unquote(urlsplit(url).path.lstrip('/')))
    if path.is_dir():
        return path / 'index.html'
    return path if path.suffix else path.with_suffix('.html')


assert f'Sitemap: {BASE}sitemap.xml' in Path('robots.txt').read_text()
entries = ET.parse('sitemap.xml').findall('{*}url')
urls = {item.findtext('{*}loc') for item in entries}
assert len(urls) == len(entries) == 11
titles, entities, links = set(), {}, set()
for item in entries:
    url = item.findtext('{*}loc')
    assert url.startswith(BASE)
    doc = pages[local(url)]
    assert len(doc.select('h1')) == 1 and doc.title.text not in titles, url
    titles.add(doc.title.text)
    assert [a['href'] for a in doc.select('link[rel=canonical]')] == [url]
    assert not doc.select('meta[name=robots][content*=noindex]')
    og = {a['property']: a['content'] for a in doc.select('meta[property^="og:"]')}
    assert og['og:title'] == doc.title.text and og['og:url'] == url
    assert og['og:description'] == doc.select_one('meta[name=description]')['content']
    assert local(og['og:image']).is_file()
    for tag in doc.select('a[href],img[src],script[src],link[rel=stylesheet]'):
        target = urljoin(url, tag.get('href', tag.get('src')))
        if not target.startswith(BASE):
            continue
        links.add(target)
        assert local(target).is_file(), (url, target)
        fragment = urlsplit(target).fragment
        if fragment and local(target) in pages:
            assert pages[local(target)].find(id=fragment), (url, target)
    alternates = {a.get('hreflang'): a.get('href') for a in item.findall('{*}link')}
    if alternates:
        assert set(alternates) == {'es-AR', 'en', 'pt-BR', 'x-default'}
        assert alternates['x-default'] == alternates['es-AR']
        assert alternates[doc.html['lang']] == url
        for other in alternates.values():
            assert other in urls
            assert {a['hreflang']: a['href'] for a in pages[local(other)].select('link[hreflang]')} == alternates
    if not alternates and url != BASE:
        continue
    graph = json.loads(doc.select_one('script[type="application/ld+json"]').string)['@graph']
    assert not re.search(r'"(aggregateRating|review|ratingValue)"', json.dumps(graph))
    site, = [x for x in graph if x['@type'] == 'WebSite']
    page, = [x for x in graph if x['@type'] == 'WebPage']
    assert page['url'] == url and page['name'] == doc.title.text
    assert page['isPartOf']['@id'] == site['@id'] == BASE + '#website'
    restaurants = [x for x in graph if x['@type'] == 'Restaurant']
    refs = [page['mainEntity']] if alternates else page['about']
    assert {x['@id'] for x in refs} == {x['@id'] for x in restaurants}
    for r in restaurants:
        identity = r['@id']
        assert entities.setdefault(identity, r) == r, url
        assert r['url'] + '#restaurant' == identity
        assert all(local(img).is_file() for img in r['image'])
        assert r['address']['addressLocality'] == 'Villa La Angostura'
        assert r['address']['streetAddress'] == 'Av. Arrayanes 6155'
        assert [(h['opens'], h['closes']) for h in r['openingHoursSpecification']] == [('12:00','15:30'),('20:00','23:30')]
        if alternates:
            assert r['url'] == alternates['es-AR']
            assert doc.select_one('a[href="https://wa.me/' + re.sub(r'\D', '', r['telephone']) + '"]')
            assert all(doc.find('a', href=profile) for profile in r['sameAs'])
            assert any(urljoin(url, a['href']).startswith(r['hasMenu']) for a in doc.select('a[href]'))
assert {r['name'] for r in entities.values()} == {'La Tasca','Santori'}
print(len(pages), 'HTML,', len(urls), 'canonical URLs,', len(links), 'local targets,', len(entities), 'restaurants')
