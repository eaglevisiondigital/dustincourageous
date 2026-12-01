from html.parser import HTMLParser
import sys
from subprocess import check_output
from urllib.parse import urljoin
from urllib.request import urlopen

BASE, REPO = sys.argv[1:]
BOX = '$69.99 plus shipping and handling. Per box: standard $15.00, priority $22.99, overnight $45.00. Website ordering is not open yet.'
LOCKED = 'All sales final except damaged, defective, or wrong item. Items that arrive damaged or defective, or the wrong item shipped, will be replaced or refunded.'


class Page(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.text = {}
        self.links = {}
        self.preorder_header = []
        self.stack = []
        self.ids = set()
        self.feed(html)

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        if attrs.get('id'):
            self.ids.add(attrs['id'])
        if tag in ('a', 'p'):
            self.stack.append((tag, attrs, []))

    def handle_endtag(self, tag):
        if not self.stack or self.stack[-1][0] != tag:
            return
        _, attrs, data = self.stack.pop()
        text = ' '.join(''.join(data).split())
        if tag == 'a':
            self.links.setdefault(text, set()).add(attrs.get('href'))
            if 'data-preorder' in attrs:
                self.preorder_header.append((text, attrs.get('href')))
        for key in [attrs.get('id'), *(attrs.get('class', '').split())]:
            if key:
                self.text[key] = text

    def handle_data(self, data):
        if self.stack:
            self.stack[-1][2].append(data)


def read(path):
    with urlopen(urljoin(BASE, path), timeout=10) as response:
        assert response.status == 200, path
        return Page(response.read().decode()), response.status


files = check_output(['git', '-C', REPO, 'ls-files', '*.html'], text=True).splitlines()
assert len(files) == 25
for path in files:
    page, status = read(path)
    assert page.preorder_header == [('Get Pre-Order Updates', 'index.html#preorder')], path
    destination = urljoin(path, 'index.html')
    assert 'preorder' in read(destination)[0].ids, (path, destination)
    assert 'Pre-Order Now' not in page.links, path
    print(f'HTTP {status} {path} | Get Pre-Order Updates -> {destination}#preorder')
    if path.endswith('index.html'):
        assert 'books.html' in page.links['Explore Books'], path
        read(urljoin(path, 'books.html'))
        print('  Explore Books -> books.html')
    if path == 'index.html':
        assert page.links['Get Book #1 Updates'] == {'#preorder'}, path
        print('  Get Book #1 Updates -> #preorder')
    if 'index.html#launch-list' in page.links['Get Pre-Order Updates']:
        assert 'launch-list' in read(destination)[0].ids, (path, destination)
        print(f'  Separate updates CTA -> {destination}#launch-list')
    if path.endswith('gift-box.html'):
        assert page.text['giftbox-page-note'] == BOX, path
        print(f'  {page.text["giftbox-page-note"]}')
    if path.endswith('shipping-returns.html'):
        assert page.text['direct-order-returns-policy'] == LOCKED, path
        print(f'  {page.text["direct-order-returns-policy"]}')
print('25/25 marketing pages passed')
