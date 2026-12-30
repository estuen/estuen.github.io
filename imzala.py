# APK imza düzeni v2, yalnız standart kitaplık ve openssl. Kullanım: python imzala.py imzasiz.apk imzali.apk
import sys,struct,hashlib,subprocess,os,zipfile
D=os.path.dirname(os.path.abspath(__file__));KEY=os.path.join(D,'anahtar','kulube.key');CRT=os.path.join(D,'anahtar','kulube.crt')
lp=lambda b:struct.pack('<I',len(b))+b
ssl=lambda *a,i=None:subprocess.run(['openssl',*a],input=i,capture_output=True,check=True).stdout
a=open(sys.argv[1],'rb').read();e=a.rfind(b'PK\x05\x06');assert e>0 and struct.unpack('<H',a[e+20:e+22])[0]==len(a)-e-22
cs,co=struct.unpack('<II',a[e+12:e+20]);assert co+cs==e and a[co-16:co]!=b'APK Sig Block 42'
par=[p[i:i+1048576] for p in(a[:co],a[co:e],a[e:]) for i in range(0,len(p),1048576)]
oz=hashlib.sha256(b'\x5a'+struct.pack('<I',len(par))+b''.join(hashlib.sha256(b'\xa5'+struct.pack('<I',len(p))+p).digest() for p in par)).digest()
ALG=0x0103;der=ssl('x509','-in',CRT,'-outform','DER');pub=ssl('pkey','-in',KEY,'-pubout','-outform','DER')
sd=lp(lp(struct.pack('<I',ALG)+lp(oz)))+lp(lp(der))+lp(b'')
im=ssl('dgst','-sha256','-sign',KEY,i=sd)
v2=lp(lp(lp(sd)+lp(lp(struct.pack('<I',ALG)+lp(im)))+lp(pub)))
c=struct.pack('<QI',len(v2)+4,0x7109871a)+v2
n=len(c)+24;blk=struct.pack('<Q',n)+c+struct.pack('<Q',n)+b'APK Sig Block 42'
open(sys.argv[2],'wb').write(a[:co]+blk+a[co:e]+a[e:e+16]+struct.pack('<I',co+len(blk))+a[e+20:])
assert zipfile.ZipFile(sys.argv[2]).testzip() is None;print('imzalandı',os.path.getsize(sys.argv[2]))
