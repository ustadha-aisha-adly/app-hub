import json,base64,gzip,os,urllib.request
P=json.loads(gzip.decompress(base64.b64decode(open("_build/payload.b64").read())))
for k,v in P.items():
    d=os.path.dirname(k)
    if d: os.makedirs(d,exist_ok=True)
    open(k,"wb").write(base64.b64decode(v))
meta=json.load(open("_build/fatiha_meta.json",encoding="utf-8"))
out=[]
for m in meta:
    u="https://drive.usercontent.google.com/download?id="+m["id"]+"&export=download&confirm=t"
    d=urllib.request.urlopen(u,timeout=120).read()
    assert len(d)>1000 and not d.startswith(b"<!DOCTYPE") and not d.startswith(b"<html"), m["n"]
    out.append({"g":m["g"],"t":m["t"],"m":m["m"],"n":m["n"],"b":base64.b64encode(d).decode()})
t=open("_build/fatiha_template.html",encoding="utf-8").read()
open("kanz/fatiha/index.html","w",encoding="utf-8").write(t.replace("__DATA__",json.dumps(out,ensure_ascii=False),1))
print("built")
