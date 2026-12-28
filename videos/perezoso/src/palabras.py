"""Subtítulos: minutaje palabra a palabra de audio/es.mp3 (palabra inicio), agrupadas en 1-3 palabras."""
T="""Este 0.00 0.32|animal 0.32 0.64|se 0.64 0.80|juega 0.80 1.12|la 1.12 1.28|vida... 1.28 1.76|para 1.84 2.08|ir 2.08 2.24|al 2.24 2.40|baño. 2.40 2.88|El 2.96 3.12|perezoso 3.12 3.60|baja 3.60 3.84|del 3.84 4.00|árbol 4.00 4.32|más 4.32 4.56|o 4.56 4.64|menos 4.64 4.96|una 4.96 5.12|vez 5.12 5.28|por 5.28 5.44|semana. 5.44 5.92|En 5.92 6.08|el 6.08 6.24|suelo 6.24 6.48|casi 6.48 6.72|no 6.72 6.88|puede 6.88 7.04|correr 7.04 7.44|ni 7.44 7.52|defenderse. 7.52 8.32|Y 8.40 8.48|en 8.48 8.64|una 8.64 8.80|sola 8.80 8.96|visita 9.04 9.44|puede 9.44 9.60|perder 9.60 10.00|hasta 10.00 10.24|un 10.24 10.40|tercio 10.40 10.80|de 10.80 10.96|su 10.96 11.04|peso. 11.04 11.52|Entonces, 11.60 12.16|¿por 12.16 12.32|qué 12.32 12.48|no 12.48 12.56|lo 12.56 12.72|suelta 12.72 13.12|desde 13.12 13.44|arriba? 13.44 13.92|Los 14.30 14.54|científicos 14.54 15.10|todavía 15.10 15.50|lo 15.50 15.58|discuten. 15.58 16.22|¿Tú 16.38 16.46|qué 16.46 16.62|crees? 16.62 17.18|Dímelo, 17.26 17.82|y 17.82 17.98|sígueme. 17.98 18.46|Yo 18.54 18.70|espero 18.70 19.02|aquí, 19.02 19.42|que 19.50 19.66|va 19.66 19.82|para 19.82 20.06|largo. 20.06 20.38"""
W=[(p[0],float(p[1]),float(p[2]) if len(p)>2 else None) for p in (x.split() for x in T.split('|'))]
W=[(w,a,b or W[i+1][1]) for i,(w,a,b) in enumerate(W)]
G=[]
for w in W:
    g=G[-1] if G else None
    if g and len(g)<3 and g[-1][0][-1] not in '.,:!?' and len(' '.join(q[0] for q in g+[w]))<=16: g.append(w)
    else: G.append([w])
