import json,sys,time,urllib.request,base64
from websocket import create_connection
P=lambda *a: print(*a,flush=True)
class C:
    def __init__(s,ws): s.ws=ws; s.i=0
    def cmd(s,m,p=None):
        s.i+=1; mid=s.i; s.ws.send(json.dumps({'id':mid,'method':m,'params':p or {}}))
        while True:
            r=json.loads(s.ws.recv())
            if r.get('id')==mid:
                if 'error' in r: raise RuntimeError(m+': '+str(r['error']))
                return r.get('result',{})
def ev(c,expr):
    r=c.cmd('Runtime.evaluate',{'expression':expr,'returnByValue':True,'awaitPromise':False})
    if 'exceptionDetails' in r: return 'EXC:'+json.dumps(r['exceptionDetails'])[:300]
    return json.dumps(r['result'].get('value'))[:300]
port=int(sys.argv[1]); url=sys.argv[2]; w=int(sys.argv[3]); h=int(sys.argv[4]); out=sys.argv[5]
ts=json.load(urllib.request.urlopen('http://127.0.0.1:%d/json'%port))
ws=create_connection([t['webSocketDebuggerUrl'] for t in ts if t['type']=='page'][0],timeout=30); ws.settimeout(30)
c=C(ws); c.cmd('Page.enable')
c.cmd('Emulation.setDeviceMetricsOverride',{'width':w,'height':h,'deviceScaleFactor':2,'mobile':True})
c.cmd('Page.navigate',{'url':url}); P('navigated')
for t in (3,6,10):
    time.sleep(3)
    P('t=%ds'%t,'ready',ev(c,'document.readyState'),'doqStart',ev(c,'typeof doqStart'),'body',ev(c,'document.body.innerHTML.length'))
P('start:',ev(c,'(function(){try{doqStart();return "ok"}catch(e){return "ERR "+e.message}})()'))
time.sleep(0.6)
P('doq?',ev(c,'!!document.getElementById("doq")'),'rect',ev(c,'(function(){var d=document.getElementById("doq");if(!d)return null;var b=d.getBoundingClientRect();return Math.round(b.height)+"@"+Math.round(b.top)})()'))
img=c.cmd('Page.captureScreenshot',{'format':'png','captureBeyondViewport':False})
open(out,'wb').write(base64.b64decode(img['data'])); P('saved',out)
