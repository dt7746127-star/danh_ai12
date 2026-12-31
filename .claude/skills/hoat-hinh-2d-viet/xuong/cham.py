"""Máy nghe lại và chấm phát âm: so từng tiếng với lời gốc, kèm độ chắc chắn của từng tiếng."""
import re,sys,subprocess,difflib,json,numpy as np
CS='không một hai ba bốn năm sáu bảy tám chín'.split()
def so(n):
    if n<10: return CS[n]
    if n<20: return 'mười'+('' if n==10 else ' '+('lăm' if n==15 else CS[n-10]))
    if n<100: return CS[n//10]+' mươi'+('' if n%10==0 else ' '+{1:'mốt',5:'lăm'}.get(n%10,CS[n%10]))
    if n<1000: return CS[n//100]+' trăm'+('' if n%100==0 else (' lẻ ' if n%100<10 else ' ')+so(n%100))
    return so(n//1000)+' nghìn'+('' if n%1000==0 else ' '+so(n%1000)) if n<10**6 else str(n)
DOI={'mươi':'mười','ngàn':'nghìn','fansipan':'phan xi păng','facebook':'facebook','m':'mét','sapa':'sa pa','micro':'mi crô','metro':'mê trô','micrô':'mi crô','mêtrô':'mê trô'}
def tach(s):
    s=re.sub(r'(\d)\.(\d{3})',r'\1\2',s.lower());s=re.sub(r'(\d+)\s*/\s*(\d+)',r'\1 tháng \2',s)
    s=re.sub(r'\d+',lambda m:' '+so(int(m[0]))+' ',s)
    return ' '.join(DOI.get(w,w) for w in re.findall(r'\w+',s)).split()
def nap_may(n=2):
    from faster_whisper import WhisperModel
    return WhisperModel('large-v3-turbo',device='cpu',compute_type='int8',cpu_threads=n)
def nghe(m,f):
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',str(f),'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
    ra=[]
    for s in m.transcribe(x,language='vi',beam_size=1,word_timestamps=True)[0]:
        for w in s.words:
            if ra and re.match(r'[.,/]\d',w.word): ra[-1]=(ra[-1][0]+w.word,ra[-1][1],w.end,ra[-1][3])   # "2" + ".000"
            else: ra.append((w.word,w.start,w.end,w.probability))
    return ra
def cham(ws,goc):
    A=tach(goc);B=[];Q=[]
    for w in ws:
        for z in tach(w[0]): B.append(z);Q.append(w[1:])
    O=difflib.SequenceMatcher(None,A,B,False).get_opcodes()
    sai=[(' '.join(A[a:b]),' '.join(B[c:d])) for o,a,b,c,d in O if o!='equal']
    moc=[None]*len(A)
    for o,a,b,c,d in O:
        if o=='equal':
            for k in range(b-a): moc[a+k]=Q[c+k][0] if c+k==0 or Q[c+k][0]!=Q[c+k-1][0] else None
    n=sum(max(len(x.split()),len(y.split())) for x,y in sai)
    return n,sai,(float(np.mean([min(1,q[2]) for q in Q])) if Q else 0),moc
