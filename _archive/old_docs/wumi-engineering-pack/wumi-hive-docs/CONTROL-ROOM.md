# WUMI HIVE control room (directive 003)

## What is running

- One Ghostty window: `ghostty -e tmux attach -t WUMI-HIVE` (verified in the process list).
- One tmux session `WUMI-HIVE`, 10 panes, each attached to an **existing** OpenCode server and
  **existing** primary agent session. No duplicate servers or sessions were created.
- Pane identities and attached sessions are verified by `scripts/control-room-health.sh` → PASS.

## Launch

```
/Users/mac/Founder-OS/WUMI/wumi-hive/scripts/launch-control-room.sh
```

Idempotent: starts only dead team servers, refuses an incomplete session map, creates the tmux session
only if absent. If Ghostty cannot be opened, the script prints:

```
open -na Ghostty.app --args -e 'tmux attach -t WUMI-HIVE'
```

## Reattach after closing Ghostty

```
tmux attach -t WUMI-HIVE
```

The tmux session lives in the tmux server, not in Ghostty; closing the window detaches only.

## Controls

| Action | Key |
|---|---|
| Switch pane | `Ctrl-b` then `o` (or arrow keys) |
| Zoom current pane | `Ctrl-b` then `z` |
| Switch window | `Ctrl-b` then `n` / `p` |
| Detach | `Ctrl-b` then `d` |
| List panes with identities | `tmux list-panes -t WUMI-HIVE:0 -F '#{pane_index} #{pane_title}'` |

## Health

```
wumi-hive/scripts/control-room-health.sh   # 10 panes, identity + session match
wumi-hive/scripts/hive-healthcheck.sh      # 10 servers, delivery, website freeze
```

Both must print PASS before work is dispatched.
