import numpy as np, wave
SR=44100; DUR=18.0; N=int(SR*DUR); B=0.5
L=np.zeros(N); R=np.zeros(N)       # dry bus
WL=np.zeros(N); WR=np.zeros(N)     # reverb send
rng=np.random.default_rng(3)
def mf(m): return 440*2**((m-69)/12)
def put(sig,t0,g=1.0,pan=0.0,send=0.0):
    i=int(t0*SR); n=min(len(sig),N-i)
    if n<=0: return
    sig=sig[:n]*g; l=np.cos((pan+1)*np.pi/4); r=np.sin((pan+1)*np.pi/4)
    L[i:i+n]+=sig*l; R[i:i+n]+=sig*r
    if send: WL[i:i+n]+=sig*l*send; WR[i:i+n]+=sig*r*send
def tt(d): return np.arange(int(d*SR))/SR
def lp(x,fc):
    a=1-np.exp(-2*np.pi*fc/SR); y=np.zeros_like(x); s=0.
    for i,v in enumerate(x): s+=a*(v-s); y[i]=s
    return y
def hp(x,fc): return x-lp(x,fc)
# ---- instruments
def kick():
    t=tt(.32); f=45+95*np.exp(-t*28); ph=2*np.pi*np.cumsum(f)/SR
    return (np.sin(ph)*np.exp(-t*9)+.25*np.sin(ph*2)*np.exp(-t*30))*(1-np.exp(-t*900))
def clap():
    t=tt(.22); n=rng.standard_normal(len(t)); n=hp(lp(n,5000),900)
    env=np.exp(-t*22)+.6*np.exp(-np.maximum(t-.012,0)*26)*(t>.012)+.4*np.exp(-np.maximum(t-.024,0)*26)*(t>.024)
    return n*env
def hat(op=False):
    t=tt(.25 if op else .06); n=hp(rng.standard_normal(len(t)),7000)
    return n*np.exp(-t*(14 if op else 60))
def shaker():
    t=tt(.07); n=hp(rng.standard_normal(len(t)),5500); return n*np.exp(-t*45)
def pluck(f,d=.55):
    t=tt(d); e=np.exp(-t*7)
    return (np.sin(2*np.pi*f*t)+.38*np.sin(2*np.pi*2*f*t)*np.exp(-t*10)+.12*np.sin(2*np.pi*4.02*f*t)*np.exp(-t*25))*e*(1-np.exp(-t*600))
def bell(f,d=1.4):
    t=tt(d); e=np.exp(-t*3.2)
    return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*2.76*f*t)*np.exp(-t*3)+.25*np.sin(2*np.pi*5.4*f*t)*np.exp(-t*6))*e*(1-np.exp(-t*800))
def bass(f,d=.42):
    t=tt(d); e=np.exp(-t*4.5)*(1-np.exp(-t*200))
    return (np.sin(2*np.pi*f*t)+.3*np.sin(2*np.pi*2*f*t))*e
def pad(notes,d,fade=.5):
    t=tt(d); y=np.zeros(len(t))
    for m in notes:
        for det in (-.07,0,.07):
            f=mf(m)*2**(det/12)
            y+=np.sin(2*np.pi*f*t+rng.random()*6)+.35*np.sin(2*np.pi*2*f*t+rng.random()*6)+.12*np.sin(2*np.pi*3*f*t)
    y/=len(notes)*3
    env=np.minimum(1,t/fade)*np.minimum(1,(d-t)/fade); return y*env
def whoosh(d,up=True):
    t=tt(d); n=rng.standard_normal(len(t)); y=np.zeros(len(t)); s=0.
    fc=(300+5200*(t/d)**2) if up else (5500-5000*(t/d))
    a=1-np.exp(-2*np.pi*fc/SR)
    for i in range(len(t)): s+=a[i]*(n[i]-s); y[i]=s
    return y*(np.sin(np.pi*t/d)**1.5)
def thud(f0=95,d=.35):
    t=tt(d); f=f0*.55+f0*.8*np.exp(-t*20); ph=2*np.pi*np.cumsum(f)/SR
    return np.sin(ph)*np.exp(-t*12)*(1-np.exp(-t*900))
# ---- harmony: bars of 2s
CH=[('Am',[57,60,64]),('F',[53,57,60]),('C',[48,55,64]),('G',[55,59,62]),('Am',[57,60,64]),('F',[53,57,60]),('C',[48,55,64]),('G',[55,59,62]),('C',[48,55,64])]
ROOT={'Am':45,'F':41,'C':36,'G':43}
TRI={'Am':[57,60,64,69,72,69,64,60],'F':[53,57,60,65,69,65,60,57],'C':[60,64,67,72,76,72,67,64],'G':[55,59,62,67,71,67,62,59]}
for bar,(nm,ns) in enumerate(CH):
    t0=bar*2.0
    put(pad([n+12 if n<50 else n for n in ns],2.35 if bar<8 else 2.0,fade=.6),t0-.1 if bar else 0,g=.075,pan=0,send=.5)
# kick pattern
def kicks():
    out=[]
    for k in range(36):
        t=k*B
        if t<4.0: 
            if k%4 in (0,2) or k==7: out.append(t)
        elif t<14.0: out.append(t)
        elif t==14.0: out.append(t)
        elif 14<t<16 and k%4==0: out.append(t)
    return out
KT=kicks()
for t in KT: put(kick(),t,g=.62)
# claps
for k in range(36):
    t=k*B
    if 4.0<=t<14.0 and k%4 in (1,3): put(clap(),t,g=.075,pan=.05,send=.12)
for t in (3.5,3.625,3.75,3.875): put(clap(),t,g=.04+(t-3.5)*.12)
for t in (7.5,7.625,7.75,7.875): put(clap(),t,g=.04+(t-7.5)*.12)
# hats / shaker
k=0
while k*.25<14.0:
    t=k*.25
    if k%2==0 and t>=0: put(hat(),t,g=.022 if t<8 else .028,pan=.25)
    if k%4==2 and t>=8: put(hat(True),t,g=.02,pan=-.2)
    if k%2==1 and t>=4: put(shaker(),t,g=.02,pan=-.3)
    k+=1
# bass
for bar,(nm,ns) in enumerate(CH[:7]):
    t0=bar*2.0; r=ROOT[nm]
    pat=[(0,0),(1.5,0),(2.5,12),(3.0,7)] if bar>=2 else [(0,0),(2.5,0)]
    for bt,ofs in pat: put(bass(mf(r+ofs)),t0+bt*B,g=.34)
put(bass(mf(43),1.4),14.0,g=.3); put(bass(mf(36),1.9),16.0,g=.3)
# pluck arps (8ths), duck 14-16 softer
for bar,(nm,ns) in enumerate(CH[:8]):
    for j,m in enumerate(TRI[nm]):
        t=bar*2.0+j*.25
        if t<14.0+1.9:
            g=.1 if t<4 else .075
            if t>=14.0: g=.06
            put(pluck(mf(m+12 if m<60 else m)),t,g=g,pan=(-.45 if j%2 else .45),send=.35)
# sparkle at the end
MEL={'Am':[(0,76),(1,81),(1.5,84),(2.5,83),(3,81)],'F':[(0,81),(1,84),(1.5,81),(2.5,79),(3,77)],'C':[(0,79),(1,76),(1.5,79),(2.5,84),(3,86)],'G':[(0,86),(1,83),(1.5,79),(2.5,81),(3,83)]}
for bar in range(4,7):
    nm=CH[bar][0]
    for bt,m in MEL[nm]: put(bell(mf(m),1.0),bar*2.0+bt*B,g=.12,pan=.15,send=.4)
# outro: big stab at 14.0 and final chord at 16.0
for m in (62,67,71,74): put(bell(mf(m),2.0),14.0,g=.10,pan=0,send=.5)
for bt,m in ((2,83),(3,79)): put(bell(mf(m),1.2),14+bt*B,g=.1,pan=.2,send=.45)
for bt,m in ((0,76),(1,79),(2,84)): put(bell(mf(m),2.2),16+bt*B,g=.12,pan=.1,send=.5)
for m in (60,64,67,72): put(bell(mf(m),2.0),16.0,g=.07,send=.5)
# ---- sfx (in key)
for t0,d in ((3.55,.5),(7.55,.5),(13.55,.5)): put(whoosh(d),t0,g=.12,pan=0,send=.15)
put(whoosh(.5,False),10.85,g=.07,pan=0)
# S1 word hits: pop tones on chord tones of Am/F (A5, C6, E6) ; NEW = bell
for t0,m in ((0.0,81),(0.5,84),(1.5,88)): put(pluck(mf(m),.4),t0,g=.12,send=.3)
put(bell(mf(93),1.0),2.0,g=.07,pan=.3,send=.4); put(thud(),2.0,g=.35)
# S2 beat ticks as cards scroll
for t0,m in ((4.0,72),(4.5,76),(5.0,79),(5.5,84)): put(pluck(mf(m),.3),t0,g=.05,pan=-.3,send=.3)
# S3 thuds for cards + ticks for pills
for t0 in (8.5,9.0,9.5,11.5,12.0,12.5): put(thud(),t0,g=.38)
for t0,m in ((9.9,72),(10.15,76),(10.4,79),(12.9,76),(13.15,79),(13.4,84)): put(pluck(mf(m+12),.25),t0,g=.07,pan=.4,send=.3)
# S4
put(thud(80,.5),14.5,g=.5); put(bell(mf(86),.9),14.55,g=.05,send=.4)
for t0,m in ((14.95,79),(15.4,83),(15.85,86),(16.2,91)): put(pluck(mf(m),.3),t0,g=.07,pan=.2,send=.3)
# ---- reverb (noise IR, FFT conv)
def ir(d=1.6):
    t=tt(d); n=rng.standard_normal((2,len(t)))*np.exp(-t*3.2)
    for c in range(2): n[c]=lp(n[c],4500)
    return n
IR=ir(); 
def conv(x,h):
    n=len(x)+len(h); f=1<<(n-1).bit_length()
    return np.fft.irfft(np.fft.rfft(x,f)*np.fft.rfft(h,f),f)[:len(x)]
rl=conv(WL,IR[0])*.03; rr=conv(WR,IR[1])*.03
# sidechain duck on pad/pluck/reverb? apply gentle global duck to melodic = approximate: duck whole mix lightly on kicks except kick itself is in mix -> skip; use pad duck
duck=np.ones(N)
for t in KT:
    i=int(t*SR); n=min(int(.22*SR),N-i); duck[i:i+n]=np.minimum(duck[i:i+n],1-.28*np.exp(-np.arange(n)/SR/.07))
mixL=(L+rl)*duck; mixR=(R+rr)*duck
# fade in/out
fo=np.ones(N); fn=int(.9*SR); fo[-fn:]=np.linspace(1,0,fn)**1.5
mixL*=fo; mixR*=fo
st=np.stack([mixL,mixR],1); st=np.tanh(st*1.3)/1.3
st/=np.abs(st).max()/.89
with wave.open('music.wav','wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st*32767).astype('<i2').tobytes())
print('ok',np.sqrt((st**2).mean()))
