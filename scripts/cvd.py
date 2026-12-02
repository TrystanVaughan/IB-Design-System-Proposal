from ok import s2l, hex2rgb
import math, itertools
M={'normal':[[1,0,0],[0,1,0],[0,0,1]],
'protan':[[0.152286,1.052583,-0.204868],[0.114503,0.786281,0.099216],[-0.003882,-0.048116,1.051998]],
'deutan':[[0.367322,0.860646,-0.227968],[0.280085,0.672501,0.047413],[-0.011820,0.042940,0.968881]],
'tritan':[[1.255528,-0.076749,-0.178779],[-0.078411,0.930809,0.147602],[0.004733,0.691367,0.303900]]}
def lab(h,m):
    r=[s2l(x) for x in hex2rgb(h)]
    r=[max(0,min(1,sum(M[m][i][j]*r[j] for j in range(3)))) for i in range(3)]
    R,G,B=r
    l=0.4122214708*R+0.5363325363*G+0.0514459929*B; mm=0.2119034982*R+0.6806995451*G+0.1073969566*B; s=0.0883024619*R+0.2817188376*G+0.6299787005*B
    l,mm,s=[x**(1/3) for x in (l,mm,s)]
    return (0.2104542553*l+0.7936177850*mm-0.0040720468*s, 1.9779984951*l-2.4285922050*mm+0.4505937099*s, 0.0259040371*l+0.7827717662*mm-0.8086757660*s)
def dE(a,b,m): A,B=lab(a,m),lab(b,m); return math.dist(A,B)
def report(name,cols):
    keys=list(cols); worst={}
    for m in M:
        worst[m]=min((dE(cols[a],cols[b],m),a+'/'+b) for a,b in itertools.combinations(keys,2))
    print(name, {m:(round(v[0],3),v[1]) for m,v in worst.items()})
