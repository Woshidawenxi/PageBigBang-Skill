from pathlib import Path
import zipfile,json
def build():
 root=Path(__file__).resolve().parent;skill=root/'pagebigbang';out=root/'dist';out.mkdir(exist_ok=True)
 for lang in ['cn','en']:
  with zipfile.ZipFile(out/('PageBigBang-'+lang.upper()+'.zip'),'w',zipfile.ZIP_DEFLATED) as z:
   for f in skill.rglob('*'):
    if f.is_file() and '__pycache__' not in f.parts and f.name!='language.txt':
     z.writestr(f.relative_to(root).as_posix(),(root/'SKILL.en.md').read_bytes() if lang=='en' and f.name=='SKILL.md' else f.read_bytes())
   z.writestr('pagebigbang/assets/language.txt',lang)
if __name__=='__main__':build()
