"""Index explicit elements in generated UTF-8 HTML."""
from html.parser import HTMLParser
from urllib.parse import urlsplit
VOID = set("area base br col embed hr img input link meta param source track wbr".split())
EXCLUDED = set("html head body meta link title style script base template noscript".split())

class Map(HTMLParser):
    def __init__(self, source):
        super().__init__(convert_charrefs=False)
        self.lines = [0]
        self.lines.extend(i+1 for i,c in enumerate(source) if c=="\n")
        self.source = source
        self.blocks, self.assets, self.stack = {}, set(), []
        self.feed(source)
        self.close()

    def source_offset(self):
        line, col = self.getpos()
        return self.lines[line-1]+col

    def start(self, tag, attrs, single):
        attrs = dict(attrs)
        asset = attrs.get("src") if tag=="img" else attrs.get("href") if tag=="link" and attrs.get("rel")=="stylesheet" else None
        if asset:
            self.assets.add(urlsplit(asset).path)
        start = self.source_offset()
        key = str(start)
        # Use explicit source ranges only. Browser-implied wrappers have no range.
        if tag not in EXCLUDED and not any(t in ("head","template","noscript") for t,_ in self.stack):
            self.blocks[key] = [start, start+len(self.get_starttag_text()) if single else None, tag]
        if not single:
            self.stack.append((tag,key))

    def handle_starttag(self, tag, attrs):
        self.start(tag, attrs, tag in VOID)

    def handle_startendtag(self, tag, attrs):
        self.start(tag, attrs, True)

    def handle_endtag(self, tag):
        for i in range(len(self.stack)-1,-1,-1):
            if self.stack[i][0]==tag:
                key = self.stack[i][1]
                del self.stack[i:]
                if key in self.blocks:
                    self.blocks[key][1] = self.source.index(">", self.source_offset())+1
                break

def build(source):
    mapping = Map(source)
    blocks = {k:v for k,v in mapping.blocks.items() if v[1] is not None}
    preview = source
    for key,(start,end,tag) in reversed(list(blocks.items())):
        pos = start+1+len(tag)
        preview = preview[:pos]+f' data-pbb="{key}"'+preview[pos:]
    return blocks,preview,mapping.assets

