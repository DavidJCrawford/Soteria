---
type: Playbook
title: Personal cyber hygiene for a New Zealander
description: A practical checklist for securing yourself and your family in NZ (with AU notes) - password manager, passkeys, MFA, updates, backups, credit freezes, scam awareness and where to get help.
tags: [career, personal-security, hygiene, family, credit-freeze, scams]
sources:
  - id: oyo
    resource: https://www.ownyouronline.govt.nz/personal/
    title: Own Your Online - personal
    author: org:ncsc-nz
  - id: ncsc-who
    resource: https://www.ncsc.govt.nz/who-we-are/
    title: NCSC NZ - who we are
    author: org:ncsc-nz
  - id: opc-crpc
    resource: https://www.privacy.org.nz/privacy-act-2020/codes-of-practice/crpc2020/
    title: Credit Reporting Privacy Code 2020
    author: org:office-of-the-privacy-commissioner-nz
  - id: opc-freeze
    resource: https://www.privacy.org.nz/resources-and-learning/knowledge-base/view/193
    title: How do I freeze / extend a freeze on my credit information? (Privacy Commissioner knowledge base)
    author: org:office-of-the-privacy-commissioner-nz
    last_modified: "2025-11-01T00:00:00Z"
  - id: oaic-ban
    resource: https://www.oaic.gov.au/privacy/your-privacy-rights/credit-reporting/fraud-and-your-credit-report
    title: Fraud and your credit report (ban periods)
    author: org:oaic
  - id: idcare
    resource: https://www.idcare.org/
    title: IDCARE
    author: org:idcare
generated: { by: claude-code/claude-opus-5-5, at: "2026-12-13T00:00:00Z" }
status: stable
stale_after: "2027-10-10T00:00:00Z"
lesson:
  level: foundation
  time: 90 min
  objectives:
    - Secure your own accounts in priority order, starting with primary email, using a password manager, passkeys and hardware keys.
    - Set up a 3-2-1 backup that survives ransomware and test a restore.
    - Explain how NZ credit freezes and Australian ban periods work, including eligibility, duration and which bureaus to contact.
    - Teach your household the scam rules, including the family code word and call-back habit.
  practice:
    - Work through checklist sections 1 to 4 on your own household accounts and devices, recording what you changed and what was hard to use.
    - Read the Privacy Commissioner's Credit Reporting Privacy Code guidance on freezes and write a one-paragraph plan for what you would do after a breach exposed your details.
    - Write a half-page note on the usability problems you hit with passkeys, MFA recovery or family sharing, framed as product design insight for credential UX.
  check:
    - How long is the initial NZ credit freeze according to the Privacy Commissioner, and how long can it be extended?
    - Which three bureaus must an NZ resident contact separately?
    - Why should you avoid SMS codes where passkeys or an authenticator app are available?
  next: ["/practices/identity-and-mfa.md", "/new-zealand/ncsc-nz.md", "/threats/scams-and-bec.md"]
---

# Summary

A security expert whose own email gets taken over loses credibility fast. More usefully, securing your own household is the cheapest lab there is: you'll meet real usability trade-offs in passkeys, MFA recovery, family sharing and backups. Do the checklist below once, then review it every six months.

Status is `stable`: the NZ and AU credit-freeze facts have been checked against the Privacy Commissioner and OAIC guidance (Oct 2026). A couple of minor reporting-channel details are noted as not re-checked.

# Who to turn to in NZ and AU

- **Own Your Online** - the NZ government's personal and small-business security site. It recommends strong unique passwords, two-factor authentication, "five quick steps", and what to do after a data breach, and has a scam check and a "How exposed am I" tool.[^oyo]
- **NCSC NZ** runs Own Your Online and takes incident reports. CERT NZ was folded into the NCSC in July 2024.[^ncsc-who] See [NCSC NZ](/new-zealand/ncsc-nz.md).
- **IDCARE** - ANZ identity and cyber support service; NZ phone 0800 121 068, AU 1800 595 160 for individuals.[^idcare]
- **AU**: ReportCyber (cyber.gov.au) and Scamwatch for reporting (not re-checked for this note).
- **NZ text scams**: forward to 7726 (DIA's free spam service; not re-checked for this note).

# The checklist

## 1. Accounts and passwords

- [ ] Use a **password manager** for the whole family (1Password, Bitwarden, or Apple Passwords / Google Password Manager). Family plans make sharing and recovery easier.
- [ ] Unique, generated password for every account. Fix reused passwords on email, banking, Apple/Google/Microsoft, and social media first.
- [ ] Check exposure with Have I Been Pwned (run by Australian Troy Hunt) and Own Your Online's exposure tool.[^oyo]
- [ ] Set the password manager's master password as a long passphrase, and store an emergency kit offline.

## 2. Passkeys and MFA

- [ ] Turn on **passkeys** wherever offered (Google, Apple, Microsoft, GitHub, many banks). Passkeys resist phishing; SMS codes don't. See [identity and MFA](/practices/identity-and-mfa.md).
- [ ] Where passkeys aren't available, use an **authenticator app**, not SMS.
- [ ] Get **two hardware security keys** (e.g. YubiKey) for the most important accounts: primary email, Apple/Google ID, password manager, work admin accounts. Keep one off-site.
- [ ] Print and store recovery codes somewhere safe.
- [ ] Ask your mobile carrier about a **port-out PIN or SIM-swap protection**.

## 3. Devices

- [ ] Automatic updates on for phones, laptops, tablets, browsers, and routers.
- [ ] Replace devices that no longer get security updates (check each vendor's support window, especially for Android phones and home routers).
- [ ] Full-disk encryption on (FileVault, BitLocker; default on modern phones).
- [ ] Screen lock with biometrics plus a strong PIN.
- [ ] Home router: change the admin password, update firmware, turn off WPS and remote admin, use WPA3 if supported, put IoT gadgets on a guest network.
- [ ] Know what your smart home devices send to the cloud; remove ones you don't use.

## 4. Backups (3-2-1)

- [ ] Three copies, on two kinds of media, one off-site or in the cloud.
- [ ] Turn on iCloud/Google Photos/OneDrive backup, **plus** a local disk backup (Time Machine or similar) that is not always plugged in, to survive ransomware.
- [ ] Test a restore once a year.

## 5. Email and identity

- [ ] Primary email is the master key to everything; protect it with passkeys or hardware keys first.
- [ ] Use email aliases (Apple Hide My Email, Firefox Relay, or SimpleLogin) for shopping and sign-ups.
- [ ] Lock down social media privacy settings; limit date of birth, address and family details, which are used in identity fraud and security questions.
- [ ] Store passport and driver licence numbers only where needed. After a breach that exposed them (common in ANZ since 2022), follow the issuer's replacement process. See [lessons from ANZ incidents](/threats/lessons-from-anz-incidents.md).

## 6. Credit freezes

**New Zealand**

- The Credit Reporting Privacy Code lets fraud victims "freeze" (suppress) their credit reports so new credit can't be opened in their name.[^opc-crpc]
- **Eligibility:** you must be, or reasonably believe you are, a victim of fraud (including identity fraud). There's no US-style standing freeze for everyone.[^opc-freeze]
- **Initial period:** the Privacy Commissioner's guidance (updated Nov 2025) says the suppression lasts **10 working days**; Equifax applies the same 10-working-day minimum from when it receives the request.[^opc-freeze] (An older Centrix document cites 20 days - confirm the current figure with Centrix.)
- **Extension:** if you're still at risk, you can extend for **no less than 12 months, or indefinitely**. The reporter may ask for evidence (e.g. a police report or a data-breach notification) and can decline if it doesn't accept you're at risk.[^opc-freeze]
- You must request the freeze (and each extension) **separately from each bureau**: the Privacy Commissioner lists **Centrix, Equifax and Experian** as NZ credit reporters.[^opc-crpc] (illion is no longer listed for NZ consumer credit.) Centrix also offers a temporary release so a named lender can check your file while the freeze stays in place.[^opc-freeze]

**Australia** (if you have AU credit history)

- A **ban period** stops a credit reporting body using or disclosing your report. It lasts **21 days**, is free, can be extended as many times as needed if fraud risk continues, and you should apply to **Equifax, Experian and illion** (or ask one to notify the others).[^oaic-ban]
- Eligibility: you are, or are likely to be, a victim of fraud.[^oaic-ban]

**Also**: get your free credit report from each bureau once a year and check for accounts you don't recognise.

## 7. Scam awareness

- Most losses in ANZ come from scams, not hacking: fake bank calls, "Hi Mum" texts, investment scams, fake invoices, romance scams, and marketplace scams.
- Family rules:
  - The bank, IRD, police or NZ Post will never ask you to move money or read out a code.
  - Hang up and call back on a number you look up yourself.
  - Agree a **family code word** for urgent money requests (deepfake voice scams are now cheap).
  - Never install remote-access software because someone on the phone asked.
- Use Own Your Online's scam check tool when unsure.[^oyo]
- Report scams (NCSC NZ, 7726 for texts; IDCARE for help recovering).[^idcare]

## 8. Family security

- [ ] Family password manager with shared vaults for household accounts.
- [ ] Children's devices: age-appropriate parental controls, app store approval, and a regular conversation about scams, sextortion and oversharing.
- [ ] Older relatives: set up passkeys and backups for them; add yourself as a trusted contact or recovery contact where services allow.
- [ ] **Digital legacy**: set Apple Legacy Contact, Google Inactive Account Manager, and password manager emergency access. Keep a sealed note of how to reach the important accounts.

## 9. Work-life boundary

- [ ] Keep work on employer-managed devices; don't move work data to personal cloud accounts.
- [ ] Be careful what you post about work systems, products under development, and travel. Physical-security vendors are interesting targets.
- [ ] Use a separate browser profile for personal and work.

# How to apply it

- Block out a Saturday morning for sections 1-4. Do section 6 only if a breach has exposed your details or you're at higher risk.
- Run through this list with your household every six months, ideally around daylight-saving changeover.
- Note anything confusing or painful - that's product design insight for identity and credential UX in the products you work on.

# Related

- [Identity and MFA](/practices/identity-and-mfa.md)
- [NCSC NZ](/new-zealand/ncsc-nz.md)
- [Lessons from ANZ incidents](/threats/lessons-from-anz-incidents.md)
- [Reading and listening list](/career/reading-and-listening-list.md)

# Open questions

- Centrix's current initial suppression period (its older doc says 20 days vs the Privacy Commissioner's 10 working days) and the exact online process for each of Centrix, Equifax and Experian.
- Re-confirm the 7726 text-scam shortcode and AU ReportCyber details (widely used, not re-checked for this note).

[^oyo]: Own Your Online, personal security page
[^ncsc-who]: NCSC NZ, who we are
[^opc-crpc]: Office of the Privacy Commissioner, Credit Reporting Privacy Code 2020
[^opc-freeze]: Office of the Privacy Commissioner, knowledge base - freezing and extending a freeze on credit information (updated Nov 2025); Equifax and Centrix guidance
[^oaic-ban]: OAIC, fraud and your credit report
[^idcare]: IDCARE site
