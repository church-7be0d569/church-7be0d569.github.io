import json,sys,time,urllib.request,base64
from websocket import create_connection
P=lambda *a: print(*a,flush=True)
class C:
    def __init__(self,ws): self.ws=ws; self.i=0
    def cmd(self,m,p=None):
        self.i+=1; mid=self.i
        self.ws.send(json.dumps({'id':mid,'method':m,'params':p or {}}))
        while True:
            r=json.loads(self.ws.recv())
            if r.get('id')==mid:
                if 'error' in r: raise RuntimeError(m+': '+str(r['error']))
                return r.get('result',{})
def main(port,shots):
    ts=json.load(urllib.request.urlopen('http://127.0.0.1:%d/json'%port))
    url=[t['webSocketDebuggerUrl'] for t in ts if t['type']=='page'][0]
    ws=create_connection(url,timeout=45); ws.settimeout(45)
    c=C(ws); P('connected'); c.cmd('Page.enable'); P('page enabled')
    for s in shots:
        c.cmd('Emulation.setDeviceMetricsOverride',{'width':s['w'],'height':s['h'],'deviceScaleFactor':s.get('dsf',2),'mobile':True})
        c.cmd('Page.navigate',{'url':s['url']}); P('nav',s['url'].split('/')[-1],s['w'],s['h'])
        time.sleep(s.get('settle',4.5))
        for delay,expr in s.get('js',[]):
            time.sleep(delay); c.cmd('Runtime.evaluate',{'expression':expr}); P('  js',expr)
        time.sleep(s.get('wait',0.4))
        r=c.cmd('Runtime.evaluate',{'expression':'JSON.stringify({iw:innerWidth,ih:innerHeight,sh:document.documentElement.scrollHeight,doq:(function(){var d=document.getElementById("doq");if(!d)return null;var b=d.getBoundingClientRect();return{h:Math.round(b.height),top:Math.round(b.top)}})()})','returnByValue':True})
        P('  probe',r['result'].get('value'))
        img=c.cmd('Page.captureScreenshot',{'format':'png','captureBeyondViewport':False})
        open(s['out'],'wb').write(base64.b64decode(img['data'])); P('  saved',s['out'])
    ws.close(); P('done')
main(int(sys.argv[1]),json.load(open(sys.argv[2])))
