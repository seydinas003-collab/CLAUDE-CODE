"""python3 herramientas/vistas.py pagina.html ... : lista los vídeos de una página pública de YouTube guardada, por número de vistas."""
import sys,re,json
def num(s):
    m=re.search(r'([\d.,]+)\s*(K|M|B|mil(?:lones)?|k)?\b',s or '')
    if not m:return 0
    a,u=m.groups()
    if u:
        v=float(a.replace('.','').replace(',','.') if ',' in a else a)
        return v*{'K':1e3,'k':1e3,'mil':1e3,'M':1e6,'millones':1e6,'B':1e9}[u]
    return float(re.sub(r'\D','',a) or 0)
def views(a):
    m=re.search(r', ([\d.,]+) ?(thousand|million|billion)? views',a)
    return float(m.group(1).replace(',',''))*{'thousand':1e3,'million':1e6,'billion':1e9,None:1}[m.group(2)] if m else 0
def data(f):
    s=open(f,errors='ignore').read();m=re.search(r'ytInitialData = (\{.*?\});</script>',s,re.S)
    return json.loads(m.group(1)) if m else {}
def walk(o,out):
    if isinstance(o,dict):
        if 'shortsLockupViewModel' in o:
            v=o['shortsLockupViewModel'];x=v.get('overlayMetadata',{});out.append(('S',views(v.get('accessibilityText','')),x.get('primaryText',{}).get('content','')[:110],v.get('entityId','')[-11:],''))
        if 'videoRenderer' in o:
            v=o['videoRenderer'];r=v.get('ownerText',{}).get('runs',[{}])[0];out.append(('V',num(v.get('viewCountText',{}).get('simpleText')),''.join(q['text'] for q in v['title']['runs'])[:110],v['videoId'],r.get('text','')+' '+r.get('navigationEndpoint',{}).get('browseEndpoint',{}).get('canonicalBaseUrl','')+' '+v.get('lengthText',{}).get('simpleText','')))
        if 'channelRenderer' in o:
            v=o['channelRenderer'];out.append(('C',0,v['title']['simpleText'],v['channelId'],str(v.get('videoCountText',{}).get('simpleText',''))+' '+str(v.get('subscriberCountText',{}).get('simpleText',''))))
        for q in o.values():walk(q,out)
    elif isinstance(o,list):
        for q in o:walk(q,out)
if __name__=='__main__':
    for f in sys.argv[1:]:
        o=[];walk(data(f),o);print('##',f,len(o))
        for r in sorted(set(o),key=lambda r:-r[1])[:14]:print(r[0],f'{r[1]/1e6:.2f}M',r[2],'|',r[4],r[3])
