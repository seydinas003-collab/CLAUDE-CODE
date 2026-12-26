# Voix off : python voix.py script.txt [voix] [vitesse]   -> audio/voix.wav sans blancs + audio/mots.json (mots dates)
#            python voix.py recouper                       -> refait seulement la coupe des blancs (0 credit)
#            python voix.py chercher "energetic"           -> liste des voix ElevenLabs
# Passe par le MCP OpenSpeaker (ex AI33 Pro). La cle est dans la variable utilisateur OPENSPEAKER_API_KEY : jamais affichee.
import os,sys,json,time,re,subprocess,urllib.request,wave,numpy as np
sys.stdout.reconfigure(encoding='utf8')
COLBY='elevenlabs_XabZoOfugnllUp0WqTBw'
def client():
    K=os.environ.get('OPENSPEAKER_API_KEY')
    try:
        import winreg;K=winreg.QueryValueEx(winreg.OpenKey(winreg.HKEY_CURRENT_USER,'Environment'),'OPENSPEAKER_API_KEY')[0]
    except Exception:pass
    if not K:raise SystemExit("Cle OpenSpeaker absente : voir references/installation.md du skill rix-clip")
    K=K.strip();H={'Authorization':'Bearer '+K,'Accept':'application/json, text/event-stream','Content-Type':'application/json','User-Agent':'mcp-client/1.0'}
    def send(b):
        r=urllib.request.urlopen(urllib.request.Request('https://mcp.openspeaker.ai/mcp',json.dumps(b).encode(),H),timeout=90);s=r.headers.get('Mcp-Session-Id')
        if s:H['Mcp-Session-Id']=s
        t=r.read().decode('utf8')
        for l in t.splitlines():
            if l.startswith('data:'):t=l[5:]
        return json.loads(t) if t.strip() else None
    send({'jsonrpc':'2.0','id':1,'method':'initialize','params':{'protocolVersion':'2025-06-18','capabilities':{},'clientInfo':{'name':'claude','version':'1'}}})
    def call(n,**a):
        r=send({'jsonrpc':'2.0','id':2,'method':'tools/call','params':{'name':n,'arguments':a}})
        if 'error' in r:raise SystemExit(str(r['error']).replace(K,'***'))
        return '\n'.join(c.get('text','') for c in r['result']['content']).replace(K,'***')
    return call
def generer(txt,voix,vit):
    call=client();call('list_voices',provider='elevenlabs',search=voix.split('_')[-1])
    r=call('text_to_speech',voice_id=voix,text=txt.strip().replace('\n','\n\n'),speed=vit,language='en',with_transcript=True,file_name='voix')
    m=re.search(r'[0-9a-f]{8}-[0-9a-f-]{27}',r)
    if not m:raise SystemExit('Reponse inattendue : '+r[:400])
    open('audio/tache.txt','w').write(m.group())      # si ca coupe ici, la voix est deja payee : relancer "reprendre"
    recuperer(call,m.group())
def recuperer(call,t):
    for _ in range(100):
        s=json.loads(call('get_task_status',task_id=t))['task']
        if s['status'] in('done','error','failed'):break
        time.sleep(3)
    print(s['status'],'credits :',s.get('credit_cost'))
    if s['status']!='done':raise SystemExit('Voix pas terminee ; "python voix.py reprendre" la recupere sans repayer')
    for k,f in(('audio_url','voix.mp3'),('json_url','voix.json')):
        open('audio/'+f,'wb').write(urllib.request.urlopen(urllib.request.Request(s['metadata'][k],headers={'User-Agent':'Mozilla/5.0'}),timeout=60).read())
def couper():
    SR=48000;a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','audio/voix.mp3','-ac','1','-ar',str(SR),'-f','s16le','-'],capture_output=True).stdout,np.int16).astype(np.float32)/32768
    h=SR//100;e=20*np.log10(np.sqrt((a[:len(a)//h*h].reshape(-1,h)**2).mean(1))+1e-6);q=e<-40;keep=[];i=0;n=len(e)
    while i<n:
        j=i
        while j<n and q[j]==q[i]:j+=1
        m=int(os.environ.get('SIL','11')) if 0<i and j<n else 3
        if q[i] and j-i>m:keep+=[(j-m,j)] if i==0 else [(i,i+m)] if j==n else [(i,i+m//2),(j-m//2,j)]
        else:keep.append((i,j))
        i=j
    out=[];mp=[];t=0
    for s,f in keep:
        g=a[s*h:f*h].copy();k=min(120,len(g)//2)
        if not(mp and abs(mp[-1][1]-s/100)<1e-9):g[:k]*=np.linspace(.3,1,k);g[-k:]*=np.linspace(1,.3,k)
        out.append(g);mp.append((s/100,f/100,t));t+=(f-s)/100
    def M(x):
        for s,f,b in mp:
            if x<s:return b
            if x<=f:return b+x-s
        return t
    w=[[z['text'].strip(),round(M(z['start']),3),round(M(z['end']),3)] for z in json.load(open('audio/voix.json',encoding='utf8'))[0]['words'] if z['type']=='word']
    json.dump(w,open('audio/mots.json','w'))
    with wave.open('audio/voix.wav','wb') as f:f.setnchannels(1);f.setsampwidth(2);f.setframerate(SR);f.writeframes((np.clip(np.concatenate(out),-1,1)*32767).astype(np.int16).tobytes())
    print('duree',round(t,2),'s');print(' '.join(f'{x}@{s:.2f}' for x,s,_ in w))
if __name__=='__main__':
    os.makedirs('audio',exist_ok=True);c=sys.argv[1] if len(sys.argv)>1 else ''
    if c=='chercher':
        for v in json.loads(client()('list_voices',provider='elevenlabs',search=sys.argv[2]))['voices'][:25]:print(v['voice_id'],'|',v.get('name'),'|',str(v.get('description') or v.get('labels') or '')[:120])
    elif c=='recouper':couper()
    elif c=='reprendre':recuperer(client(),open('audio/tache.txt').read().strip());couper()
    elif c:
        if os.path.exists('audio/voix.mp3') and '--refaire' not in sys.argv:raise SystemExit('audio/voix.mp3 existe deja (refaire coute des credits) : ajouter --refaire pour repayer, ou "recouper"')
        r=[x for x in sys.argv[2:] if x!='--refaire'];generer(open(c,encoding='utf8').read(),r[0] if r else COLBY,float(r[1]) if len(r)>1 else 1.05);couper()
    else:print(open(__file__,encoding='utf8').read()[:420])
