// Case files: famous incidents, collected as rewards. Each one tells what happened and the lesson a
// defender takes from it. Unlock rules: { free } | { price } | { stars } | { streak } | { rank } | { lessons } | { mastered }.
// Figures are the widely reported ones; the brain notes linked in `brain` go deeper and carry sources.
export const CASES = [
  {
    id: 'morris', name: 'The Morris Worm', year: 1988, sector: 'The early internet', code: 'MW88', unlock: { free: true },
    story: 'In November 1988 a self-copying program spread across the Unix machines of the young internet. It used a debug mode in sendmail, a buffer overflow in the finger daemon, and weak passwords with trusted-host logins. A bug made it reinfect machines over and over, so thousands slowed to a halt.',
    lesson: 'Shared software and trust between hosts let one flaw spread everywhere. The incident led to the first computer emergency response team (CERT/CC) and the first conviction under the US Computer Fraud and Abuse Act.',
  },
  {
    id: 'stuxnet', name: 'Stuxnet', year: 2010, sector: 'Nuclear enrichment', code: 'STX', unlock: { lessons: 3 },
    story: 'Found in 2010, Stuxnet spread on USB drives and Windows networks using several zero-day flaws. It looked for one specific set-up of Siemens PLCs driving uranium centrifuges, changed their motor speeds to damage them, and replayed normal readings to the operators. It is widely attributed to the United States and Israel.',
    lesson: 'An air gap is not a guarantee, and code can break physical equipment. OT defenders need to watch what controllers actually do, not only what the screens say.',
    brain: '/frameworks/iec-62443.md',
  },
  {
    id: 'target', name: 'Target', year: 2013, sector: 'Retail', code: 'TGT', unlock: { stars: 10 },
    story: 'Attackers got into the US retailer using credentials stolen from a heating and air-conditioning contractor. From there they reached the point-of-sale network and installed malware that scraped card data from memory, taking about 40 million card numbers and personal details of tens of millions of customers. Security tools raised alerts that were not acted on in time.',
    lesson: 'Third-party access must be limited to what the vendor needs, and building-systems networks must be kept apart from payment and business systems. An alert nobody acts on is just a log entry.',
    brain: '/practices/third-party-risk.md',
  },
  {
    id: 'ukraine', name: 'Ukraine power grid', year: 2015, sector: 'Electricity', code: 'UA15', unlock: { streak: 3 },
    story: 'Two days before Christmas 2015, attackers took over the remote operator tools at three Ukrainian power distribution companies and opened breakers, cutting power to about 225,000 customers for several hours. They wiped computers, overwrote the firmware of serial-to-Ethernet converters, and flooded the call centres. Western governments attribute it to Russia\'s Sandworm group.',
    lesson: 'Remote access into OT is a prime target, and destroying recovery tools stretches an outage. The utilities restored power by switching to manual operation, so practise running without the computers.',
  },
  {
    id: 'mirai', name: 'Mirai', year: 2016, sector: 'IoT and DNS', code: 'MRI', unlock: { lessons: 10 },
    story: 'Mirai scanned the internet for cameras, video recorders and routers with Telnet open, and logged in with a short list of factory default passwords. The resulting botnet launched record-breaking denial-of-service attacks, including one on the DNS provider Dyn that made major websites hard to reach across the US. Its source code was then published and copied.',
    lesson: 'Universal default passwords turned cheap devices into weapons. Product security laws such as ETSI EN 303 645, the UK PSTI Act and Australia\'s smart device standards now ban them.',
    brain: '/frameworks/iot-device-standards.md',
  },
  {
    id: 'wannacry', name: 'WannaCry', year: 2017, sector: 'Health and everyone', code: 'WCRY', unlock: { rank: 4 },
    story: 'In May 2017 a ransomware worm spread through the SMBv1 flaw known as EternalBlue, which Microsoft had patched two months earlier. It hit hundreds of thousands of computers in about 150 countries, including large parts of the UK\'s National Health Service. A researcher slowed it by registering a domain the code checked as a kill switch. The US and UK attributed it to North Korea.',
    lesson: 'Unpatched, internet-facing and legacy systems turn one exploit into a global outbreak. Patch quickly, retire old protocols, and segment networks so a worm cannot reach everything.',
    brain: '/practices/patching-and-vulnerability-management.md',
  },
  {
    id: 'notpetya', name: 'NotPetya', year: 2017, sector: 'Global business', code: 'NPTY', unlock: { stars: 25 },
    story: 'NotPetya arrived through a poisoned update to a Ukrainian tax accounting program and spread with EternalBlue and stolen credentials. It looked like ransomware but was built to destroy. Shipping firm Maersk, drug maker Merck and many others lost thousands of machines, with total damage estimated at around US$10 billion. Western governments attribute it to Russia\'s military intelligence.',
    lesson: 'Supply chain updates can carry an attack, and flat networks let it spread in minutes. Maersk rebuilt its directory from one domain controller that happened to be offline during a power cut: plan for identity recovery on purpose.',
    brain: '/threats/ransomware-and-extortion.md',
  },
  {
    id: 'triton', name: 'Triton', year: 2017, sector: 'Petrochemical safety', code: 'TRTN', unlock: { streak: 7 },
    story: 'At a petrochemical plant in Saudi Arabia, attackers deployed malware against Schneider Electric Triconex safety instrumented systems, the controllers that shut a plant down before it explodes or leaks. A mistake in the attack tripped the safety system and shut the plant down, which led to its discovery. The US later sanctioned a Russian government research institute linked to it.',
    lesson: 'Safety systems are the last line between a cyber attack and loss of life. Keep them separate, keep their programming key switches in run mode, and treat any change to them as an incident.',
  },
  {
    id: 'solarwinds', name: 'SolarWinds', year: 2020, sector: 'Software supply chain', code: 'SUNB', unlock: { rank: 8 },
    story: 'Attackers broke into SolarWinds\' build system and slipped a backdoor into signed updates of its Orion network monitoring software. About 18,000 customers installed the tainted updates, and the attackers chose a small number of high-value targets, including US government agencies, for follow-up. The US attributes it to Russia\'s foreign intelligence service.',
    lesson: 'A signed update from a trusted vendor can still be hostile. Protect build pipelines, limit what monitoring tools can reach, and watch trusted software for odd behaviour.',
    brain: '/threats/edge-and-supply-chain-attacks.md',
  },
  {
    id: 'colonial', name: 'Colonial Pipeline', year: 2021, sector: 'Fuel', code: 'CLNL', unlock: { lessons: 25 },
    story: 'Ransomware affiliates got in through an old VPN account protected by a password alone. The attack hit business IT, but the company shut down its fuel pipeline for several days as a precaution, causing shortages along the US East Coast. It paid a ransom in bitcoin, and the US Justice Department later recovered most of it.',
    lesson: 'An IT incident can stop physical operations when OT depends on IT for billing and monitoring. Require MFA on all remote access and remove accounts nobody uses.',
    brain: '/practices/identity-and-mfa.md',
  },
  {
    id: 'log4shell', name: 'Log4Shell', year: 2021, sector: 'Everywhere', code: 'L4J', unlock: { stars: 40 },
    story: 'In December 2021 a flaw in the Apache Log4j 2 logging library let anyone run code on a server just by getting it to log a crafted string. Log4j was buried inside countless products, so organisations spent weeks just finding where they used it.',
    lesson: 'You cannot patch what you do not know you run. Keep a software bill of materials and an inventory of dependencies before the next one.',
    brain: '/frameworks/secure-software-development.md',
  },
  {
    id: 'waikato', name: 'Waikato DHB', year: 2021, sector: 'NZ health', code: 'WDHB', unlock: { streak: 14 },
    story: 'In May 2021 ransomware took down all IT systems and phone lines at Waikato District Health Board in New Zealand. Clinicians went back to paper for weeks, surgeries were postponed and some patients were sent to other hospitals. Patient, staff and financial data was later published.',
    lesson: 'It is New Zealand\'s reference case for operational harm, not just data loss. Underinvestment in basics shows up as patient care stopping.',
    brain: '/threats/case-waikato-dhb-2021.md',
  },
  {
    id: 'medibank', name: 'Medibank', year: 2022, sector: 'AU health insurance', code: 'MDBK', unlock: { stars: 60 },
    story: 'A Russia-based criminal used stolen credentials to log in through a VPN that did not require MFA, and took about 520 GB of data from Australia\'s largest private health insurer, affecting about 9.7 million people. Medibank refused to pay and the attacker published sensitive health claims. Australia used its cyber sanctions powers for the first time against the person it named.',
    lesson: 'A cheap, common chain: an infostealer takes saved credentials, the VPN accepts a password alone, and alerts go untriaged. Phishing-resistant MFA and an alert triage process would have broken it.',
    brain: '/threats/case-medibank-2022.md',
  },
  {
    id: 'xz', name: 'The xz backdoor', year: 2024, sector: 'Open source', code: 'XZ', unlock: { mastered: true },
    story: 'Over about two years, a contributor using the name Jia Tan won the trust of the tired lone maintainer of xz Utils, a compression library in most Linux systems, and became a co-maintainer. In early 2024 they hid a backdoor in releases that, on some distributions, let a secret key bypass SSH login. An engineer caught it before wide release because SSH logins had become half a second slower.',
    lesson: 'Open-source supply chains depend on overworked volunteers, and social engineering can take years. Curiosity about small anomalies is a defender\'s best tool.',
    brain: '/threats/edge-and-supply-chain-attacks.md',
  },
];
