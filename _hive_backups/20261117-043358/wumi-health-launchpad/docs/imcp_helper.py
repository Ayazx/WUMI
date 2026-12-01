import json, sys, urllib.request
AUTH = "Bearer imcp_pat_TdmpGyxNCQjV7B5nyjrUCxLsZm8X2HmBxW_NhcEs8q4"
URL = "http://localhost:3001/_instatic/mcp"
def call(name, args=None, timeout=20):
    payload = json.dumps({"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":name,"arguments":args or {}}})
    req = urllib.request.Request(URL, data=payload.encode(), headers={"Authorization":AUTH,"Content-Type":"application/json","Accept":"application/json, text/event-stream"})
    resp = urllib.request.urlopen(req, timeout=timeout).read().decode()
    line = [l for l in resp.split("\n") if l.startswith("data:")][-1]
    j = json.loads(line[6:])
    return j.get("result", {}).get("content", [{}])[0].get("text", "") or json.dumps(j)[:400]
