"""Subtítulos: minutaje palabra a palabra de audio/es.mp3 (palabra inicio), agrupadas en 1-3 palabras."""
T="""Este 0.00 0.32|oso 0.32 0.48|es 0.48 0.64|pésimo 0.64 1.12|en 1.12 1.20|lo 1.20 1.28|único 1.28 1.68|que 1.68 1.84|hace. 1.84 2.24|Entrevista 2.32 2.96|de 2.96 3.04|trabajo. 3.04 3.68|¿Puesto? 3.84 4.32|Comer 4.48 4.80|bambú, 4.80 5.28|hasta 5.28 5.52|catorce 5.52 5.92|horas 5.92 6.16|al 6.16 6.32|día. 6.32 6.72|¿Preparación? 6.72 7.52|Ninguna: 7.60 8.24|tiene 8.32 8.64|tripas 8.64 8.96|de 8.96 9.04|carnívoro. 9.04 9.60|¿Rendimiento? 9.68 10.48|Digiere 10.56 10.96|más 10.96 11.12|o 11.12 11.20|menos 11.20 11.52|el 11.52 11.60|diecisiete 11.60 12.08|por 12.08 12.24|ciento. 12.24 12.72|El 12.80 12.96|resto 12.96 13.28|sale 13.28 13.52|casi 13.52 13.84|igual. 13.84 14.24|¿Algo 14.40 14.72|a 14.72 14.72|su 14.72 14.88|favor? 14.88 15.36|Un 15.69 16.01|hueso 16.01 16.33|de 16.33 16.41|la 16.41 16.49|muñeca 16.49 16.97|que 16.97 17.13|usa 17.13 17.37|como 17.37 17.61|pulgar. 17.61 18.17|¿Tú 18.25 18.41|lo 18.41 18.49|contratarías? 18.49 19.37|Dímelo, 19.37 20.01|y 20.09 20.25|sígueme. 20.25 20.81|Nosotros 20.81 21.37|ya 21.37 21.45|le 21.45 21.53|hemos 21.53 21.77|dado 21.77 21.93|el 21.93 22.01|puesto. 22.01 22.57|Lástima: 22.65 23.29"""
W=[(p[0],float(p[1]),float(p[2]) if len(p)>2 else None) for p in (x.split() for x in T.split('|'))]
W=[(w,a,b or W[i+1][1]) for i,(w,a,b) in enumerate(W)]
G=[]
for w in W:
    g=G[-1] if G else None
    if g and len(g)<3 and g[-1][0][-1] not in '.,:!?' and len(' '.join(q[0] for q in g+[w]))<=16: g.append(w)
    else: G.append([w])
