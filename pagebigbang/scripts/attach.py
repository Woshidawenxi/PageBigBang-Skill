"""Embed the offline PageBigBang runtime in a generated UTF-8 HTML document."""
import argparse,base64,re,sys,json,subprocess,tempfile,time,os
from pathlib import Path
from source_map import build
def attach(src,dest,agent=False,lang=None,local_images=False):
    raw=src.read_text(encoding="utf-8-sig")
    if 'id="pbb-portable-v1"' in raw:
        if not agent and not lang and not local_images:
            if src.resolve()!=dest.resolve():dest.write_text(raw,encoding='utf8')
            return
        mapped=base64.b64decode(re.search(r'id="pbb-portable-v1"[^>]* data-source="([^"]+)',raw)[1]).decode()
    elif re.search(r"\bdata-pbb\s*=",raw,re.I):raise ValueError("Reserved data-pbb attribute already exists")
    else:_,mapped,_=build(raw)
    runtime=(Path(__file__).resolve().parents[1]/"assets"/"runtime.js").read_text("utf8")
    assets=Path(__file__).resolve().parents[1]/'assets'
    default=(assets/'language.txt').read_text().strip() if (assets/'language.txt').exists() else 'cn'
    lang=lang or default
    if lang=='en':
        words=json.loads((assets/'en.json').read_text('utf8'))
        for a in sorted(words,key=len,reverse=True):runtime=runtime.replace(a,words[a])
    pair=''
    if agent or local_images:
        with tempfile.TemporaryDirectory() as tmp:
            hand=Path(tmp)/'port'
            proc=subprocess.Popen([sys.executable,str(Path(__file__).with_name('bridge.py')),str(hand)]+([] if agent else ['--images-only']),stdin=subprocess.DEVNULL,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL,creationflags=getattr(subprocess,'CREATE_NO_WINDOW',0),start_new_session=os.name!='nt')
            for _ in range(150):
                if hand.exists() and hand.stat().st_size:break
                if proc.poll() is not None:raise RuntimeError('Local agent bridge failed')
                time.sleep(.04)
            port,key=json.loads(hand.read_text('utf8'));pair=f' data-port="{port}" data-key="{key}"'+('' if agent else ' data-images-only="1"')
    tag='<script id="pbb-portable-v1"'+pair+' data-source="'+base64.b64encode(mapped.encode()).decode()+'">'+runtime+'</script>'
    end=list(re.finditer(r'</body\s*>',mapped,re.I))
    i=end[-1].start() if end else len(mapped)
    dest.write_text(mapped[:i]+tag+mapped[i:],encoding="utf-8")
if __name__=="__main__":
    p=argparse.ArgumentParser();p.add_argument("html",type=Path);p.add_argument("-o","--output",type=Path)
    p.add_argument("--agent",action="store_true");p.add_argument("--lang",choices=["cn","en"]);a=p.parse_args();attach(a.html,a.output or a.html,a.agent,a.lang,local_images=True);print(a.output or a.html)
