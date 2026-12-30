"""Subtítulos: minutaje palabra a palabra de audio/es.mp3 (palabra inicio), agrupadas en 1-3 palabras."""
T="""Intenta 0.00 0.48|no 0.48 0.56|bostezar 0.56 1.12|con 1.12 1.20|este 1.20 1.44|vídeo. 1.44 1.92|Primer 1.92 2.32|tigre. 2.32 2.80|¿Sigues 2.88 3.20|ahí? 3.20 3.60|El 3.60 3.76|bostezo 3.76 4.16|se 4.16 4.24|contagia, 4.24 4.80|y 4.80 4.96|no 4.96 5.12|solo 5.12 5.28|entre 5.28 5.52|humanos. 5.52 6.08|En 6.16 6.24|un 6.24 6.40|estudio, 6.40 6.72|los 6.72 6.96|leones 6.96 7.36|que 7.36 7.44|se 7.44 7.52|contagiaban 7.52 8.16|acababan 8.16 8.56|moviéndose 8.56 9.12|a 9.12 9.12|la 9.12 9.28|vez. 9.28 9.60|En 9.60 9.76|otro, 9.76 10.08|veintiún 10.16 10.64|perros 10.64 10.96|de 10.96 11.04|veintinueve 11.04 11.52|bostezaron 11.52 12.24|al 12.24 12.32|ver 12.32 12.48|bostezar 12.48 12.96|a 12.96 13.04|una 13.04 13.28|persona. 13.28 13.76|Aunque 14.24 14.56|no 14.56 14.72|todos 14.72 14.96|los 14.96 15.20|estudios 15.20 15.60|lo 15.68 15.76|confirman. 15.76 16.40|Ahora 16.48 16.80|te 16.80 16.96|toca 16.96 17.20|a 17.20 17.20|ti. 17.20 17.52|Último 17.60 17.92|intento... 17.92 18.48|¿Has 18.56 18.72|caído? 18.72 19.20|Sí 19.28 19.52|o 19.52 19.60|no. 19.60 19.76|Sígueme, 19.84 20.40|y 20.48 20.56|si 20.56 20.72|has 20.72 20.80|aguantado, 20.80 21.44|otra 21.52 21.84|ronda: 21.84 22.16"""
W=[(p[0],float(p[1]),float(p[2]) if len(p)>2 else None) for p in (x.split() for x in T.split('|'))]
W=[(w,a,b or W[i+1][1]) for i,(w,a,b) in enumerate(W)]
G=[]
for w in W:
    g=G[-1] if G else None
    if g and len(g)<3 and g[-1][0][-1] not in '.,:!?' and len(' '.join(q[0] for q in g+[w]))<=16: g.append(w)
    else: G.append([w])
