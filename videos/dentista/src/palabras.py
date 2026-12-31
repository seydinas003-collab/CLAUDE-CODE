"""Subtítulos: minutaje palabra a palabra de audio/es.mp3 (palabra inicio), agrupadas en 1-3 palabras."""
T="""El 0.00 0.16|dentista 0.16 0.64|de 0.64 0.72|este 0.72 0.88|cocodrilo 0.88 1.44|no 1.44 1.60|existe. 1.60 2.24|Te 2.24 2.40|contaron 2.40 2.80|que 2.80 2.88|un 2.88 3.04|pajarito 3.04 3.52|le 3.52 3.60|limpia 3.60 3.92|los 3.92 4.08|dientes. 4.08 4.64|Ya 4.72 4.96|lo 4.96 5.04|decía 5.04 5.36|Heródoto, 5.36 5.92|hace 6.00 6.24|casi 6.24 6.48|dos 6.48 6.64|mil 6.64 6.80|quinientos 6.80 7.28|años. 7.28 7.68|¿Pruebas? 7.84 8.40|Ningún 8.48 8.80|vídeo 8.80 9.12|fiable. 9.12 9.76|Y 9.76 9.92|varias 9.92 10.24|fotos 10.24 10.48|famosas 10.48 10.96|son 10.96 11.12|montajes. 11.12 11.84|Además, 11.84 12.24|¿para 12.24 12.48|qué? 12.48 12.80|Si 13.15 13.31|pierde 13.31 13.63|un 13.63 13.71|diente, 13.71 14.11|estrena 14.11 14.59|otro: 14.59 14.91|hasta 14.99 15.23|cincuenta 15.23 15.71|por 15.71 15.87|hueco. 15.87 16.35|¿Te 16.43 16.51|lo 16.51 16.59|habías 16.59 16.91|creído? 16.91 17.47|Sí 17.47 17.79|o 17.79 17.87|no. 17.87 18.27|Sígueme, 18.35 18.91|y 18.99 19.07|repite 19.07 19.47|conmigo: 19.47 20.11"""
W=[(p[0],float(p[1]),float(p[2]) if len(p)>2 else None) for p in (x.split() for x in T.split('|'))]
W=[(w,a,b or W[i+1][1]) for i,(w,a,b) in enumerate(W)]
G=[]
for w in W:
    g=G[-1] if G else None
    if g and len(g)<3 and g[-1][0][-1] not in '.,:!?' and len(' '.join(q[0] for q in g+[w]))<=16: g.append(w)
    else: G.append([w])
