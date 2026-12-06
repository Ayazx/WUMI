# Wave 12 verification

| Gate | Result |
| --- | --- |
| Migration | 0258 replayed on the pinned synthetic database through 0257 |
| pgTAP | 41 assertions passed |
| Web unit suite | 140 passed, including 18 new voice tests |
| Lint | Zero errors. Token, PHI-log and brand gates passed. |
| Production build | Next.js webpack and TypeScript passed |
| HTTP to database | Signed synthetic Twilio and bridge events exercised the loopback ingress, real PostgREST and PostgreSQL |
| Browser | Four themed axe scans, explicit AAL2 callback reveal, and denied unrelated staff scope passed in Chromium |
| Patch replay | Both patches applied on clean baseline checkouts and reproduced their committed trees |

The network test confirms webhook orchestration and a claimed transfer receipt. Audio playback, dial-out, verified patient identity and the connection of a live media leg to a human were outside its test path.
