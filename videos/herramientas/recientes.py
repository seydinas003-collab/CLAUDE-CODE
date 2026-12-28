"""python3 herramientas/recientes.py carpeta_rss [dias] : últimas publicaciones por canal (feeds públicos de YouTube, https://www.youtube.com/feeds/videos.xml?channel_id=ID guardados en .xml), comparadas con la mediana de su canal."""
import sys,glob,re,html,pathlib,datetime as d
D=float(sys.argv[2]) if len(sys.argv)>2 else 60;now=d.datetime.now(d.timezone.utc);R=[]
for f in glob.glob(sys.argv[1]+'/*.xml'):
    A=[]
    for e in re.findall(r'<entry>.*?</entry>',open(f).read(),re.S):
        g=lambda p:(re.search(p,e) or [0,''])[1]
        j=(now-d.datetime.fromisoformat(g(r'<published>([^<]+)'))).total_seconds()/86400
        A.append((int(g(r'views="(\d+)"') or 0),int(g(r'starRating count="(\d+)"') or 0),j,html.unescape(g(r'<title>([^<]*)'))[:100],'corto' if '/shorts/' in e else 'largo'))
    if A:
        m=max(1,sorted(a[0] for a in A)[len(A)//2]);n=pathlib.Path(f).stem.replace('.html','')
        R+=[(v/m,v,100*l/max(v,1),j,n,t,k) for v,l,j,t,k in A if j<=D]
for r in sorted(R,reverse=True):print('x%.1f %d vistas %.1f%% likes %.1fd %s [%s] %s'%(r[0],r[1],r[2],r[3],r[4],r[6],r[5]))
