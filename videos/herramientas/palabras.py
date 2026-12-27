"""python3 herramientas/palabras.py transcripcion.jsonl task_id=proyecto ... : crea <proyecto>/src/palabras.py con los tiempos de Fish Audio y descarga la voz."""
import json,re,sys,os,pathlib,subprocess as sp
J=sys.argv[1]
seg={};txt={};pend={};url={}
def walk(o):
    if isinstance(o,dict):
        if o.get('type')=='tool_use' and 'text_to_speech' in o.get('name',''): pend[o['id']]=o['input']['text']
        if o.get('type')=='tool_result':
            c=o.get('content');s=c if isinstance(c,str) else ''.join(x.get('text','') for x in c or [] if isinstance(x,dict))
            if s.startswith('{"task_id"'):
                try:d=json.loads(s)
                except Exception:return
                if d.get('segments'):
                    url[d['task_id']]=d['audio_url']
                    seg.setdefault(d['task_id'],{}).update({(x['start'],x['end'],x['text']):1 for x in d['segments']})
                    if o['tool_use_id'] in pend: txt[d['task_id']]=pend[o['tool_use_id']]
        for v in o.values(): walk(v)
    elif isinstance(o,list):
        for v in o: walk(v)
for l in open(J):
    if 'task_id' in l or 'text_to_speech' in l: walk(json.loads(l))
V=str(pathlib.Path(__file__).resolve().parent.parent)+'/'
base=open(V+'cocodrilo/src/palabras.py').read()
for t,n in(a.split('=') for a in sys.argv[2:]):
    W=txt[t].split();s=sorted(seg[t]);assert len(W)==len(s),(n,len(W),len(s))
    out=[]
    for w,(a,b,x) in zip(W,s):
        assert re.sub(r'\W','',w).lower()==re.sub(r'\W','',x).lower(),(w,x)
        out.append(f'{w} {a:.2f} {b:.2f}')
    os.makedirs(V+n+'/src',exist_ok=True);os.makedirs(V+n+'/audio',exist_ok=True)
    open(V+n+'/src/palabras.py','w').write(re.sub(r'T=""".*?"""',lambda m:'T="""'+'|'.join(out)+'"""',base,flags=re.S))
    print(n,len(out),out[-1])
    sp.run(['curl','-sSf','-o',V+n+'/audio/es.mp3',url[t]],check=True)
