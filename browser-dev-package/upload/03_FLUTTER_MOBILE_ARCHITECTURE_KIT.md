# WUMI HEALTH — FLUTTER MOBILE ARCHITECTURE & PARITY KIT

> Upload to **Google AI Pro (Gemini 2.5 Pro)** and **Claude** when building Flutter mobile features, Riverpod providers, theme-token widgets, or unit/widget tests inside `wumi-health/lib/` and `wumi-health/test/`.

---

## 1. `pubspec.yaml` (Key Dependencies)

```yaml
name: wumi_health
description: "Wumi Health — a comprehensive, multi-sided digital health platform for Pakistan."
publish_to: 'none'
version: 1.0.0+1

environment:
  sdk: ^3.11.0

dependencies:
  flutter:
    sdk: flutter
  flutter_localizations:
    sdk: flutter

  # State management
  flutter_riverpod: ^3.3.1
  riverpod_annotation: ^4.0.2

  # Routing
  go_router: ^17.3.0

  # Models / serialization
  freezed_annotation: ^3.1.0
  json_annotation: ^4.9.0

  # Backend / auth
  supabase_flutter: ^2.14.1

  # Typed network-failure detection (WR-03/IN-02, 02-REVIEW.md): the shared
  # offline heuristic (lib/core/net/offline_detection.dart) type-checks
  # http.ClientException — the exception supabase's underlying client throws
  # for every connectivity-level failure on all platforms — instead of relying
  # solely on brittle toString() matching. Promoted transitive → direct (was
  # already pulled in by supabase_flutter); importing a transitive dep
  # directly is fragile, so it is pinned here explicitly (same rationale as
  # url_launcher/shared_preferences below).
  http: ^1.6.0

  # TOTP QR rendering — MFA enrollment (AUTH-10 / UI-SPEC 3.1). QrImageView draws
  # the otpauth:// provisioning URI built by MfaRepository.buildOtpAuthUri (NOT
  # the mfa.enroll() Data-URI image — qr_flutter takes a STRING, not bytes). The
  # one sanctioned QR-generation package (ENGINEERING.md tech-stack: "qr_flutter for
  # display"). Read side (mobile_scanner) is a later phase.
  qr_flutter: ^4.1.0

  # External-app deep links — the MFA "Open in authenticator app" affordance
  # (UI-SPEC 3.1, founder-approved 2026-06-22) fires the otpauth:// URI via
  # launchUrl(..., LaunchMode.externalApplication) for the same-device case.
  # Promoted transitive → direct (was pulled in transitively); importing a
  # transitive dep directly is fragile, so it is pinned here explicitly.
  url_launcher: ^6.3.1

  # Secure local storage (purge on logout — ENGINEERING.md §11)
  flutter_secure_storage: ^10.3.1

  # Non-secret UX preferences (theme variant, session mode, biometric toggle,
  # vault toggle, idle timeout). MUST NOT hold secrets/PHI — those live in
  # flutter_secure_storage. Backs WumiPrefs (D-57 / DF-15; Review M-1: do not
  # over-secure non-secret prefs — Keystore is unavailable pre-unlock on
  # biometric-required devices). Promoted from transitive → direct (was 2.5.5).
  shared_preferences: ^2.5.5

  # Offline outbox / local DB (web/WASM supported — FND-07)
  # drift 2.31.0 + drift_dev 2.31.0 pin: both need analyzer >=8.1.0 <11.0.0,
  # compatible with riverpod_generator 4.0.3 (analyzer ^9.0.0).
  # drift 2.33.0 + drift_dev 2.33.0 conflict with riverpod_generator 4.0.3
  # (drift_dev >=2.32 needs analyzer >=10.0.0 vs riverpod_generator ^9.0.0).
  drift: ^2.31.0
  drift_flutter: ^0.2.8

  # Connectivity detection (online/offline state — FND-07)
  connectivity_plus: ^7.1.1

  # Internationalization (gen_l10n + directional widgets — FND-08)
  intl: ^0.20.2

  # Fonts (Material 3 — Cyprus+Sand palette)
  google_fonts: ^8.1.0

  # Iconography — Material Symbols (the one locked icon set; DESIGN-SYSTEM §6 /
  # UI-SPEC "Material Symbols"). Exposes the variable-font Symbols.* glyphs
  # (qr_code_2, home, monitor_heart, folder_shared, person, group, science,
  # medication, shield, admin_panel_settings, …) the role shells + health-card
  # placeholder render. One set only — no icon-salad.
  material_symbols_icons: ^4.2951.0

  # App-layer column encryption (AES-GCM-256 — FND-04 / PDPB)
  cryptography: ^2.9.0
  cryptography_flutter: ^2.3.4

  # Synchronous SHA-256 for the forgot-password email-hash throttle key
  # (api_record_reset_attempt expects SHA-256(lower(trim(email))) hex, matching the
  # server's encode(digest(...,'sha256'),'hex') — D-45). Promoted transitive → direct.
  crypto: ^3.0.6

  # Biometric unlock + step-up re-auth (AUTH-11 / D-52 / UI-SPEC 3.4 / 4.1). The
  # official Flutter-team plugin: Android BiometricManager (fingerprint/face) +
  # iOS LocalAuthentication (Touch/Face ID), with the OS PIN/passcode as a
  # fallback for the main app unlock. No external credential — OS-enforced
  # (01-RESEARCH.md). Android needs USE_BIOMETRIC + a FlutterFragmentActivity
  # host (MainActivity.kt); iOS needs NSFaceIDUsageDescription (Info.plist).
  local_auth: ^2.3.0

  # ── Phase-3 patient-longitudinal READ-SIDE stack (03-01, 03-RESEARCH.md §Standard
  #    Stack). These six are the render/view side of the longitudinal record. (The
  #    WRITE-side capture packages — mobile_scanner / file_picker / image_picker /
  #    flutter_image_compress — were added in Phase 4 (provider capture); see the
  #    capture-stack block below.)
  #
  # Health-trend charts (PAT-03) — BP/glucose/weight/HR/BMI line+scatter with
  # out-of-range markers. MIT, free, zero licensing friction (RESEARCH.md: default
  # over the license-gated syncfusion_flutter_charts). Bands resolve from the
  # non-PHI reference_ranges lookup (…0050).
  fl_chart: ^1.2.0

  # Produce/print documents (PAT-04) — e-report / health-card export. `pdf` builds
  # the document; `printing` drives the OS print/share sheet + PDF preview. Resolved
  # to pdf 3.12.0 / printing 5.14.3 by the current constraint graph (the RESEARCH.md
  # 3.13.0/5.15.0 pins are caret-compatible and will float up when the transitive
  # constraints allow — the caret range permits it, no manual bump needed).
... [truncated at 120 lines; full file has 267 lines]

```

---

## 2. ALL 26 FLUTTER FEATURE MODULES (`lib/features/`)

```text
access_history
admin
analytics
appointments
auth
care_plans
certificates
clinician
consent
debug
doctor
family
health_card
home
immunizations
lab
medical_info
messaging
nurse
offline
patient
pharmacist
profile
reference_data
referrals
reports
settings
shell
super_admin
timeline
trends
vault
```

---

## 3. THEME, BRAND & MOTION PRIMITIVES

### `lib/core/theme/app_theme_extension.dart` (excerpt)
```dart
import 'dart:ui';

import 'package:flutter/material.dart';

import 'app_color_tokens.dart';

/// Typed [ThemeExtension] for Wumi's semantic + clinical colors.
///
/// Registers on every [ThemeData] so widgets read `context.wumiColors.*`
/// without inline hex. Carries three groups:
/// - **Brand-semantic** (`primary`, `accent`, `accentSoft`, `border`,
///   `textSecondary`) — the per-variant accents screens need beyond the
///   Material `ColorScheme`.
/// - **Clinical-status** (`labNormal/labAbnormal/labCritical/pending/other`
///   foregrounds + their soft-tint chip backgrounds `*Bg`, and
///   `consentGranted/Revoked`) — D3-33 FINALIZED (DESIGN-SYSTEM §2.6). These are
///   THEME-NEUTRAL (identical across all three variants — a critical value is
///   never "gold") and vary ONLY by light vs dark surface. `labAbnormal` is now
///   a real amber (replacing the Phase-0 `textSecondary` placeholder). Clinical
///   status is NEVER color-only — always pair the hue with an icon + text label.
/// - **Chart-marker** (`chartMarkerNormal/Abnormal/Critical`) — the trend-graph
///   out-of-range marker hues (shape carries meaning; hue is AA-verified, ≥3:1).
///
/// Build per active [ThemeVariant] via [WumiColors.fromVariant]; this is the
/// ONLY place these tokens are assembled (never in a screen widget).
///
/// Decisions: D-07, D-08, D-09, D-57, D3-33.
@immutable
class WumiColors extends ThemeExtension<WumiColors> {
  const WumiColors({
    required this.primary,
    required this.accent,
    required this.accentSoft,
    required this.border,
    required this.textSecondary,
    required this.labNormal,
    required this.labNormalBg,
    required this.labAbnormal,
    required this.labAbnormalBg,
    required this.labCritical,
    required this.labCriticalBg,
    required this.pending,
    required this.pendingBg,
    required this.other,
    required this.otherBg,
    required this.consentGranted,
    required this.consentRevoked,
    required this.chartMarkerNormal,
    required this.chartMarkerAbnormal,
    required this.chartMarkerCritical,
  });

  // ── Brand-semantic (per variant) ─────────────────────────────────────
  final Color primary;
  final Color accent;
  final Color accentSoft;
  final Color border;
  final Color textSecondary;

  // ── Clinical-status — chip foreground (label/icon) + soft-tint bg ─────
  // D3-33 FINALIZED (DESIGN-SYSTEM §2.6): theme-neutral, mode-varying,
  // WCAG-AA. `*Bg` is the light-mode tint; in dark the chip sits on the
  // theme `surface` (see §2.6) so only the brighter `*` foreground varies.
  final Color labNormal;
  final Color labNormalBg;
  final Color labAbnormal; // 🆕 real amber (was the textSecondary placeholder)
  final Color labAbnormalBg;
  final Color labCritical;
  final Color labCriticalBg;
  final Color pending; // 🆕
  final Color pendingBg;
  final Color other; // 🆕 unclassified / no status
  final Color otherBg;
  final Color consentGranted;
  final Color consentRevoked;

  // ── Chart-marker hues (trend graphs — shape + AA hue, never color-only) ──
  final Color chartMarkerNormal;
  final Color chartMarkerAbnormal;
  final Color chartMarkerCritical;

  /// Builds the semantic set for [variant] at [brightness].
  ///
  /// Clinical-status + chart-marker slots are THEME-NEUTRAL (identical across
  /// all three variants) and resolve to the mode-correct AA-verified value
  /// (D3-33, UI-SPEC § "Clinical-Status Colors"). `labAbnormal` is a real amber
  /// (`#92600A` light / `#FBBF24` dark), no longer the `textSecondary`
  /// placeholder. `consentGranted/Revoked` mirror `labNormal/labCritical`.
  factory WumiColors.fromVariant(ThemeVariant variant, Brightness brightness) {
    final bool isDark = brightness == Brightness.dark;

    late final Color primary;
    late final Color accent;
    late final Color accentSoft;
    late final Color border;
    late final Color textSecondary;

    switch (variant) {
      case ThemeVariant.skyClinical:
        primary = isDark
            ? AppColorTokens.skyDarkPrimary
            : AppColorTokens.skyPrimary;
        accent =
            isDark ? AppColorTokens.skyDarkAccent : AppColorTokens.skyAccent;
        accentSoft = isDark
            ? AppColorTokens.skyDarkAccentSoft
            : AppColorTokens.skyAccentSoft;
        border =
            isDark ? AppColorTokens.skyDarkBorder : AppColorTokens.skyBorder;
        textSecondary = isDark
            ? AppColorTokens.skyDarkTextSecondary
            : AppColorTokens.skyTextSecondary;
      case ThemeVariant.tealNavyGold:
        primary = isDark
            ? AppColorTokens.tngDarkPrimary
            : AppColorTokens.tngPrimary;
        accent =
            isDark ? AppColorTokens.tngDarkAccent : AppColorTokens.tngAccent;
        accentSoft = isDark
            ? AppColorTokens.tngDarkAccentSoft
            : AppColorTokens.tngAccentSoft;
        border =
            isDark ? AppColorTokens.tngDarkBorder : AppColorTokens.tngBorder;
        textSecondary = isDark
            ? AppColorTokens.tngDarkTextSecondary
            : AppColorTokens.tngTextSecondary;
      case ThemeVariant.cyanPeach:
        primary =
            isDark ? AppColorTokens.cpDarkPrimary : AppColorTokens.cpPrimary;
        accent = isDark ? AppColorTokens.cpDarkAccent : AppColorTokens.cpAccent;
        accentSoft = isDark
            ? AppColorTokens.cpDarkAccentSoft
            : AppColorTokens.cpAccentSoft;
        border =
            isDark ? AppColorTokens.cpDarkBorder : AppColorTokens.cpBorder;
        textSecondary = isDark
            ? AppColorTokens.cpDarkTextSecondary
            : AppColorTokens.cpTextSecondary;
    }

... [truncated at 140 lines; full file has 389 lines]

```

### `lib/core/widgets/wumi_logo.dart`
```dart
import 'package:flutter/material.dart';

/// Which canonical Wumi brand lockup to render (DESIGN-SYSTEM §1.2).
///
/// The mark is a FIXED asset — never recolored, redrawn, re-typeset, or
/// substituted. Both files live in `assets/brand/` (declared in pubspec.yaml).
enum WumiLogoVariant {
  /// The primary lockup (cursive "Wumi" + arc & dot over "HEALTH"). The app's
  /// default logo everywhere: splash, login/onboarding, app-bar brand, empty
  /// states. File: `assets/brand/wumi-health-primary.png`.
  primary,

  /// The compact square Wumi brand mark (icon only) for health cards, compact
  /// nav/shell headers, and tight surfaces. File: `assets/brand/wumi-mark.png`.
  mark,

  /// The primary lockup PLUS "Private Limited" — LEGAL/CORPORATE surfaces only
  /// (letterhead, invoices, consent/PDF exports). NOT the in-app brand.
  /// File: `assets/brand/wumi-health-corporate.png`.
  corporate,
}

/// Renders the official Wumi Health brand mark from the canonical
/// `assets/brand/` files — the ONLY sanctioned way to show the logo in-app
/// (ENGINEERING.md §6 / UI-CONVENTIONS §3.1 / DESIGN-SYSTEM §1.2).
///
/// HARD RULE: never recolor, stretch, skew, add shadows/effects, or substitute
/// an AI-generated / text-only wordmark. This widget always loads the real PNG;
/// it only sizes it (preserving aspect ratio via `BoxFit.contain`) and attaches
/// an accessible label.
///
/// Phase 1 scope: the auth screens use the [WumiLogoVariant.primary] mark.
///
/// DF-16 (founder-approved 2026-06-22 — PATH B, §6-safe fallback): a dedicated
/// dark/reversed lockup `assets/brand/wumi-health-dark.png` does NOT yet exist
/// (only `wumi-health-primary.png` + `wumi-health-corporate.png` ship in
/// `assets/brand/`, confirmed against the original brand source). So in dark
/// mode this widget keeps rendering the PRIMARY mark unchanged — NO colour-filter,
/// NO image-filter, NO colour-matrix inversion, NO redraw of the brand mark
/// (ENGINEERING.md §6 absolute prohibition). On a teal/gradient dark surface the primary PNG is acceptable as
/// a Phase-1 placeholder. This widget is the seam the real dark variant slots into:
// TODO(DF-16): when the founder provides assets/brand/wumi-health-dark.png, add a
// WumiLogoVariant.dark (or brightness branch) returning that asset in dark mode —
// never a runtime colour transform of the primary mark.
class WumiLogo extends StatelessWidget {
  const WumiLogo({
    super.key,
    this.height = 72,
    this.variant = WumiLogoVariant.primary,
    this.semanticLabel = 'Wumi Health',
  });

  /// Compact icon-only brand mark for health cards and compact shell/nav headers.
  const WumiLogo.mark({
    super.key,
    this.height = 28,
    this.semanticLabel = 'Wumi Health',
  }) : variant = WumiLogoVariant.mark;

  /// Rendered height in logical pixels. Width is derived from the asset's aspect
  /// ratio (`BoxFit.contain`), so the mark is never distorted.
  final double height;

  /// Which canonical lockup to show (default: the primary in-app mark).
  final WumiLogoVariant variant;

  /// Accessible label announced by screen readers (WCAG — DESIGN-SYSTEM §9).
  final String semanticLabel;

  String get _assetPath => switch (variant) {
        WumiLogoVariant.primary => 'assets/brand/wumi-health-primary.png',
        WumiLogoVariant.mark => 'assets/brand/wumi-mark.png',
        WumiLogoVariant.corporate => 'assets/brand/wumi-health-corporate.png',
      };

  @override
  Widget build(BuildContext context) {
    return Image.asset(
      _assetPath,
      height: height,
      fit: BoxFit.contain,
      semanticLabel: semanticLabel,
      // Downsample to roughly the rendered height (the source PNG is 4500px) so
      // low-end Android doesn't decode a huge bitmap for a small logo
      // (QUAL-02 / DESIGN-SYSTEM §6). devicePixelRatio-aware.
      cacheHeight:
          (height * MediaQuery.devicePixelRatioOf(context)).round(),
    );
  }
}

```

### `lib/core/motion/wumi_motion.dart`
```dart
import 'package:flutter/material.dart';

/// Unified Wumi Health motion tokens & curves.
///
/// Mirrors the platform motion language (`outExpo`, calm clinical cadence) and
/// honors `MediaQuery.disableAnimationsOf(context)` everywhere.
abstract final class WumiMotion {
  /// Exponential ease-out curve (`cubic-bezier(0.22, 1, 0.36, 1)`).
  static const Curve outExpo = Cubic(0.22, 1.0, 0.36, 1.0);

  /// Fast micro-interaction duration (toggles, chips, hover/press).
  static const Duration fast = Duration(milliseconds: 160);

  /// Standard UI entrance/transition duration (cards, banners, panels).
  static const Duration normal = Duration(milliseconds: 260);

  /// Chart & telemetry transition duration (`fl_chart` swaps).
  static const Duration chart = Duration(milliseconds: 500);
}

/// Subtle opacity + 8px vertical slide entrance using [WumiMotion.outExpo].
///
/// Immediately renders the static [child] when
/// `MediaQuery.disableAnimationsOf(context)` is true so reduced-motion users
/// and low-end handsets never pay an animation frame or motion penalty.
class WumiAnimatedEntrance extends StatefulWidget {
  const WumiAnimatedEntrance({
    super.key,
    required this.child,
    this.duration = WumiMotion.normal,
    this.delay = Duration.zero,
    this.offsetY = 8.0,
  });

  final Widget child;
  final Duration duration;
  final Duration delay;
  final double offsetY;

  @override
  State<WumiAnimatedEntrance> createState() => _WumiAnimatedEntranceState();
}

class _WumiAnimatedEntranceState extends State<WumiAnimatedEntrance>
    with SingleTickerProviderStateMixin {
  late final AnimationController _controller;
  late final Animation<double> _opacity;
  late final Animation<double> _translateY;
  bool _started = false;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(
      vsync: this,
      duration: widget.duration,
    );
    final curved = CurvedAnimation(
      parent: _controller,
      curve: WumiMotion.outExpo,
    );
    _opacity = Tween<double>(begin: 0.0, end: 1.0).animate(curved);
    _translateY = Tween<double>(begin: widget.offsetY, end: 0.0).animate(curved);
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    if (_started) return;
    _started = true;
    final disableAnimations =
        MediaQuery.maybeDisableAnimationsOf(context) ?? false;
    if (disableAnimations) {
      _controller.value = 1.0;
      return;
    }
    if (widget.delay == Duration.zero) {
      _controller.forward();
    } else {
      Future<void>.delayed(widget.delay, () {
        if (mounted) _controller.forward();
      });
    }
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final disableAnimations =
        MediaQuery.maybeDisableAnimationsOf(context) ?? false;
    if (disableAnimations) {
      return widget.child;
    }
    return AnimatedBuilder(
      animation: _controller,
      child: widget.child,
      builder: (context, child) {
        return Opacity(
          opacity: _opacity.value,
          child: Transform.translate(
            offset: Offset(0, _translateY.value),
            child: child,
          ),
        );
      },
    );
  }
}

```

---

## 4. GOLDEN REFERENCE FEATURE MODULE (`lib/features/referrals/`)
Match this EXACT Riverpod + `SupabaseClient` + zero-hex + `WumiAnimatedEntrance` + `silentOnError` + `360×640` test pattern!

### `lib/features/referrals/referral_models.dart`
```dart
/// Strongly typed, null-safe models for cross-facility clinical referrals
/// backed by migration `20261202000216_clinical_referrals.sql`.
library;

/// Clinical urgency level for a referral (`routine` | `urgent` | `stat`).
enum ReferralPriority {
  routine('routine', 'ROUTINE', 'Routine'),
  urgent('urgent', 'URGENT', 'Urgent'),
  stat('stat', 'STAT', 'STAT');

  const ReferralPriority(this.wireValue, this.chipLabel, this.displayLabel);

  /// Wire value expected by `0216` RPCs.
  final String wireValue;

  /// Short high-contrast badge text (`STAT`, `URGENT`, `ROUTINE`).
  final String chipLabel;

  /// Human-readable label for form controls.
  final String displayLabel;

  static ReferralPriority fromWire(Object? raw) {
    final normalized = raw?.toString().trim().toLowerCase();
    return switch (normalized) {
      'stat' => ReferralPriority.stat,
      'urgent' => ReferralPriority.urgent,
      _ => ReferralPriority.routine,
    };
  }
}

/// Lifecycle state of a referral (`pending` | `accepted` | `completed` |
/// `declined` | `cancelled`).
enum ReferralStatus {
  pending('pending', 'Pending'),
  accepted('accepted', 'Accepted'),
  completed('completed', 'Completed'),
  declined('declined', 'Declined'),
  cancelled('cancelled', 'Cancelled');

  const ReferralStatus(this.wireValue, this.label);

  /// Wire value expected by `0216` RPCs.
  final String wireValue;

  /// Human-readable label for status pills.
  final String label;

  /// Active referrals awaiting response or specialist completion.
  bool get isActive =>
      this == ReferralStatus.pending || this == ReferralStatus.accepted;

  /// Terminal referrals that cannot transition further on the server.
  bool get isTerminal =>
      this == ReferralStatus.completed ||
      this == ReferralStatus.declined ||
      this == ReferralStatus.cancelled;

  static ReferralStatus fromWire(Object? raw) {
    final normalized = raw?.toString().trim().toLowerCase();
    return switch (normalized) {
      'accepted' => ReferralStatus.accepted,
      'completed' => ReferralStatus.completed,
      'declined' => ReferralStatus.declined,
      'cancelled' => ReferralStatus.cancelled,
      _ => ReferralStatus.pending,
    };
  }
}

/// Curated target clinical specialties offered in `CreateReferralSheet`.
const List<String> kReferralSpecialties = <String>[
  'Cardiology',
  'Dermatology',
  'Endocrinology',
  'ENT',
  'Gastroenterology',
  'General Surgery',
  'Gynecology & Obstetrics',
  'Internal Medicine',
  'Nephrology',
  'Neurology',
  'Oncology',
  'Ophthalmology',
  'Orthopedics',
  'Pediatrics',
  'Psychiatry',
  'Pulmonology',
  'Urology',
  'Other',
];

/// Immutable cross-facility clinical referral returned by
/// `api_list_facility_referrals`, `api_list_my_referrals`, and
/// `api_update_referral_status`.
class ClinicalReferral {
  const ClinicalReferral({
    required this.id,
    required this.patientId,
    this.encounterId,
    this.patientAppId,
    this.patientName,
    required this.fromFacilityId,
    this.fromFacilityName,
    this.toFacilityId,
    this.toFacilityName,
    this.referringUserId,
    this.referringClinicianName,
    required this.targetSpecialty,
    required this.priority,
    required this.status,
    required this.reasonText,
    this.clinicalNotes,
    this.responseNote,
    this.respondedBy,
    this.direction,
    this.createdAt,
    this.respondedAt,
    this.updatedAt,
  });

  final String id;
  final String patientId;
  final String? encounterId;
  final String? patientAppId;
  final String? patientName;
  final String fromFacilityId;
  final String? fromFacilityName;
  final String? toFacilityId;
  final String? toFacilityName;
  final String? referringUserId;
  final String? referringClinicianName;
  final String targetSpecialty;
  final ReferralPriority priority;
  final ReferralStatus status;
  final String reasonText;
  final String? clinicalNotes;
  final String? responseNote;
  final String? respondedBy;
  final String? direction;
  final DateTime? createdAt;
  final DateTime? respondedAt;
  final DateTime? updatedAt;

  /// True while the referral is `pending` or `accepted`.
  bool get isActive => status.isActive;

  /// True once the referral is `completed`, `declined`, or `cancelled`.
  bool get isTerminal => status.isTerminal;

  /// True when returned with `direction == 'incoming'`.
  bool get isIncoming => direction == 'incoming';

  /// True when returned with `direction == 'outgoing'`.
  bool get isOutgoing => direction == 'outgoing';

  /// Human-readable destination facility or open-specialty fallback.
  String get destinationLabel {
    final name = toFacilityName?.trim();
    if (name != null && name.isNotEmpty) return name;
    return 'Open specialty referral';
  }

  /// Human-readable originating facility fallback.
  String get originLabel {
    final name = fromFacilityName?.trim();
    if (name != null && name.isNotEmpty) return name;
    return 'Referring clinic';
  }

  /// Matches `api_update_referral_status` authority rules:
  /// receiving facility may accept/complete/decline, or originating facility
  /// may respond when `to_facility_id IS NULL` (open specialty referral).
  bool canRespondFrom(String facilityId) {
    if (isTerminal || facilityId.isEmpty) return false;
    if (toFacilityId != null && toFacilityId == facilityId) return true;
    if (toFacilityId == null && fromFacilityId == facilityId) return true;
    return false;
  }

  /// Matches `api_update_referral_status` authority rules:
  /// only originating facility may cancel a non-terminal referral.
  bool canCancelFrom(String facilityId) {
    if (isTerminal || facilityId.isEmpty) return false;
    return fromFacilityId == facilityId;
  }

  factory ClinicalReferral.fromJson(Map<String, dynamic> json) {
    return ClinicalReferral(
      id: _string(json['id']),
      patientId: _string(json['patient_id']),
      encounterId: _nullableString(json['encounter_id']),
      patientAppId: _nullableString(json['app_id']) ??
          _nullableString(json['patient_app_id']),
      patientName: _nullableString(json['full_name']) ??
          _nullableString(json['patient_name']),
      fromFacilityId: _string(json['from_facility_id']),
      fromFacilityName: _nullableString(json['from_facility_name']),
      toFacilityId: _nullableString(json['to_facility_id']),
      toFacilityName: _nullableString(json['to_facility_name']),
      referringUserId: _nullableString(json['referring_user_id']),
      referringClinicianName: _nullableString(json['referring_clinician_name']),
      targetSpecialty: _string(json['target_specialty']),
      priority: ReferralPriority.fromWire(json['priority']),
      status: ReferralStatus.fromWire(json['status']),
      reasonText: _string(json['reason_text']),
      clinicalNotes: _nullableString(json['clinical_notes']),
      responseNote: _nullableString(json['response_note']),
      respondedBy: _nullableString(json['responded_by']),
      direction: _nullableString(json['direction']),
      createdAt: _dateTime(json['created_at']),
      respondedAt: _dateTime(json['responded_at']),
      updatedAt: _dateTime(json['updated_at']),
    );
  }
}

/// Payload emitted by `CreateReferralSheet` when submitting a new referral.
class CreateReferralPayload {
  const CreateReferralPayload({
    required this.patientId,
    required this.fromFacilityId,
    required this.targetSpecialty,
    required this.reasonText,
    this.priority = ReferralPriority.routine,
    this.toFacilityId,
    this.encounterId,
    this.clinicalNotes,
  });

  final String patientId;
  final String fromFacilityId;
  final String targetSpecialty;
  final String reasonText;
  final ReferralPriority priority;
  final String? toFacilityId;
  final String? encounterId;
  final String? clinicalNotes;
}

String _string(Object? raw, {String fallback = ''}) {
  if (raw is String) return raw;
  return raw?.toString() ?? fallback;
}

String? _nullableString(Object? raw) {
  if (raw == null) return null;
  final s = raw.toString().trim();
  return s.isEmpty ? null : s;
}

DateTime? _dateTime(Object? raw) {
  if (raw is DateTime) return raw;
  if (raw is String && raw.trim().isNotEmpty) {
    return DateTime.tryParse(raw.trim());
  }
  return null;
}

```

### `lib/features/referrals/referral_repository.dart`
```dart
import 'package:supabase_flutter/supabase_flutter.dart';

import 'referral_models.dart';

/// Repository wrapping the 0216 clinical referrals RPCs:
/// - `api_create_clinical_referral`
/// - `api_list_facility_referrals`
/// - `api_list_my_referrals`
/// - `api_update_referral_status`
class ReferralRepository {
  const ReferralRepository(this._supabase);

  final SupabaseClient _supabase;

  /// Creates a new clinical referral via `api_create_clinical_referral`
  /// and returns the created referral UUID.
  Future<String> createReferral({
    required String patientId,
    required String fromFacilityId,
    required String targetSpecialty,
    required String reasonText,
    ReferralPriority priority = ReferralPriority.routine,
    String? toFacilityId,
    String? encounterId,
    String? clinicalNotes,
  }) async {
    final trimmedToFacility = toFacilityId?.trim();
    final trimmedEncounter = encounterId?.trim();
    final trimmedNotes = clinicalNotes?.trim();

    final raw = await _supabase.rpc(
      'api_create_clinical_referral',
      params: <String, dynamic>{
        'p_patient_id': patientId.trim(),
        'p_from_facility_id': fromFacilityId.trim(),
        'p_target_specialty': targetSpecialty.trim(),
        'p_reason_text': reasonText.trim(),
        'p_priority': priority.wireValue,
        'p_to_facility_id':
            (trimmedToFacility != null && trimmedToFacility.isNotEmpty)
                ? trimmedToFacility
                : null,
        'p_encounter_id':
            (trimmedEncounter != null && trimmedEncounter.isNotEmpty)
                ? trimmedEncounter
                : null,
        'p_clinical_notes':
            (trimmedNotes != null && trimmedNotes.isNotEmpty)
                ? trimmedNotes
                : null,
      },
    );
    return raw?.toString() ?? '';
  }

  /// Lists facility referrals via `api_list_facility_referrals`.
  ///
  /// [direction] must be one of `'all'`, `'outgoing'`, or `'incoming'`.
  /// [status] may be `null` or one of the 5 lifecycle wire values.
  Future<List<ClinicalReferral>> listFacilityReferrals({
    required String facilityId,
    String direction = 'all',
    String? status,
  }) async {
    final raw = await _supabase.rpc(
      'api_list_facility_referrals',
      params: <String, dynamic>{
        'p_facility_id': facilityId,
        'p_direction': direction,
        'p_status': status,
      },
    );
    return _parseReferralList(raw);
  }

  /// Lists the signed-in patient's own referrals via `api_list_my_referrals`.
  Future<List<ClinicalReferral>> listMyReferrals() async {
    final raw = await _supabase.rpc('api_list_my_referrals');
    return _parseReferralList(raw);
  }

  /// Transitions a referral's status via `api_update_referral_status` and
  /// returns the updated [ClinicalReferral].
  Future<ClinicalReferral> updateReferralStatus({
    required String referralId,
    required String facilityId,
    required ReferralStatus status,
    String? responseNote,
  }) async {
    final trimmedNote = responseNote?.trim();
    final raw = await _supabase.rpc(
      'api_update_referral_status',
      params: <String, dynamic>{
        'p_referral_id': referralId,
        'p_facility_id': facilityId,
        'p_status': status.wireValue,
        'p_response_note':
            (trimmedNote != null && trimmedNote.isNotEmpty)
                ? trimmedNote
                : null,
      },
    );
    return ClinicalReferral.fromJson(_normalizeJsonMap(raw));
  }

  static List<ClinicalReferral> _parseReferralList(Object? raw) {
    if (raw is! List) return const <ClinicalReferral>[];
    return raw
        .whereType<Map>()
        .map((row) => ClinicalReferral.fromJson(_normalizeJsonMap(row)))
        .where((r) => r.id.isNotEmpty)
        .toList(growable: false);
  }

  static Map<String, dynamic> _normalizeJsonMap(Object? raw) {
    if (raw is Map<String, dynamic>) return raw;
    if (raw is Map) {
      return raw.map((k, v) => MapEntry(k.toString(), v));
    }
    return const <String, dynamic>{};
  }
}

```

### `lib/features/referrals/referral_providers.dart`
```dart
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../core/auth/supabase_provider.dart';
import 'referral_models.dart';
import 'referral_repository.dart';

/// Query key for [facilityReferralsProvider].
typedef FacilityReferralsQuery = ({
  String facilityId,
  String direction,
  String? status,
});

/// Repository provider backed by the shared [supabaseClientProvider].
final referralRepositoryProvider = Provider<ReferralRepository>((ref) {
  final supabase = ref.watch(supabaseClientProvider);
  return ReferralRepository(supabase);
});

/// Signed-in patient's cross-facility specialist referrals
/// (`api_list_my_referrals`).
final myReferralsProvider =
    FutureProvider.autoDispose<List<ClinicalReferral>>((ref) async {
  final repo = ref.watch(referralRepositoryProvider);
  return repo.listMyReferrals();
});

/// Facility-scoped incoming/outgoing clinical referrals
/// (`api_list_facility_referrals`).
final facilityReferralsProvider = FutureProvider.autoDispose
    .family<List<ClinicalReferral>, FacilityReferralsQuery>((ref, query) async {
  final repo = ref.watch(referralRepositoryProvider);
  return repo.listFacilityReferrals(
    facilityId: query.facilityId,
    direction: query.direction,
    status: query.status,
  );
});

```

### `lib/features/referrals/widgets/referrals_panel.dart` (excerpt)
```dart
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_symbols_icons/symbols.dart';

import '../../../core/auth/active_facility_provider.dart';
import '../../../core/l10n/app_date_format.dart';
import '../../../core/motion/wumi_motion.dart';
import '../../../core/theme/app_theme_extension.dart';
import '../../../core/widgets/status_pill.dart'
    show statusTintBg, statusTintBorder;
import '../referral_models.dart';
import '../referral_providers.dart';

/// Displays the signed-in patient's active and completed specialist referrals
/// powered by `api_list_my_referrals` (migration `0216`).
///
/// Features:
/// - Priority chips (`STAT`, `URGENT`, `ROUTINE`) + lifecycle status pills
///   rendered with icon + label + WCAG-AA theme tokens (zero raw hex literals).
/// - Specialty, referring/target facility attribution, reason, and response note.
/// - Reduced-motion-safe [WumiAnimatedEntrance].
/// - `silentOnError` mode for calm embedding in `PatientHomeScreen` without
///   disrupting isolated widget tests.
class PatientReferralsCard extends ConsumerStatefulWidget {
  const PatientReferralsCard({
    super.key,
    this.silentOnError = false,
    this.maxVisible = 5,
    this.margin = EdgeInsetsDirectional.zero,
  });

  /// When true (e.g. embedded in `PatientHomeScreen`), collapses quietly on
  /// loading, error, or empty referral lists.
  final bool silentOnError;

  /// Maximum referrals displayed before offering an inline expand toggle.
  final int maxVisible;

  /// Outer margin applied only when the card renders visible content.
  final EdgeInsetsGeometry margin;

  @override
  ConsumerState<PatientReferralsCard> createState() =>
      _PatientReferralsCardState();
}

class _PatientReferralsCardState extends ConsumerState<PatientReferralsCard> {
  bool _expanded = false;

  @override
  Widget build(BuildContext context) {
    final asyncReferrals = ref.watch(myReferralsProvider);

    return asyncReferrals.when(
      loading: () => widget.silentOnError
          ? const SizedBox.shrink()
          : Padding(
              padding: widget.margin,
              child: const _ReferralsSkeletonCard(title: 'Specialist referrals'),
            ),
      error: (_, __) => widget.silentOnError
          ? const SizedBox.shrink()
          : Padding(
              padding: widget.margin,
              child: _ReferralsErrorCard(
                title: 'Specialist referrals',
                message: 'Specialist referrals unavailable right now.',
                onRetry: () => ref.invalidate(myReferralsProvider),
              ),
            ),
      data: (referrals) {
        if (referrals.isEmpty && widget.silentOnError) {
          return const SizedBox.shrink();
        }
        return Padding(
          padding: widget.margin,
          child: WumiAnimatedEntrance(
            child: _PatientReferralsBody(
              referrals: referrals,
              maxVisible: widget.maxVisible,
              expanded: _expanded,
              onToggleExpand: () => setState(() => _expanded = !_expanded),
            ),
          ),
        );
      },
    );
  }
}

class _PatientReferralsBody extends StatelessWidget {
  const _PatientReferralsBody({
    required this.referrals,
    required this.maxVisible,
    required this.expanded,
    required this.onToggleExpand,
  });

  final List<ClinicalReferral> referrals;
  final int maxVisible;
  final bool expanded;
  final VoidCallback onToggleExpand;

  @override
  Widget build(BuildContext context) {
    final scheme = Theme.of(context).colorScheme;
    final wumi = Theme.of(context).extension<WumiColors>();
    final dimens =
        Theme.of(context).extension<WumiDimens>() ?? WumiDimens.defaults;
    final primary = wumi?.primary ?? scheme.primary;
    final border = wumi?.border ?? scheme.outlineVariant;
    final textSecondary = wumi?.textSecondary ?? scheme.onSurfaceVariant;

    final active =
        referrals.where((r) => r.isActive).toList(growable: false);
    final closed =
        referrals.where((r) => r.isTerminal).toList(growable: false);
    final ordered = <ClinicalReferral>[...active, ...closed];
    final visible = expanded || ordered.length <= maxVisible
        ? ordered
        : ordered.take(maxVisible).toList(growable: false);

    return Card(
      margin: EdgeInsetsDirectional.zero,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(dimens.radiusLg),
        side: BorderSide(color: border),
      ),
      child: Padding(
        padding: EdgeInsetsDirectional.all(dimens.md),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          mainAxisSize: MainAxisSize.min,
          children: [
            Wrap(
              alignment: WrapAlignment.spaceBetween,
              crossAxisAlignment: WrapCrossAlignment.center,
              spacing: dimens.sm,
              runSpacing: dimens.xs,
              children: [
                Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Icon(Symbols.clinical_notes, size: 20, color: primary),
                    SizedBox(width: dimens.xs),
                    Flexible(
                      child: Text(
                        'Specialist referrals',
                        style: Theme.of(context).textTheme.titleMedium,
                      ),
                    ),
                  ],
                ),
                if (referrals.isNotEmpty)
                  Text(
                    '${active.length} active · ${closed.length} completed',
                    style: Theme.of(context).textTheme.labelSmall?.copyWith(
                          color: textSecondary,
                          fontFeatures: const [FontFeature.tabularFigures()],
                        ),
                  ),
              ],
            ),
            SizedBox(height: dimens.sm),
            if (referrals.isEmpty)
              Text(
                'No specialist referrals yet.',
                style: Theme.of(context)
                    .textTheme
                    .bodySmall
                    ?.copyWith(color: textSecondary),
              )
            else ...[
              for (var i = 0; i < visible.length; i++) ...[
                if (i > 0) Divider(height: dimens.md, color: border),
                _PatientReferralItem(referral: visible[i]),
              ],
              if (ordered.length > maxVisible) ...[
                SizedBox(height: dimens.xs),
                Align(
... [truncated at 180 lines; full file has 1503 lines]

```

### `test/features/referrals/referrals_test.dart` (excerpt)
```dart
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:mocktail/mocktail.dart';
import 'package:wumi_health/core/theme/app_theme.dart';
import 'package:wumi_health/features/referrals/referral_models.dart';
import 'package:wumi_health/features/referrals/referral_providers.dart';
import 'package:wumi_health/features/referrals/referral_repository.dart';
import 'package:wumi_health/features/referrals/widgets/referrals_panel.dart';

class _MockReferralRepository extends Mock implements ReferralRepository {}

Map<String, dynamic> _facilityReferralJson({
  String id = 'ref-1',
  String patientId = 'pat-1',
  String? appId = 'WMI-0042',
  String? fullName = 'Ayesha Siddiqui',
  String fromFacilityId = 'fac-from',
  String? fromFacilityName = 'Shifa Primary Care Clinic',
  String? toFacilityId = 'fac-to',
  String? toFacilityName = 'National Heart Institute',
  String? referringClinicianName = 'Dr. Sana Tariq',
  String targetSpecialty = 'Cardiology',
  String priority = 'stat',
  String status = 'pending',
  String reasonText = 'Exertional chest pain with ST depression on ECG',
  String? clinicalNotes = 'Aspirin 300mg given in clinic; troponin pending',
  String? responseNote,
  String direction = 'incoming',
  String createdAt = '2026-12-01T08:30:00Z',
  String? respondedAt,
}) =>
    <String, dynamic>{
      'id': id,
      'patient_id': patientId,
      'encounter_id': 'enc-1',
      'app_id': appId,
      'full_name': fullName,
      'from_facility_id': fromFacilityId,
      'from_facility_name': fromFacilityName,
      'to_facility_id': toFacilityId,
      'to_facility_name': toFacilityName,
      'referring_user_id': 'usr-doc-1',
      'referring_clinician_name': referringClinicianName,
      'target_specialty': targetSpecialty,
      'priority': priority,
      'status': status,
      'reason_text': reasonText,
      'clinical_notes': clinicalNotes,
      'response_note': responseNote,
      'responded_by': null,
      'direction': direction,
      'created_at': createdAt,
      'responded_at': respondedAt,
      'updated_at': createdAt,
    };

Map<String, dynamic> _myReferralJson({
  String id = 'ref-my-1',
  String targetSpecialty = 'Endocrinology',
  String priority = 'urgent',
  String status = 'accepted',
  String? toFacilityId,
  String? toFacilityName,
  String reasonText = 'Uncontrolled HbA1c 9.8% despite dual oral therapy',
  String? responseNote = 'Appointment scheduled with Dr. Kamran next Tuesday',
  String? respondedAt = '2026-12-01T11:15:00Z',
}) =>
    <String, dynamic>{
      'id': id,
      'patient_id': 'pat-1',
      'encounter_id': null,
      'from_facility_id': 'fac-from',
      'from_facility_name': 'City Medical Center',
      'to_facility_id': toFacilityId,
      'to_facility_name': toFacilityName,
      'referring_clinician_name': 'Dr. Omar Farooq',
      'target_specialty': targetSpecialty,
      'priority': priority,
      'status': status,
      'reason_text': reasonText,
      'clinical_notes': null,
      'response_note': responseNote,
      'created_at': '2026-12-01T09:00:00Z',
      'responded_at': respondedAt,
      'updated_at': '2026-12-01T11:15:00Z',
    };

void _setMobileViewport(WidgetTester tester) {
  tester.view.physicalSize = const Size(360, 640);
  tester.view.devicePixelRatio = 1.0;
  addTearDown(tester.view.resetPhysicalSize);
  addTearDown(tester.view.resetDevicePixelRatio);
}

void main() {
  setUpAll(() {
    registerFallbackValue(ReferralStatus.accepted);
    registerFallbackValue(ReferralPriority.routine);
  });

  group('ClinicalReferral JSON parsing & domain helpers', () {
    test('parses api_list_facility_referrals JSON accurately', () {
      final referral = ClinicalReferral.fromJson(_facilityReferralJson());

      expect(referral.id, 'ref-1');
      expect(referral.patientId, 'pat-1');
      expect(referral.encounterId, 'enc-1');
      expect(referral.patientAppId, 'WMI-0042');
      expect(referral.patientName, 'Ayesha Siddiqui');
      expect(referral.fromFacilityId, 'fac-from');
      expect(referral.fromFacilityName, 'Shifa Primary Care Clinic');
      expect(referral.toFacilityId, 'fac-to');
      expect(referral.toFacilityName, 'National Heart Institute');
      expect(referral.referringClinicianName, 'Dr. Sana Tariq');
      expect(referral.targetSpecialty, 'Cardiology');
      expect(referral.priority, ReferralPriority.stat);
      expect(referral.priority.chipLabel, 'STAT');
      expect(referral.status, ReferralStatus.pending);
      expect(referral.status.label, 'Pending');
      expect(referral.reasonText,
          'Exertional chest pain with ST depression on ECG');
      expect(referral.clinicalNotes,
          'Aspirin 300mg given in clinic; troponin pending');
      expect(referral.responseNote, isNull);
      expect(referral.direction, 'incoming');
      expect(referral.isIncoming, isTrue);
      expect(referral.isOutgoing, isFalse);
      expect(referral.isActive, isTrue);
      expect(referral.isTerminal, isFalse);
      expect(referral.createdAt, DateTime.utc(2026, 12, 1, 8, 30));
      expect(referral.respondedAt, isNull);
    });

    test('parses api_list_my_referrals JSON shape with omitted/null fields', () {
      final referral = ClinicalReferral.fromJson(_myReferralJson());

      expect(referral.id, 'ref-my-1');
      expect(referral.patientAppId, isNull);
      expect(referral.patientName, isNull);
... [truncated at 140 lines; full file has 518 lines]

```
