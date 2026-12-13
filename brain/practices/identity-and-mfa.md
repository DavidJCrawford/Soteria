---
type: Practice
title: Identity and multi-factor authentication
description: What good identity security looks like in 2026 - phishing-resistant MFA, passkeys, conditional access, privileged access and hardened help-desk resets - how testers check MFA bypass resistance, and what ASD and NCSC NZ expect.
resource: https://www.ncsc.govt.nz/protect-your-organisation/summary/
tags: [identity, mfa, passkeys, fido2, privileged-access, conditional-access, help-desk]
sources:
  - id: e8-changes-2023
    resource: https://www.cyber.gov.au/resources-business-and-government/essential-cybersecurity/essential-eight/essential-eight-maturity-model-changes
    title: Essential Eight Maturity Model changes (November 2023)
    author: org:asd
    last_modified: "2023-11-27T00:00:00Z"
  - id: itbrief-e8-mfa
    resource: https://itbrief.com.au/story/asd-updates-essential-eight-strengthens-phishing-resistant-mfa-requirements
    title: ASD updates Essential Eight, strengthens phishing-resistant MFA requirements
    author: org:it-brief
  - id: itwire-e8-essentials
    resource: https://itwire.com/business-it-news/security/essential-eight-maturity-model-what-applies-now-and-what-asd-is-changing
    title: Essential Eight maturity model - what applies now and what ASD is changing
    author: org:itwire
    last_modified: "2026-09-30T00:00:00Z"
  - id: ncsc-nz-critical-controls
    resource: https://www.ncsc.govt.nz/protect-your-organisation/summary/
    title: NCSC NZ Critical Controls
    author: org:ncsc-nz
  - id: nzism-mfa
    resource: https://nzism.gcsb.govt.nz/ism-document/xml/Section/15681
    title: NZISM 16.7 Multi-Factor Authentication
    author: org:gcsb
  - id: nist-80063b-sync
    resource: https://pages.nist.gov/800-63-4/sp800-63b/syncable
    title: NIST SP 800-63B-4 - Syncable authenticators
    author: org:nist
  - id: cisa-scattered-spider
    resource: https://www.ic3.gov/CSA/2025/250729.pdf
    title: AA23-320A Scattered Spider (revised 29 July 2025)
    author: org:cisa
    last_modified: "2025-07-29T00:00:00Z"
  - id: cisa-phish-resistant
    resource: https://www.cisa.gov/sites/default/files/publications/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf
    title: Implementing phishing-resistant MFA (fact sheet)
    author: org:cisa
  - id: fido-passkeys
    resource: https://fidoalliance.org/passkeys/
    title: Passkeys
    author: org:fido-alliance
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-10-10T00:00:00Z"
lesson:
  level: foundation
  time: 45 min
  objectives:
    - Rank MFA methods by phishing resistance and explain why FIDO2 passkeys resist AiTM relay.
    - Choose between synced and device-bound passkeys for a given role.
    - Design break-glass accounts and a privileged access setup with separate admin accounts and JIT elevation.
    - Harden account recovery and help-desk resets against social engineering.
  practice:
    - "Inventory every login method on your own key accounts (email, cloud, bank-adjacent SaaS, GitHub), switch to passkeys or hardware keys where offered, and remove SMS fallback."
    - "In your own Microsoft 365 or Entra tenant, block legacy authentication and create two cloud-only break-glass accounts protected by FIDO2."
    - Write down how each of your key accounts can be recovered, and fix any that rely on knowledge questions or SMS alone.
  check:
    - Why can TOTP codes and push approvals be phished but FIDO2 passkeys can't?
    - Why does NIST SP 800-63B-4 accept synced passkeys at AAL2 but not AAL3?
    - How did Scattered Spider get around strong MFA, and what help-desk control stops it?
  next: ["/frameworks/zero-trust.md", "/practices/cloud-security.md", "/career/personal-cyber-hygiene.md"]
---

# Summary

Most intrusions start with someone logging in, not breaking in. Stolen passwords, session tokens and social-engineered resets are the usual front door. Good identity security in 2026 means:

- **Phishing-resistant MFA** (FIDO2/WebAuthn passkeys or smart cards) for everyone, not just admins.
- **Conditional access** that checks device health, location and risk before granting a session.
- **Privileged access** that is separate, time-limited and from hardened devices.
- **Recovery and help-desk processes** that are as strong as the login itself.

NCSC NZ calls MFA "the most critical control for preventing unauthorised access".[^ncsc-nz-critical-controls]

# Key points

| Method | Phishing-resistant? | Notes |
| --- | --- | --- |
| SMS / voice code | No | Vulnerable to SIM swap and real-time relay |
| TOTP app code | No | Relayed by adversary-in-the-middle (AiTM) kits like Evilginx |
| Push approve/deny | No | MFA fatigue ("push bombing") |
| Push with number matching | Partly | Stops blind approvals; still relayable |
| Passkey (synced, FIDO2) | Yes | Bound to the site's origin; can't be typed into a fake site |
| Passkey / security key (device-bound) | Yes | Strongest; key can't leave the hardware |
| PIV / smart card (PKI) | Yes | Common in government; heavier to run |

The reason FIDO2 resists phishing: the browser binds the signed challenge to the real domain, so a lookalike site gets nothing reusable. CISA and NZISM both define phishing resistance this way - attackers can't replay or relay the authentication.[^cisa-phish-resistant][^nzism-mfa]

**Synced vs device-bound passkeys.** Synced passkeys (iCloud Keychain, Google Password Manager, password managers) are much easier to roll out. NIST SP 800-63B-4 accepts them at AAL2 but not AAL3, because a key that syncs can be exported.[^nist-80063b-sync] Use device-bound keys (YubiKey, Windows Hello for Business, smart cards) for admins and high-value roles.

# What good looks like in 2026

1. **Phishing-resistant MFA for all staff** on email, VPN/remote access, SaaS and cloud consoles. Passwords become a fallback, not the main factor.
2. **Passwordless where possible** - passkeys or Windows Hello for Business, so there is no password to phish.
3. **Single identity provider** (Entra ID, Okta etc.) with SSO into every SaaS app, so you can turn people off in one place.
4. **Conditional access policies** that require: compliant/managed device, phishing-resistant MFA strength for admins, block legacy authentication, block risky sign-ins and impossible travel.
5. **Token protection** - short session lifetimes for admin roles, token binding where supported, and continuous access evaluation, because AiTM attacks now steal session cookies rather than passwords.
6. **Privileged access management**
   - Separate admin accounts, never used for email or browsing.
   - Just-in-time (JIT) elevation (e.g. Entra Privileged Identity Management) with approval and expiry.
   - Privileged access workstations (PAWs) or hardened jump hosts for tier-0 (domain controllers, identity provider, backup consoles).
   - Break-glass accounts: two, cloud-only, FIDO2 protected, excluded from normal CA policies, monitored for any use.
7. **Joiner-mover-leaver automation** from HR system to identity provider, plus quarterly access reviews.
8. **Hardened recovery**: account recovery and MFA re-registration need stronger proof than the original login.

# How to do it

## Rollout order

1. **Inventory** every way people log in: IdP, VPN, cloud consoles, SaaS outside SSO, service accounts, local admin.
2. **Admins first.** Issue two hardware keys per admin. Require phishing-resistant authentication strength for every admin role.
3. **Block legacy auth** (POP, IMAP, basic SMTP auth) - it bypasses MFA.
4. **Turn on number matching** and disable SMS/voice for everyone as an interim step.
5. **Roll out passkeys to staff** - start with volunteers, then the riskiest groups (finance, executives, HR, help desk, developers).
6. **Enforce** via conditional access authentication strengths. Remove weaker methods once usage is near 100%.
7. **Service accounts**: replace passwords with managed identities, workload identity federation or certificate auth. Inventory any that cannot use MFA and restrict them by network and IP.

## Help-desk and recovery hardening

Scattered Spider and similar groups phone help desks pretending to be staff, get passwords reset and enrol their own MFA device. CISA's revised advisory (July 2025) lists this as a core technique alongside push bombing and SIM swaps.[^cisa-scattered-spider]

- No password or MFA reset based on knowledge questions (birth date, staff number, manager's name - all findable on LinkedIn).
- Verify with something the caller **has**: a call-back to the number in the HR system, a video call with ID, manager confirmation through a separate channel, or an in-person visit.
- Higher bar for privileged accounts: two-person approval for admin resets.
- Alert on MFA method changes, especially followed by a new device sign-in.
- Assume voice and video can be deepfaked. Verification must not rely on recognising someone.
- Outsourced help desks must follow the same rules - write this into the contract (see [Third-party risk](/practices/third-party-risk.md)).

## Measures

- % of users with a phishing-resistant method registered and used in the last 30 days.
- Number of sign-ins still using legacy protocols (target: 0).
- Number of standing (permanent) privileged role assignments (target: break-glass only).
- Time from HR leaver event to account disable.

# Common failure modes

- **"We have MFA"** but it is SMS or push - AiTM phishing kits defeat it routinely.
- **Exclusions that never close**: a CA policy that excludes "service accounts" or "executives" becomes the attack path.
- **Weak recovery**: phishing-resistant login, but anyone who phones the help desk can reset it.
- **Admins doing daily work as admin**, or using the same browser for email and the cloud console.
- **Shared and orphaned accounts** left over from contractors and projects.
- **Ignoring tokens**: attackers who steal a session cookie skip MFA entirely.
- **OT and physical-security systems left out** - local accounts on servers, controllers and workstations with no MFA and shared passwords.

# What ASD recommends

- The [Essential Eight](/australia/essential-eight.md) MFA strategy. The November 2023 update moved phishing-resistant MFA down from Maturity Level 3 to Maturity Level 2, and extended MFA to users of systems as well as online services.[^e8-changes-2023][^itbrief-e8-mfa] ML1 requires MFA for online services that hold sensitive data; ML2 requires it to be phishing-resistant and authentication events to be centrally logged; ML3 extends coverage further (data repositories, all privileged users).[^itbrief-e8-mfa]
- Restrict administrative privileges (another E8 strategy): separate privileged accounts, no internet or email from privileged accounts, JIT access at higher levels.
- ASD has consulted (June-July 2026) on evolving the Essential Eight into a broader "Essentials" series, starting with enterprise IT. As at late September 2026 nothing had been published and the November 2023 model still applies.[^itwire-e8-essentials] Expect identity to stay central.
- See the [ISM](/australia/ism.md) authentication controls for the full detail.

# What NCSC NZ recommends

- Critical Control #2 is "Implement multi-factor authentication and verification" - enforce MFA especially on internet-facing and admin accounts, **and** add verification steps to business processes (e.g. payment changes).[^ncsc-nz-critical-controls]
- Critical Control #3 is to provide and use a password manager; #9 is least privilege with separate admin accounts.[^ncsc-nz-critical-controls] See [NCSC critical controls](/new-zealand/ncsc-critical-controls.md).
- [NZISM](/new-zealand/nzism.md) section 16.7 notes most credential theft is via phishing and AiTM, says traditional MFA is not enough against these, and defines phishing-resistant methods as ones where tokens can't be replayed or the process manipulated.[^nzism-mfa]

# What a pen tester checks

How testers assess whether MFA actually resists bypass (always within an agreed scope; AiTM phishing of real staff needs explicit sign-off):

- **Method inventory:** which methods can each user register and fall back to? If SMS, voice, TOTP or plain push is allowed anywhere, a phishing-resistant method on paper doesn't stop an attacker who forces the fallback.
- **Adversary-in-the-middle:** a controlled AiTM phishing exercise (Evilginx-style reverse proxy) shows whether captured session cookies work. FIDO2 and passkeys should fail this test because the credential is bound to the real origin.[^fido-passkeys]
- **Legacy and side doors:** IMAP/POP/SMTP basic auth, older protocols, ROPC flows, VPN or Citrix portals outside the IdP, and service accounts excluded from MFA.
- **Conditional Access gaps:** policy exclusions, untrusted-device paths, and locations treated as "trusted" that the tester can reach.
- **Token handling:** session lifetimes and whether a stolen refresh token or primary refresh token keeps working from a new device.
- **Recovery and help desk:** can a caller reset MFA with OSINT-level knowledge? See [Security awareness and culture](/practices/security-awareness-and-culture.md).
- **Privilege paths:** in Active Directory and cloud, tools such as BloodHound show routes from a normal user to admin. See [Network penetration testing](/offensive-security/network-pentesting.md).

# Relevance to physical security products

For any product vendor, engineer and support identities are a path into source code, signing keys and support tools, so code- and firmware-signing systems belong in tier 0. Customers increasingly expect admins of on-premises products to sign in with their own IdP (SAML/OIDC) and phishing-resistant MFA. The same FIDO and PKI ideas also apply to physical credentials; see [Physical and cyber convergence](/practices/physical-and-cyber-convergence.md).

# Related

- [Zero trust](/frameworks/zero-trust.md)
- [Cloud security](/practices/cloud-security.md) - Entra/M365 baselines
- [Logging and detection](/practices/logging-and-detection.md) - detect MFA method changes and token theft
- [Security awareness and culture](/practices/security-awareness-and-culture.md)
- [State-sponsored actors](/threats/state-sponsored-actors.md)

# Open questions

- Will ASD's "Essentials" replacement set a passwordless or device-bound bar for admins?
- How fast will SaaS vendors support token binding, so stolen cookies stop working?
- How should product vendors support customers' FIDO2 and PIV credentials for both logical and physical access?

[^e8-changes-2023]: ASD, Essential Eight Maturity Model changes (November 2023)
[^itbrief-e8-mfa]: IT Brief, ASD updates Essential Eight, strengthens phishing-resistant MFA requirements (secondary summary; check exact wording against the ASD model)
[^itwire-e8-essentials]: iTWire, Essential Eight maturity model - what applies now and what ASD is changing (30 Sep 2026)
[^ncsc-nz-critical-controls]: NCSC NZ, Critical Controls
[^nzism-mfa]: GCSB, NZISM 16.7 Multi-Factor Authentication
[^nist-80063b-sync]: NIST SP 800-63B-4, Syncable authenticators
[^cisa-scattered-spider]: CISA/FBI, AA23-320A Scattered Spider, revised 29 July 2025
[^cisa-phish-resistant]: CISA, Implementing phishing-resistant MFA
[^fido-passkeys]: FIDO Alliance, Passkeys
