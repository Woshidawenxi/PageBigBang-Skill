"""Render bilingual Page BigBang diagrams. Requires Pillow and Windows UI fonts."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
from PIL import Image, ImageDraw, ImageFont
from functools import lru_cache
import shutil
ROOT=Path(__file__).resolve().parents[1]
out=ROOT/'docs/press'
guide=ROOT/'docs/overview'
local=ROOT/'previews/cloud-study/launch-011'
ink='#182c24'; paper='#f6f4ea'; white='#fffef7'; lime='#dbf492'; moss='#627663'; border='#a4b09d'; grey='#e6e9df'; red='#c05337'
@lru_cache(None)
def font(n,b,z):
    f=('msyhbd.ttc' if b else 'msyh.ttc') if z else ('segoeuib.ttf' if b else 'segoeui.ttf')
    return ImageFont.truetype('C:/Windows/Fonts/'+f,n)
def txt(d,x,y,s,n=32,b=False,color=ink,maxw=600):
    z=any(ord(c)>0x2e80 for c in s)
    while d.textlength(s,font=font(n,b,z))>maxw and n>12:n-=1
    d.text((x,y),s,font=font(n,b,z),fill=color,anchor='lt')
def box(d,xy,fill=white,r=14,stroke=border,w=2):
    d.rounded_rectangle(xy,r,fill,stroke,w)
def hr(d,x,y,w):
    d.rounded_rectangle((x,y,x+w,y+6),3,fill=border)
def arrow(d,x,y,v=False):
    p=[(x,y-16),(x,y+15),(x-10,y+4),(x,y+15),(x+10,y+4)] if v else [(x-17,y),(x+15,y),(x+4,y-11),(x+15,y),(x+4,y+11)]
    d.line(p,fill=moss,width=5)
def panel(i,k,z):
    T=lambda a,b:a if z else b
    im=Image.new('RGB',(620,390),paper);d=ImageDraw.Draw(im)
    labels=[[T('拖动前','ORIGINAL ORDER'),T('松手后','AFTER THE DROP')],[T('再炸一层 · 全页生效','SECOND BANG · PAGE-WIDE'),T('在卡片里改','EDIT INSIDE THE CARD')],[T('选中转化图','SELECT THE CHART'),T('给这块留备注','NOTE ON THIS BLOCK')],[T('两处修改意见','TWO PINNED NOTES'),T('粘贴到 Agent 对话','PASTE INTO AGENT CHAT')]]
    txt(d,20,14,labels[i-1][k],23,True,moss)
    box(d,(12,61,608,378))
    if i==1:
        names=[T('统计口径','Methodology'),T('四成结账未支付','40% of checkouts unpaid')]
        for j,a in enumerate(([0,1],[1,0])[k]):
            y=90+j*131;box(d,(39,y,577,y+105),lime if a else grey,10)
            txt(d,59,y+13,['01   /   METHOD','02   /   FINDING'][a],15,True,moss)
            txt(d,59,y+45,names[a],34,True,maxw=467)
            for h in [39,49]:hr(d,523,y+h,26)
        if k==0:d.polygon([(475,293),(489,334),(496,318),(512,314)],fill=ink,outline=white,width=3)
    if i==2:
        txt(d,39,83,'02   /   FINDING',19,True,moss)
        title=[T('本周数据','Weekly data'),T('四成结账未支付','40% of checkouts unpaid')][k]
        if k:box(d,(34,118,580,179),lime,6,None)
        txt(d,48,130,title,33,True,maxw=500)
        if k:d.line((55+int(d.textlength(title,font=font(33,True,z))),126,55+int(d.textlength(title,font=font(33,True,z))),167),fill=ink,width=3)
        for j,a in enumerate(([0,1],[1,0])[k]):
            y=207+j*69;box(d,(39,y,578,y+53),grey if not a else '#edf4d6',6,None)
            txt(d,55,y+11,['01','02'][a],19,True,moss)
            txt(d,108,y+9,[T('样本与口径','Sample and method'),T('下一步查手机端','Check mobile next')][a],26)
            hr(d,526,y+18,23);hr(d,526,y+28,18)
    if i==3:
        txt(d,39,86,'#02   /   CHECKOUT',19,True,moss)
        if k==0:
            txt(d,39,126,T('结账完成率','Checkout completion'),36,True)
            txt(d,38,187,'60%',72,True)
            box(d,(40,289,554,317),grey,13,None);box(d,(40,289,348,317),lime,13,None)
            box(d,(517,76,581,124),lime,10,ink);d.line([(532,88),(565,88),(565,105),(547,105),(538,113),(538,105),(532,105),(532,88)],fill=ink,width=3)
        else:
            txt(d,40,125,T('按手机和电脑分开画。','Split the chart by device.'),32,True)
            box(d,(40,184,321,346),grey,8);txt(d,56,197,T('参考图','REFERENCE'),17,True,moss)
            for j,(a,b) in enumerate([(52,32),(38,59),(65,46)]):
                x=76+j*67;d.rectangle((x,317-a,x+17,317),fill=moss);d.rectangle((x+21,317-b,x+38,317),fill='#afcc76')
            d.ellipse((194,236,272,327),outline=red,width=4);d.line((258,250,286,228),fill=red,width=3)
            txt(d,340,219,T('已贴截图','Image attached'),22,True,maxw=225)
            txt(d,340,263,T('与 #02 绑定','Pinned to #02'),22,color=moss)
    if i==4:
        if not k:
            for j,(no,a,b) in enumerate([('#02',T('转化图按设备拆分','Split chart by device'),'chart-note.png'),('#05',T('列出两项后续行动','List two next steps'),T('纯文字备注','Text note'))]):
                y=87+j*131;box(d,(36,y,581,y+110),lime if not j else grey,9)
                txt(d,52,y+13,no,22,True,moss);txt(d,134,y+12,a,28,True,maxw=422)
                txt(d,134,y+64,b,22,color=moss)
        else:
            txt(d,39,83,T('一份修改指令','One revision brief'),32,True)
            for j,t in enumerate([T('#02  图表源码位置 + 意见','#02  Chart source + note'),'        screenshots/chart-note.png',T('#05  行动项源码位置 + 意见','#05  Action list source + note')]):
                txt(d,39,144+j*48,t,24,maxw=536)
            box(d,(39,297,575,350),ink,9,None);txt(d,58,309,T('复制指令 → 粘贴 → 发送','Copy brief  →  Paste  →  Send'),25,True,white,maxw=494)
    return im
heads=[('把结论拖到第一屏。','Put the finding first.'),('再炸一层，改到句子里。','Go one level deeper.'),('这张图怎么改？贴在这里。','Pin the fix to the chart.'),('两处意见，一次发给 Agent。','Two notes. One brief.')]
subs=[('按住整张结论卡上移，过程说明自动补位。','Drag the finding above the methodology. The other card slides into place.'),('全页卡片都能细调。双击改标题，再把下一步拖到段首。','Edit across the page. Rewrite a heading, then move the next step up.'),('选中图表，写下改法，把圈过重点的截图直接贴进同一条备注。','Select the chart, write the change and paste your marked-up reference.'),('每条意见都带上对应的源码位置，有图的那条还带本地截图路径。','Each note keeps its source location and, when attached, its local image path.')]
for z,lang in [(True,'zh'),(False,'en')]:
    files=[]
    for i in range(1,5):
        panels=[panel(i,k,z) for k in range(2)]
        g=Image.new('RGB',(1310,404),paper);g.paste(panels[0],(0,6));g.paste(panels[1],(690,6));arrow(ImageDraw.Draw(g),655,218)
        fn=f'{lang}-feature-{i}.png';g.save(guide/fn)
        if local.exists():g.save(local/fn)
        for fmt,(w,h) in [('wide',(1600,900)),('portrait',(1080,1440))]:
            wide=fmt=='wide';im=Image.new('RGB',(w,h),paper);d=ImageDraw.Draw(im)
            d.rectangle((0,0,w,12),fill=lime);txt(d,62,55,'PAGE BIGBANG SKILL    /    FIELD GUIDE',22,True,moss);txt(d,w-148,55,f'0{i} / 04',23,True)
            txt(d,60,134,heads[i-1][0 if z else 1],79,True,maxw=w-120)
            txt(d,64,250,subs[i-1][0 if z else 1],34,maxw=w-128)
            if wide:im.paste(g.resize((1480,457),Image.Resampling.LANCZOS),(60,335))
            else:
                for j,p in enumerate(panels):im.paste(p.resize((733,461),Image.Resampling.LANCZOS),(174,325+j*518))
                arrow(d,540,803,True)
            d.line((62,h-77,w-62,h-77),fill=border,width=2);txt(d,63,h-48,'HTML   /   '+['REORDER','INLINE EDIT','ANNOTATE','AGENT HANDOFF'][i-1],18,True,moss)
            fn=f'{lang}-0{i}-{fmt}.png';im.save(out/fn);files.append(fn)
    with ZipFile(out/(lang+'.zip'),'w',ZIP_DEFLATED) as zz:
        for f in files:zz.write(out/f,f)
    if local.exists():
        for f in files+[lang+'.zip']:shutil.copyfile(out/f,local/f)
