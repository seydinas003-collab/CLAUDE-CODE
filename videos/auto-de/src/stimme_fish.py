"""Neue Sprecherspur (Fish Audio, Stimme "Bao DE2 Chau", s3-pro) einpassen: Schnitt, Untertitel und Effekte
werden satzweise von der alten auf die neue Zeitachse umgerechnet. Einmalig: python3 stimme_fish.py <alt> <neu>"""
import json,sys,pathlib,numpy as np
A,N=map(pathlib.Path,sys.argv[1:3]);H=pathlib.Path(__file__).parent;V=.25
Z={"1":[[0,1.28],[1.68,4.48],[4.88,5.68],[6.08,6.96],[7.44,10.16],[10.48,11.2],[11.52,12.56],[12.88,14.08],[14.56,17.04],[17.44,18.88],[19.2,20.56],[20.8,21.44],[21.76,22.72],[23.04,24.32],[24.56,25.44]],
"2":[[0,1.28],[1.6,2.56],[2.88,4.32],[4.64,5.68],[6.08,7.84],[8.32,9.52],[9.76,10.8],[11.12,12.88],[13.36,14.88],[15.36,17.6],[18,19.36],[19.76,20.48],[20.72,21.68]],
"3":[[0,.64],[.88,1.36],[1.68,2.24],[2.64,3.68],[4.08,5.36],[5.92,7.52],[8,8.96],[9.28,10.64],[11.12,12.88],[13.28,15.52],[15.92,17.6],[17.92,19.68],[19.92,21.44]]}
d=json.loads((H/'schnitt.json').read_text())
for n,z in Z.items():
    alt=json.loads((A/f'v{n}.json').read_text());assert len(alt)==len(z)
    (N/f'v{n}.json').write_text(json.dumps([[a+V,b+V,s[2]] for (a,b),s in zip(z,alt)],ensure_ascii=False))
    x=[0]+[t for s in alt for t in s[:2]]+[d[n]['clips'][-1]['bis']];y=[0]+[t+V for s in z for t in s]+[z[-1][1]+V+.7]
    m=lambda t:round(float(np.interp(t,x,y)),3)
    for c in d[n]['clips']:c['bis']=m(c['bis'])
    d[n]['sfx']=[[f,m(t),g] for f,t,g in d[n]['sfx']]
    if 'oben' in d[n]:d[n]['oben']=[m(t) for t in d[n]['oben']]
(H/'schnitt.json').write_text(json.dumps(d,indent=1,ensure_ascii=False))
