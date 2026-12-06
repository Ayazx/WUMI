# Wumi Wave 12 voice runtime

This package implements signed voice-event intake, durable call sessions, a staffed callback queue, and the operations monitor for CL05 and A04.

| Target | Baseline | Patch |
| --- | --- | --- |
| WUMI-V1.01 | `e7c0c5baa531762f06f5d7332b520e4c57c12956` | `patches/0001-WUMI-V1.01-voice-sessions.patch` |
| WUMI-Platform | `f3421b4` | `patches/0002-WUMI-Platform-voice-runtime.patch` |

Apply each patch with `git am` on a review branch. Apply migration 0258 after 0257 on a disposable staging database. Refresh PostgREST schema metadata before the worker starts. Migration 0258 also corrects the inherited channel-settings audit trigger to use the table's facility key.

## What runs locally

- Signed Meta WhatsApp Calling, Twilio Voice and LiveKit SIP lifecycle intake. The runtime separates facilities and deduplicates provider retries.
- The shared number or SIP identity is used as a transport address. Every session stays in an unverified posture until staff verify the caller using their approved workflow. Voice responses contain no patient record or appointment data.
- The configured site's blackout windows, missed calls, ambiguous identity and media confidence below 0.55 create staffed queue work. The database commits the handoff and session together. The worker emits an acknowledgement only after persistence.
- Booking phrases carry a bounded intent to the staffed queue. The monitor links authorized staff to the existing appointment workspace. The monitor is available at `/operations/communications/voice`.
- An explicit callback reveal requires a claimed handoff, the claiming staff account, its facility scope and AAL2. The destination is stored bound-encrypted. The monitor feed contains only non-contact operational details.
- A real transfer receipt may mark the call transferred only after the handoff is claimed. The worker does not treat a queue entry as a connected call.

## Deployment boundary

The pinned Hospital Web app applies its browser-session gate to the two new API paths. Keep that gate for the workstation. Use the standalone Node voice ingress for provider callbacks, behind a dedicated HTTPS listener that forwards the two exact paths. The ingress binds to loopback and uses the same route-handler implementation and database. Run it from the Hospital Web directory using current Node 22+ TypeScript support.

```sh
node --input-type=module -e 'const {startVoiceIngress}=await import("./src/lib/voice-agent-runtime.ts"); startVoiceIngress(3125)'
```

A process is configured for one facility. Keep webhook bodies, authorization headers and callback destinations out of infrastructure access logs. Configure distinct secret values for hash, provider signatures and the private bridge. Keep the database service credential on the ingress host.

| Scope | Environment variables |
| --- | --- |
| Common | `VOICE_AGENT_ENABLED=true`, `VOICE_AGENT_FACILITY_ID`, `VOICE_CALLER_HASH_KEY`, `VOICE_DATABASE_URL`, `VOICE_DATABASE_KEY` |
| Meta | `VOICE_META_ENTITLED=true`, `VOICE_META_APP_SECRET`, `VOICE_META_VERIFY_TOKEN`, `VOICE_META_ACCOUNT_ID`, `VOICE_META_NUMBER_ID` |
| Twilio | `VOICE_TWILIO_ENTITLED=true`, `VOICE_TWILIO_ACCOUNT_SID`, `VOICE_TWILIO_AUTH_TOKEN`, `VOICE_TWILIO_NUMBER`, `VOICE_TWILIO_WEBHOOK_URL` |
| LiveKit | `VOICE_LIVEKIT_ENTITLED=true`, `VOICE_LIVEKIT_API_KEY`, `VOICE_LIVEKIT_API_SECRET`, `VOICE_LIVEKIT_TRUNK_ID` |
| Media bridge | `VOICE_BRIDGE_SIGNING_SECRET` |

For Twilio, use the exact HTTPS status-callback URL ending in `/api/integrations/voice/webhook?provider=twilio`. A provider voice URL that requires TwiML needs its own call-control service. Meta receives `?provider=meta_calling`, including the signed POSTs and independent GET challenge. LiveKit receives `?provider=livekit`. The configured SIP trunk must match. An inbound SIP participant includes its dispatch rule; an operator-owned outgoing leg supplies the trusted `wumi.direction=outbound` attribute.

Facility channel settings must mark the voice sender, consent template and calling entitlement ready and set `enabled=true`. The empty policy object means no configured blackout. Example below uses ISO weekdays 1–7, local time, and an end-exclusive overnight range.

```json
{"timezone":"Asia/Karachi","windows":[{"days":[1,2,3,4,5],"start":"20:00","end":"08:00"}]}
```

### Bridge events

Use `?provider=bridge` on the webhook or handoff path. Generate a stable UUID `id` per event and provide `facility`, `provider`, `callId`, `direction`, `event` and, where available, the normalized remote `caller`. Send an issued Unix-seconds value as `x-wumi-voice-timestamp`. Sign the exact body bytes with HMAC-SHA256 over `<timestamp>.<webhook-or-handoff>.<body>` and send `sha256=<lowercase hex>` in `x-wumi-voice-signature`. Bridge freshness is five minutes. Retries use the same body and event ID with a fresh signature.

Media events can include `audioQuality`, `asrConfidence` and a bounded `transcript`. The worker retains only safe booking categories. The initial parser handles English booking phrases. Send `identity_ambiguous`, `operator_requested`, `missed` or `transfer_confirmed` to the handoff route. Use transfer confirmation only after the external bridge has connected the actual media leg to the claimed staffed handoff.

### Remaining live work

This package implements the event and staffed handoff layer. Provider-side call origination, audio transport, ASR/TTS, verified PIN or callback identity proofs, and live warm transfers still require a provisioned media bridge, provider entitlement and staging calls. Local transfer tests verify the receipt and queue lifecycle using synthetic events. Treat the patch as ready for staging integration. Stop rollout if provider callback payloads, routing policies or the expiry and retention policy differ from the staging contract.
