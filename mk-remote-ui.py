import json,sys
def H(s):
    h=2166136261
    for ch in s:
        h^=ord(ch); h=(h*16777619)&0xFFFFFFFF
    return format(h,'x')
js=open(sys.argv[1],encoding='utf-8').read() if len(sys.argv)>1 and sys.argv[1]!='-' else ''
css=open(sys.argv[2],encoding='utf-8').read() if len(sys.argv)>2 and sys.argv[2]!='-' else ''
v=int(sys.argv[3]) if len(sys.argv)>3 else 1
out={'v':v,'js':js,'css':css,'h':H(js+'\u0000'+css)}
open('remote-ui.json','w',encoding='utf-8').write(json.dumps(out,ensure_ascii=False))
print('wrote remote-ui.json v',v,'js',len(js),'css',len(css),'h',out['h'])
