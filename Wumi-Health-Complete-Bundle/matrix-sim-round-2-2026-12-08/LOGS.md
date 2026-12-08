# LOGS: Matrix round 2 (8 Dec 2026)

Live Chrome against the local production build, each role in its own context, BEFORE and AFTER shots read by eye.

- Invites: solo dentist (Omar) and lab admin (Faisal) get the invite form; lab sees only lab roles; dental practice no longer offers Hospital administrator (1400–1403).
- Dental: Omar sees Dental chairs and Dental schedule; the hospital does not (1404, 1405). Super admin turns dental on for Dr. Ayesha Khan Evening Clinic with a reason and confirm step; Dr. Ayesha sees it there, then it is turned off again and disappears within the 20-second cache (1422–1434). Dental treatment button gone at the hospital, kept at the dental practice (1446, 1447).
- Price list: first load failed with request_failed (STABLE RPC, D154), fixed; add, duplicate code refused, negative price refused, edit, retire, bring back; invoice charge picker lists the new prices (1406–1421).
- Emergency: Dr. Ayesha opens Rashid Mehmood's visit at the hospital as an emergency department visit; the ED board matches the unverified "ED-Unknown-Male-01" case to it; admitted to ICU-1 from the EMER visit; ED disposition Admitted (1435–1445).
- Practitioner: Dr. Hina Baig joins, sends credentials; super admin checks the approve form (evidence required, validity must be after today) and asks for more info; Hina's form comes back filled, she replaces only the PMDC certificate and resends; reviewer sees the old file marked replaced (1448–1464).
- Org registration form clears after submit (1468, 1469); catalog import file input (1470); sidebar fade at 1280×800, staff and patient (1471, 1472); directory pages 200 with no unstable-value or metadataBase warnings.
