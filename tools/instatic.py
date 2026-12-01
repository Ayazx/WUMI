#!/usr/bin/env python3
"""Minimal Instatic MCP driver (raw JSON-RPC over Streamable HTTP)."""
import json, sys, urllib.request

AUTH = "Bearer imcp_pat_TdmpGyxNCQjV7B5nyjrUCxLsZm8X2HmBxW_NhcEs8q4"
URL = "http://localhost:3003/_instatic/mcp"


def call(name, args=None, timeout=60):
    payload = json.dumps({"jsonrpc": "2.0", "id": 1, "method": "tools/call",
                          "params": {"name": name, "arguments": args or {}}})
    req = urllib.request.Request(URL, data=payload.encode(), headers={
        "Authorization": AUTH, "Content-Type": "application/json",
        "Accept": "application/json, text/event-stream"})
    raw = urllib.request.urlopen(req, timeout=timeout).read().decode()
    lines = [l for l in raw.split("\n") if l.startswith("data:")]
    j = json.loads(lines[-1][6:]) if lines else {"raw": raw}
    c = j.get("result", {}).get("content", [])
    if c:
        return c[0].get("text", "")
    return json.dumps(j)[:1200]


if __name__ == "__main__":
    tool = sys.argv[1]
    args = json.loads(sys.argv[2]) if len(sys.argv) > 2 else {}
    print(call(tool, args))
