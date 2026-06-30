# MCQ: IS & Cybersecurity

```json
[
  {
    "id": "q1",
    "subject": "IS & Cybersecurity",
    "topic": "InfoSec Fundamentals",
    "question": "What are the three core pillars of the CIA Triad?",
    "options": ["Confidentiality, Integrity, Availability", "Control, Integrity, Authorization", "Confidentiality, Inspection, Authentication", "Cryptography, Identity, Access"],
    "answer": 0,
    "explanation": "The CIA Triad — Confidentiality, Integrity, and Availability — is the bedrock architecture of Information Security."
  },
  {
    "id": "q2",
    "subject": "IS & Cybersecurity",
    "topic": "InfoSec Fundamentals",
    "question": "Which CIA Triad component is mitigated via AES encryption, ACLs, and data masking?",
    "options": ["Integrity", "Availability", "Confidentiality", "Non-repudiation"],
    "answer": 2,
    "explanation": "Confidentiality ensures information is accessible only to authorized entities and is mitigated via AES encryption, strict ACLs, and data masking."
  },
  {
    "id": "q3",
    "subject": "IS & Cybersecurity",
    "topic": "InfoSec Fundamentals",
    "question": "Which CIA Triad component is mitigated via load balancers, redundant hot-sites, and RAID configurations?",
    "options": ["Confidentiality", "Integrity", "Availability", "Authenticity"],
    "answer": 2,
    "explanation": "Availability ensures timely and reliable access to data and resources, mitigated via load balancers, redundant hot-sites, RAID, and automated failover pipelines."
  },
  {
    "id": "q4",
    "subject": "IS & Cybersecurity",
    "topic": "InfoSec Fundamentals",
    "question": "Which concept ensures an entity cannot deny an action or transaction they initiated?",
    "options": ["Confidentiality", "Authenticity", "Non-Repudiation", "Availability"],
    "answer": 2,
    "explanation": "Non-Repudiation ensures that an entity cannot deny an action, transaction, or transmission they initiated, achieved via public key cryptography and verified log audit trails."
  },
  {
    "id": "q5",
    "subject": "IS & Cybersecurity",
    "topic": "Frameworks",
    "question": "Which NIST CSF Core Function involves deploying SIEM solutions and continuous SOC monitoring?",
    "options": ["Identify", "Protect", "Detect", "Respond"],
    "answer": 2,
    "explanation": "The Detect function involves developing and implementing activities to identify cybersecurity events, including SIEM deployment and continuous SOC operations."
  },
  {
    "id": "q6",
    "subject": "IS & Cybersecurity",
    "topic": "Frameworks",
    "question": "Which NIST CSF function involves restoring clean transactional snapshots from offsite backups?",
    "options": ["Protect", "Respond", "Recover", "Identify"],
    "answer": 2,
    "explanation": "The Recover function involves maintaining plans for resilience and restoring capabilities, such as restoring clean snapshots from immutable offsite backups."
  },
  {
    "id": "q7",
    "subject": "IS & Cybersecurity",
    "topic": "Frameworks",
    "question": "How does ISO/IEC 27001 differ from NIST CSF?",
    "options": ["ISO 27001 is a flexible risk management framework, while NIST CSF is auditable", "ISO 27001 is an auditable, certification-oriented ISMS standard, while NIST CSF is a flexible risk management framework", "They are identical frameworks", "NIST CSF only applies to government agencies"],
    "answer": 1,
    "explanation": "ISO/IEC 27001 is an auditable, certification-oriented standard for an Information Security Management System (ISMS), unlike NIST CSF which is a flexible risk management framework."
  },
  {
    "id": "q8",
    "subject": "IS & Cybersecurity",
    "topic": "Frameworks",
    "question": "What does PDCA stand for in the context of ISO 27001's continuous improvement loop?",
    "options": ["Plan, Do, Check, Act", "Protect, Detect, Contain, Audit", "Process, Define, Control, Authorize", "Prepare, Deploy, Configure, Assess"],
    "answer": 0,
    "explanation": "PDCA (Plan, Do, Check, Act) is the continuous process improvement loop emphasized by ISO 27001's risk assessment paradigm."
  },
  {
    "id": "q9",
    "subject": "IS & Cybersecurity",
    "topic": "Social Engineering",
    "question": "Which social engineering attack uses untargeted, high-volume automated email campaigns with generic urgent lures?",
    "options": ["Spear Phishing", "Whaling", "Mass Phishing (Spray-and-Pray)", "Vishing"],
    "answer": 2,
    "explanation": "Mass Phishing (Spray-and-Pray) involves untargeted, high-volume automated email campaigns using generic urgent lures relying on typosquatting and credential harvesting pages."
  },
  {
    "id": "q10",
    "subject": "IS & Cybersecurity",
    "topic": "Social Engineering",
    "question": "Which type of attack involves attackers gathering OSINT via LinkedIn and corporate bios to craft highly contextual, believable lures?",
    "options": ["Mass Phishing", "Spear Phishing", "Smishing", "Vishing"],
    "answer": 1,
    "explanation": "Spear Phishing involves highly targeted campaigns where attackers perform OSINT gathering to synthesize contextual, believable lures with malicious payloads."
  },
  {
    "id": "q11",
    "subject": "IS & Cybersecurity",
    "topic": "Social Engineering",
    "question": "Which email authentication framework uses cryptographic signatures to validate the origin of an email?",
    "options": ["SPF", "DKIM", "DMARC", "TLS"],
    "answer": 1,
    "explanation": "DKIM (DomainKeys Identified Mail) uses cryptographic signatures to validate the origin of an email, complementing SPF and DMARC in email authentication."
  },
  {
    "id": "q12",
    "subject": "IS & Cybersecurity",
    "topic": "Social Engineering",
    "question": "What does SPF (Sender Policy Framework) define?",
    "options": ["Cryptographic signatures", "Authorized sender IPs for a domain", "Orchestration policy for SPF/DKIM validation", "Encryption keys for emails"],
    "answer": 1,
    "explanation": "SPF (Sender Policy Framework) defines authorized sender IPs for a domain, helping receiving mail servers verify the legitimacy of the sending source."
  },
  {
    "id": "q13",
    "subject": "IS & Cybersecurity",
    "topic": "Social Engineering",
    "question": "Why are FIDO2/WebAuthn hardware security keys effective against phishing?",
    "options": ["They encrypt all network traffic", "The browser validates the cryptographic origin directly, rendering credential harvesting links useless", "They block all email attachments", "They replace passwords with biometrics only"],
    "answer": 1,
    "explanation": "FIDO2/WebAuthn hardware security keys render traditional credential harvesting links useless because the browser validates the cryptographic origin directly during authentication."
  },
  {
    "id": "q14",
    "subject": "IS & Cybersecurity",
    "topic": "Malware",
    "question": "What distinguishes a worm from a virus?",
    "options": ["Worms require a host file; viruses do not", "Worms are autonomous and self-replicate across networks without human interaction; viruses require host file execution", "Worms cannot spread over networks", "They are identical"],
    "answer": 1,
    "explanation": "Worms are autonomous, self-replicating components that traverse networks without human interaction, unlike viruses which require a host file or active user execution."
  },
  {
    "id": "q15",
    "subject": "IS & Cybersecurity",
    "topic": "Malware",
    "question": "Which vulnerability did the WannaCry-style worms famously exploit (referred to as MS17-010)?",
    "options": ["RDP brute force", "EternalBlue (unpatched SMB flaw)", "DNS cache poisoning", "Cross-site scripting"],
    "answer": 1,
    "explanation": "Worms systematically scan networks for vulnerabilities like MS17-010/EternalBlue, an unpatched SMB flaw, to execute remote code on adjacent systems."
  },
  {
    "id": "q16",
    "subject": "IS & Cybersecurity",
    "topic": "Malware",
    "question": "What is a Remote Access Trojan (RAT)?",
    "options": ["A type of firewall", "Malicious software unpacked from a Trojan that grants external adversaries deep terminal access", "A network monitoring tool", "An antivirus component"],
    "answer": 1,
    "explanation": "RATs (Remote Access Trojans) are malicious components unpacked from Trojan Horses that grant external adversaries deep terminal access to the compromised system."
  },
  {
    "id": "q17",
    "subject": "IS & Cybersecurity",
    "topic": "Ransomware",
    "question": "In modern ransomware, why do attackers wipe shadow copies (e.g., vssadmin delete shadows)?",
    "options": ["To improve system performance", "To ensure native recovery via system restore points is impossible", "To hide their IP address", "To bypass firewalls"],
    "answer": 1,
    "explanation": "Attackers wipe system restore points and shadow volumes to ensure native recovery is impossible, forcing victims to consider paying the ransom."
  },
  {
    "id": "q18",
    "subject": "IS & Cybersecurity",
    "topic": "Ransomware",
    "question": "In ransomware's hybrid encryption model, what is typically used to encrypt the symmetric key itself?",
    "options": ["A second symmetric key", "A hardcoded master public asymmetric key (e.g., RSA-4096)", "A plain text password", "A simple XOR cipher"],
    "answer": 1,
    "explanation": "The symmetric encryption key (used for bulk file encryption) is itself encrypted using a hardcoded master public asymmetric key like RSA-4096, requiring the attacker's private key to recover it."
  },
  {
    "id": "q19",
    "subject": "IS & Cybersecurity",
    "topic": "Ransomware",
    "question": "What characterizes 'Double Extortion' ransomware?",
    "options": ["Demanding payment solely for decryption keys", "Exfiltrating data before encryption and threatening public exposure if the victim recovers via backups", "Using two different ransom notes", "Encrypting data twice for extra security"],
    "answer": 1,
    "explanation": "Double Extortion involves exfiltrating sensitive data prior to encryption, threatening public exposure or dark web sale if the victim attempts to recover solely via backups."
  },
  {
    "id": "q20",
    "subject": "IS & Cybersecurity",
    "topic": "Ransomware",
    "question": "What additional tactic characterizes 'Triple Extortion'?",
    "options": ["Encrypting data three times", "Orchestrating secondary vectors like DDoS attacks or contacting victims' customers/regulators directly", "Requiring three separate ransom payments from the same victim", "Using three different encryption algorithms"],
    "answer": 1,
    "explanation": "Triple Extortion adds secondary attack vectors, such as DDoS attacks against external portals or directly pressuring the victim's customers or regulators to force settlement."
  },
  {
    "id": "q21",
    "subject": "IS & Cybersecurity",
    "topic": "Botnets",
    "question": "What is a Botmaster in botnet architecture?",
    "options": ["A compromised endpoint", "The central operator orchestrating a network of compromised nodes (zombies)", "A type of firewall rule", "A DNS server"],
    "answer": 1,
    "explanation": "A Botmaster is the central operator that orchestrates an aggregate cluster of compromised nodes ('zombies') that form the botnet."
  },
  {
    "id": "q22",
    "subject": "IS & Cybersecurity",
    "topic": "Botnets",
    "question": "What is the purpose of a Domain Generation Algorithm (DGA) in botnet command and control?",
    "options": ["To encrypt stolen data", "To calculate thousands of dynamically cycling domain names daily, circumventing IP-based blocking", "To generate fake user accounts", "To crack passwords faster"],
    "answer": 1,
    "explanation": "DGAs calculate thousands of dynamically cycling domain names daily, helping botnets circumvent IP-based and domain-based blocking efforts by defenders."
  },
  {
    "id": "q23",
    "subject": "IS & Cybersecurity",
    "topic": "Botnets",
    "question": "What does Fast-Flux DNS accomplish for botnet operators?",
    "options": ["Encrypts all C2 traffic", "Rapidly shifts IP addresses associated with a single domain across a rotating pool of infected nodes", "Disables antivirus software", "Generates fake SSL certificates"],
    "answer": 1,
    "explanation": "Fast-Flux DNS shifts IP addresses associated with a single domain name every few seconds across a rotating pool of infected nodes, making the C2 infrastructure resilient to takedown."
  },
  {
    "id": "q24",
    "subject": "IS & Cybersecurity",
    "topic": "IAM",
    "question": "What question does Authentication (AuthN) answer?",
    "options": ["What actions is this identity permitted to execute?", "Is this identity assertion true?", "Where is this user located?", "How long has this session been active?"],
    "answer": 1,
    "explanation": "Authentication (AuthN) is the technical challenge verification sequence confirming identity assertions, answering 'Is this identity assertion true?'"
  },
  {
    "id": "q25",
    "subject": "IS & Cybersecurity",
    "topic": "IAM",
    "question": "What question does Authorization (AuthZ) answer?",
    "options": ["Is this identity assertion true?", "What actions is this identity permitted to execute?", "What is this user's password?", "Has the password expired?"],
    "answer": 1,
    "explanation": "Authorization (AuthZ) is the logical enforcement check determining permitted operations, answering 'What actions is this identity permitted to execute?'"
  },
  {
    "id": "q26",
    "subject": "IS & Cybersecurity",
    "topic": "IAM - MFA",
    "question": "Does providing two different passwords satisfy true MFA?",
    "options": ["Yes, two factors are always sufficient", "No, true MFA requires distinct cryptographic or structural dimensions, not multiple instances of the same factor", "Yes, but only for banking applications", "No, MFA requires exactly three factors"],
    "answer": 1,
    "explanation": "True MFA enforces distinct factor dimensions. Providing multiple instances of the same factor (e.g., two passwords) does not satisfy MFA requirements."
  },
  {
    "id": "q27",
    "subject": "IS & Cybersecurity",
    "topic": "IAM - Biometrics",
    "question": "What is the False Rejection Rate (FRR)?",
    "options": ["The frequency at which an unauthorized imposter is incorrectly authenticated", "The frequency at which an authenticated, legitimate user is incorrectly rejected", "The total number of users in the system", "The time taken to authenticate"],
    "answer": 1,
    "explanation": "False Rejection Rate (FRR / Type I Error) is the frequency at which an authenticated, legitimate user is incorrectly rejected by the biometric system."
  },
  {
    "id": "q28",
    "subject": "IS & Cybersecurity",
    "topic": "IAM - Biometrics",
    "question": "What is the False Acceptance Rate (FAR)?",
    "options": ["The frequency at which a legitimate user is rejected", "The frequency at which an unauthorized imposter is incorrectly authenticated", "The system's uptime percentage", "The number of failed login attempts"],
    "answer": 1,
    "explanation": "False Acceptance Rate (FAR / Type II Error) is the frequency at which an unauthorized imposter is incorrectly authenticated, representing a severe security vulnerability if high."
  },
  {
    "id": "q29",
    "subject": "IS & Cybersecurity",
    "topic": "IAM - Biometrics",
    "question": "What does the Crossover Error Rate (CER) represent in biometric systems?",
    "options": ["The total number of errors in a year", "The operational equilibrium point where FAR equals FRR, used as the primary accuracy index", "The percentage of false acceptances only", "The time between system audits"],
    "answer": 1,
    "explanation": "CER (Crossover/Equal Error Rate) is the equilibrium point where FAR matches FRR. A lower CER indicates a superior, more accurate biometric system."
  },
  {
    "id": "q30",
    "subject": "IS & Cybersecurity",
    "topic": "Cryptography",
    "question": "What is the key difference between symmetric and asymmetric encryption in terms of key usage?",
    "options": ["Symmetric uses a single shared key; asymmetric uses mathematically linked public/private key pairs", "Symmetric uses public/private pairs; asymmetric uses a single key", "They use identical key structures", "Asymmetric does not use keys at all"],
    "answer": 0,
    "explanation": "Symmetric encryption uses a single shared secret key for both encryption and decryption. Asymmetric encryption uses mathematically linked public and private key pairs."
  },
  {
    "id": "q31",
    "subject": "IS & Cybersecurity",
    "topic": "Cryptography",
    "question": "Which encryption type is faster and better suited for bulk data payloads?",
    "options": ["Asymmetric encryption", "Symmetric encryption", "Both are equally fast", "Neither is suited for bulk data"],
    "answer": 1,
    "explanation": "Symmetric encryption is highly optimized and hardware-accelerated, executing fast for bulk data payloads, while asymmetric encryption is computationally intensive and slower."
  },
  {
    "id": "q32",
    "subject": "IS & Cybersecurity",
    "topic": "Cryptography",
    "question": "For N users, how many total keys are required for symmetric encryption to allow secure pairwise communication?",
    "options": ["N", "2N", "N(N-1)/2", "N^2"],
    "answer": 2,
    "explanation": "Symmetric encryption has poor key management scaling: total keys required = N(N-1)/2, while asymmetric only requires 2N (one public-private pair per user)."
  },
  {
    "id": "q33",
    "subject": "IS & Cybersecurity",
    "topic": "Cryptography",
    "question": "Which of the following is an asymmetric encryption algorithm?",
    "options": ["AES", "ChaCha20", "RSA", "3DES"],
    "answer": 2,
    "explanation": "RSA is an asymmetric encryption algorithm (along with ECC and Diffie-Hellman). AES, ChaCha20, and 3DES are symmetric encryption algorithms."
  },
  {
    "id": "q34",
    "subject": "IS & Cybersecurity",
    "topic": "Cryptography - Hashing",
    "question": "What is a key property of cryptographic hashing functions?",
    "options": ["They are reversible to retrieve the original input", "They are deterministic and one-way, producing a fixed-length output that cannot be reverse-engineered", "They always produce variable-length output", "They require a private key"],
    "answer": 1,
    "explanation": "Hashing converts arbitrary-length input into a fixed-length output via a one-way function. It is deterministic (same input → same output) but cannot be reverse-engineered."
  },
  {
    "id": "q35",
    "subject": "IS & Cybersecurity",
    "topic": "Cryptography - Hashing",
    "question": "What is the purpose of password salting?",
    "options": ["To make passwords longer", "To ensure identical passwords yield unique hash outputs, neutralizing precomputed Rainbow Table attacks", "To encrypt the password twice", "To compress the password hash"],
    "answer": 1,
    "explanation": "Password salting appends a cryptographically strong random sequence of bytes to the plaintext password before hashing, ensuring identical passwords yield unique hashes."
  },
  {
    "id": "q36",
    "subject": "IS & Cybersecurity",
    "topic": "Cryptography - Digital Signatures",
    "question": "In digital signature creation, what does the sender encrypt to form the signature?",
    "options": ["The entire message using the receiver's public key", "A cryptographic hash of the message, using the sender's own private key", "The receiver's public key", "A random session key"],
    "answer": 1,
    "explanation": "The sender calculates a hash of the document, then encrypts this hash using their own asymmetric Private Key. This encrypted hash becomes the Digital Signature."
  },
  {
    "id": "q37",
    "subject": "IS & Cybersecurity",
    "topic": "Cryptography - Digital Signatures",
    "question": "What four security properties do digital signatures provide?",
    "options": ["Speed, cost, scalability, durability", "Confidentiality, Integrity, Authentication, Non-Repudiation", "Encryption, decryption, hashing, salting", "Availability, scalability, redundancy, backup"],
    "answer": 1,
    "explanation": "Digital Signatures provide Confidentiality, Integrity, Authentication, and Non-repudiation by combining hashing with asymmetric encryption."
  },
  {
    "id": "q38",
    "subject": "IS & Cybersecurity",
    "topic": "PKI",
    "question": "What role does a Certificate Authority (CA) play in PKI?",
    "options": ["It generates random passwords", "It is a trusted third party that cryptographically binds public keys to identities by signing digital certificates", "It performs penetration testing", "It encrypts all network traffic"],
    "answer": 1,
    "explanation": "A Certificate Authority (CA) is a trusted third party that binds public keys to identities (individuals/domains) by signing X.509 standard digital certificates."
  },
  {
    "id": "q39",
    "subject": "IS & Cybersecurity",
    "topic": "Network Security",
    "question": "What is the primary purpose of network segmentation?",
    "options": ["To increase internet speed", "To divide networks into smaller, isolated subnets, limiting lateral movement after a breach", "To eliminate the need for firewalls", "To reduce the number of IP addresses needed"],
    "answer": 1,
    "explanation": "Network segmentation divides networks into smaller, isolated subnets, limiting lateral movement if an attacker breaches the perimeter."
  },
  {
    "id": "q40",
    "subject": "IS & Cybersecurity",
    "topic": "Network Security - Firewalls",
    "question": "Which firewall type tracks active connection states to ensure incoming traffic matches a valid outbound request?",
    "options": ["Packet Filtering Firewall", "Stateful Inspection Firewall", "Application-Only Firewall", "DNS Firewall"],
    "answer": 1,
    "explanation": "Stateful Inspection firewalls track active connection states, ensuring incoming traffic matches a previously established valid outbound request."
  },
  {
    "id": "q41",
    "subject": "IS & Cybersecurity",
    "topic": "Network Security - Firewalls",
    "question": "Which firewall type analyzes only basic Layer 3 and Layer 4 headers?",
    "options": ["Next-Generation Firewall (NGFW)", "Packet Filtering Firewall", "Stateful Inspection Firewall", "Web Application Firewall"],
    "answer": 1,
    "explanation": "Packet Filtering firewalls analyze basic Layer 3 (IP) and Layer 4 (Port) headers only, without tracking connection state or application context."
  },
  {
    "id": "q42",
    "subject": "IS & Cybersecurity",
    "topic": "Network Security - IDS/IPS",
    "question": "What is the key operational difference between IDS and IPS?",
    "options": ["IDS is inline and blocks traffic; IPS is passive and only alerts", "IDS is a passive monitoring system that alerts; IPS is inline and actively blocks malicious traffic", "They are identical systems", "IDS only works on encrypted traffic"],
    "answer": 1,
    "explanation": "IDS is a passive inspection system connected via TAP/SPAN ports that alerts without disrupting traffic. IPS is inline, actively dropping connections and blocking malicious traffic."
  },
  {
    "id": "q43",
    "subject": "IS & Cybersecurity",
    "topic": "OWASP Top 10 - SQL Injection",
    "question": "What payload value, when injected into a vulnerable query, causes a WHERE clause to always evaluate as true?",
    "options": ["1=2", "1' OR '1'='1", "SELECT * FROM users", "DROP TABLE"],
    "answer": 1,
    "explanation": "The payload 1' OR '1'='1 modifies the logical expression in a vulnerable SQL query to always evaluate as true, bypassing authentication controls."
  },
  {
    "id": "q44",
    "subject": "IS & Cybersecurity",
    "topic": "OWASP Top 10 - SQL Injection",
    "question": "What is the recommended remediation for SQL Injection vulnerabilities?",
    "options": ["Disabling the database entirely", "Using Parameterized Queries (Prepared Statements)", "Encrypting all SQL queries", "Removing all WHERE clauses"],
    "answer": 1,
    "explanation": "Parameterized Queries (Prepared Statements) ensure the database engine treats user input strictly as a literal data parameter, never as executable code."
  },
  {
    "id": "q45",
    "subject": "IS & Cybersecurity",
    "topic": "OWASP Top 10 - XSS",
    "question": "Which type of XSS is permanently stored in a backend database and served to every visitor of a page?",
    "options": ["Reflected XSS", "DOM-Based XSS", "Stored (Persistent) XSS", "Blind XSS"],
    "answer": 2,
    "explanation": "Stored (Persistent) XSS is permanently stored in a backend database (e.g., a comment box) and served to every user who visits the page."
  },
  {
    "id": "q46",
    "subject": "IS & Cybersecurity",
    "topic": "OWASP Top 10 - XSS",
    "question": "Which type of XSS is passed as an immediate parameter in an HTTP request and reflected back in the server's response?",
    "options": ["Stored XSS", "Reflected (Non-Persistent) XSS", "DOM-Based XSS", "Persistent XSS"],
    "answer": 1,
    "explanation": "Reflected (Non-Persistent) XSS is passed as an immediate parameter in an HTTP request payload and reflected back in the server's immediate response."
  },
  {
    "id": "q47",
    "subject": "IS & Cybersecurity",
    "topic": "OWASP Top 10 - XSS",
    "question": "Which type of XSS exists entirely within client-side JavaScript without server involvement?",
    "options": ["Stored XSS", "Reflected XSS", "DOM-Based XSS", "Server-side XSS"],
    "answer": 2,
    "explanation": "DOM-Based XSS exists entirely within client-side JavaScript, which parses user-controlled inputs and unsafely updates the Document Object Model (DOM)."
  },
  {
    "id": "q48",
    "subject": "IS & Cybersecurity",
    "topic": "OWASP Top 10 - XXE",
    "question": "What is the primary mitigation for XML External Entity (XXE) injection vulnerabilities?",
    "options": ["Encrypting the XML data", "Completely disabling DOCTYPE declarations and external entity resolution", "Increasing parser memory limits", "Compressing XML files"],
    "answer": 1,
    "explanation": "The mitigation for XXE is to completely disable DOCTYPE declarations and external entity resolution (DTD processing) across all application XML parsers."
  },
  {
    "id": "q49",
    "subject": "IS & Cybersecurity",
    "topic": "OWASP Top 10 - IDOR",
    "question": "What is Insecure Direct Object Reference (IDOR)?",
    "options": ["A type of malware", "A broken access control flaw where an internal object reference is exposed without proper permission validation", "An encryption weakness", "A network protocol error"],
    "answer": 1,
    "explanation": "IDOR is a subcategory of broken access control occurring when an application exposes a direct reference to an internal object/file ID without validating user permissions."
  },
  {
    "id": "q50",
    "subject": "IS & Cybersecurity",
    "topic": "OWASP Top 10 - IDOR",
    "question": "What is a recommended mitigation against IDOR vulnerabilities?",
    "options": ["Using sequential numeric IDs for easier debugging", "Implementing server-side access control checks and using unpredictable UUIDs", "Removing all authentication", "Disabling logging"],
    "answer": 1,
    "explanation": "Mitigation for IDOR includes implementing robust server-side access control checks for every data record request and using non-sequential, unpredictable UUIDs."
  },
  {
    "id": "q51",
    "subject": "IS & Cybersecurity",
    "topic": "OWASP Top 10 - Insecure Deserialization",
    "question": "What risk does Insecure Deserialization present?",
    "options": ["Slower application performance", "Remote Code Execution (RCE) by manipulating object structures in application memory", "Increased storage costs", "Browser compatibility issues"],
    "answer": 1,
    "explanation": "Insecure Deserialization can lead to Remote Code Execution (RCE) when an application processes untrusted, modified serialized streams provided by an attacker."
  },
  {
    "id": "q52",
    "subject": "IS & Cybersecurity",
    "topic": "Ethical Hacking",
    "question": "What is the first phase in the Ethical Hacking lifecycle?",
    "options": ["Scanning & Enumeration", "Reconnaissance (Information Gathering)", "Gaining Access", "Maintaining Access"],
    "answer": 1,
    "explanation": "Reconnaissance (Information Gathering) is the first phase, involving passive or active OSINT scoping via WHOIS lookup, Shodan indexing, or DNS enumeration."
  },
  {
    "id": "q53",
    "subject": "IS & Cybersecurity",
    "topic": "Ethical Hacking",
    "question": "Which tool is commonly used for the 'Gaining Access (Exploitation)' phase of ethical hacking?",
    "options": ["Nmap", "Nessus", "Metasploit", "WHOIS"],
    "answer": 2,
    "explanation": "Metasploit is a common framework used to actively weaponize discovered software flaws and bypass access boundaries during the Gaining Access phase."
  },
  {
    "id": "q54",
    "subject": "IS & Cybersecurity",
    "topic": "Ethical Hacking",
    "question": "Why do ethical hackers document the 'Clearing Tracks' phase rather than concealing their activity?",
    "options": ["To slow down the engagement", "To demonstrate systemic risks to the client rather than evade detection", "Because it is legally required to leave evidence", "To impress the client with technical jargon"],
    "answer": 1,
    "explanation": "Ethical hackers document the clearing tracks steps rather than concealing them, in order to demonstrate the systemic risks (how a real attacker could evade detection)."
  },
  {
    "id": "q55",
    "subject": "IS & Cybersecurity",
    "topic": "Bug Bounty",
    "question": "What does a Bug Bounty program's Rules of Engagement (RoE) define?",
    "options": ["The salary paid to researchers", "Out-of-scope targets and prohibited attack methodologies", "The programming language used by the application", "The company's marketing strategy"],
    "answer": 1,
    "explanation": "Rules of Engagement (RoE) explicitly define out-of-scope targets (e.g., third-party vendors) and prohibited methodologies (e.g., physical social engineering, volumetric DDoS)."
  },
  {
    "id": "q56",
    "subject": "IS & Cybersecurity",
    "topic": "Bug Bounty",
    "question": "What do Safe Harbor Provisions protect researchers from?",
    "options": ["Financial loss from bug bounty payouts", "Prosecution under anti-hacking legislation, provided they follow program policy limits", "Loss of internet access", "Mandatory NDAs"],
    "answer": 1,
    "explanation": "Safe Harbor Provisions are legal guarantees protecting research personnel from prosecution under anti-hacking legislation (like the US CFAA or Indian IT Act), if they follow the program's limits."
  },
  {
    "id": "q57",
    "subject": "IS & Cybersecurity",
    "topic": "SIEM",
    "question": "What is the primary function of a SIEM platform?",
    "options": ["Encrypting all data at rest", "Aggregating, parsing, and analyzing log files from diverse infrastructure components in real time", "Performing penetration tests automatically", "Managing user passwords"],
    "answer": 1,
    "explanation": "SIEM (Security Information and Event Management) platforms aggregate security data by collecting, parsing, and analyzing log files from diverse infrastructure components in real time."
  },
  {
    "id": "q58",
    "subject": "IS & Cybersecurity",
    "topic": "SIEM",
    "question": "What does Event Correlation accomplish in a SIEM system?",
    "options": ["It deletes old logs automatically", "It links separate data points across different platforms using logic rules to identify suspicious patterns", "It compresses log file sizes", "It backs up the database"],
    "answer": 1,
    "explanation": "Event Correlation links separate data points across platforms using logic rules — e.g., triggering an alert for failed logins followed by a successful login from a different geographic location."
  },
  {
    "id": "q59",
    "subject": "IS & Cybersecurity",
    "topic": "SIEM/SOAR",
    "question": "What does SOAR add to traditional SIEM capabilities?",
    "options": ["Faster hardware processing", "Automated execution of remediation playbooks without requiring human analyst intervention", "Cheaper licensing costs", "Better data visualization only"],
    "answer": 1,
    "explanation": "SOAR (Security Orchestration, Automation, and Response) extends SIEM by automatically executing remediation playbooks, such as isolating a compromised endpoint, without human intervention."
  },
  {
    "id": "q60",
    "subject": "IS & Cybersecurity",
    "topic": "Incident Response",
    "question": "Which framework provides the standardized incident response lifecycle referenced in this material?",
    "options": ["ISO 27001", "NIST SP 800-61 r2", "PCI-DSS", "COBIT"],
    "answer": 1,
    "explanation": "NIST SP 800-61 r2 provides the standardized incident response lifecycle: Preparation, Detection & Analysis, Containment/Eradication/Recovery, and Post-Incident Activity."
  },
  {
    "id": "q61",
    "subject": "IS & Cybersecurity",
    "topic": "Incident Response",
    "question": "What is the purpose of the 'Preparation' phase in the NIST incident response lifecycle?",
    "options": ["Restoring affected systems", "Establishing toolkits, training personnel, and defining response playbooks before an incident occurs", "Removing malware from infected systems", "Documenting lessons learned after an incident"],
    "answer": 1,
    "explanation": "Preparation involves establishing incident response toolkits, training security personnel, implementing defensive controls, and defining response playbooks before any incident occurs."
  },
  {
    "id": "q62",
    "subject": "IS & Cybersecurity",
    "topic": "Incident Response",
    "question": "What is the difference between short-term and long-term containment in incident response?",
    "options": ["There is no difference", "Short-term isolates affected assets immediately; long-term allows business operations to continue while forensics are conducted", "Short-term takes longer than long-term", "Long-term only applies to ransomware"],
    "answer": 1,
    "explanation": "Short-term containment isolates affected assets immediately to stop spread. Long-term containment allows business operations to continue safely while forensic investigation continues."
  },
  {
    "id": "q63",
    "subject": "IS & Cybersecurity",
    "topic": "Digital Forensics",
    "question": "According to the Order of Volatility, which type of evidence should be collected FIRST?",
    "options": ["Non-volatile storage disks (HDD/SSD)", "Remote archival logs", "CPU Registers and Cache memory", "Local Temporary File Systems"],
    "answer": 2,
    "explanation": "The Order of Volatility dictates evidence collection from most volatile to least: CPU Registers/Cache first, then System RAM, then Local Temp Files, then disks, then remote logs."
  },
  {
    "id": "q64",
    "subject": "IS & Cybersecurity",
    "topic": "Digital Forensics",
    "question": "What is Chain of Custody documentation used for?",
    "options": ["Tracking software licenses", "A chronological log documenting everyone who collected, accessed, transferred, or analyzed evidence", "Managing user passwords", "Recording network bandwidth usage"],
    "answer": 1,
    "explanation": "Chain of Custody Documentation is a chronological log of everyone who handled evidence. Gaps in this documentation can invalidate evidence in court."
  },
  {
    "id": "q65",
    "subject": "IS & Cybersecurity",
    "topic": "Digital Forensics",
    "question": "Why do forensic analysts use hardware write-blockers when examining evidence?",
    "options": ["To speed up data transfer", "To create a bit-stream forensic copy without altering the original media", "To encrypt the evidence", "To delete unnecessary files"],
    "answer": 1,
    "explanation": "Analysts never examine live evidence directly; they use write-blockers to create an unaltered bit-stream forensic copy, with cryptographic hashes proving the image remains unmodified."
  },
  {
    "id": "q66",
    "subject": "IS & Cybersecurity",
    "topic": "Cloud Security",
    "question": "In the IaaS shared responsibility model, what does the cloud provider manage?",
    "options": ["Application code and data", "Underlying physical infrastructure, hypervisors, and networking hardware", "User identities", "Database runtimes"],
    "answer": 1,
    "explanation": "In IaaS, the provider manages the underlying physical infrastructure, hypervisors, and networking hardware. The customer manages the OS, applications, identities, and data."
  },
  {
    "id": "q67",
    "subject": "IS & Cybersecurity",
    "topic": "Cloud Security",
    "question": "In the PaaS shared responsibility model, what is the customer typically responsible for?",
    "options": ["Physical hardware and hypervisors", "Operating system patching", "Application code, integration configurations, and data permissions", "Network cabling"],
    "answer": 2,
    "explanation": "In PaaS, the provider manages the physical layers, hypervisors, OS, and database runtimes, while the customer manages application code, integration configurations, and data permissions."
  },
  {
    "id": "q68",
    "subject": "IS & Cybersecurity",
    "topic": "Cloud Security",
    "question": "Which tool category is used to enforce visibility and access controls specifically for cloud applications (CASB)?",
    "options": ["Cloud Access Security Broker", "Cross-platform Authentication Bridge", "Certificate Authority Security Broker", "Cloud Application Storage Backup"],
    "answer": 0,
    "explanation": "CASB (Cloud Access Security Broker) platforms help organizations maintain visibility and enforce access controls over cloud application usage."
  },
  {
    "id": "q69",
    "subject": "IS & Cybersecurity",
    "topic": "Banking Security",
    "question": "What does the SWIFT Customer Security Programme (CSP) mandate?",
    "options": ["Public access to SWIFT infrastructure", "Strict isolation of local SWIFT infrastructure, MFA for terminal access, and HSM for transaction signing keys", "Elimination of all firewalls", "Open API access for third parties"],
    "answer": 1,
    "explanation": "SWIFT CSP mandates strict isolation of local SWIFT infrastructure, dedicated jump-hosts, MFA for terminal access, deep packet inspection firewalls, and HSMs for signing keys."
  },
  {
    "id": "q70",
    "subject": "IS & Cybersecurity",
    "topic": "Banking Security",
    "question": "What is 'Separation of Duties (SoD)' in Core Banking System controls?",
    "options": ["Splitting IT staff into multiple shifts", "Absolute separation between transaction originators and checkers to prevent fraud", "Dividing the database into multiple servers", "Assigning different passwords to each employee"],
    "answer": 1,
    "explanation": "Separation of Duties (SoD) enforces absolute separation between transaction originators and checkers, ensuring no single individual can both create and approve a fraudulent transaction."
  },
  {
    "id": "q71",
    "subject": "IS & Cybersecurity",
    "topic": "RBI Regulations",
    "question": "Within how many hours must banks report a major cyber security breach to the RBI?",
    "options": ["2 hours", "6 hours", "24 hours", "72 hours"],
    "answer": 1,
    "explanation": "Banks must report any major cyber security breach or fraud incident to the RBI within 6 hours of discovery using standardized reporting formats."
  },
  {
    "id": "q72",
    "subject": "IS & Cybersecurity",
    "topic": "RBI Regulations",
    "question": "What does the RBI's Cyber Security Operation Center (C-SOC) mandate require?",
    "options": ["Monitoring only during business hours", "Continuous 24/7/365 monitoring of the bank's entire network environment", "Monthly security audits only", "Annual penetration testing only"],
    "answer": 1,
    "explanation": "RBI mandates continuous, 24/7/365 monitoring of the bank's entire network environment through a dedicated Cyber Security Operation Center (C-SOC)."
  },
  {
    "id": "q73",
    "subject": "IS & Cybersecurity",
    "topic": "RBI Regulations",
    "question": "Who must approve a bank's cyber security policy according to RBI guidelines?",
    "options": ["The IT manager only", "The Board of Directors", "The local police", "The customer service team"],
    "answer": 1,
    "explanation": "Banks must maintain an independent cyber security governance policy approved directly by the Board of Directors, detailing risk tolerances and mitigation strategies."
  },
  {
    "id": "q74",
    "subject": "IS & Cybersecurity",
    "topic": "IT Act 2000",
    "question": "Which section of the IT Act 2000 establishes corporate liability for data breaches due to negligent security practices?",
    "options": ["Section 43", "Section 43A", "Section 65", "Section 66"],
    "answer": 1,
    "explanation": "Section 43A establishes corporate liability — if a body corporate is negligent in implementing reasonable security practices, resulting in loss/gain, they are liable for damages."
  },
  {
    "id": "q75",
    "subject": "IS & Cybersecurity",
    "topic": "IT Act 2000",
    "question": "Which section of the IT Act 2000 addresses Punishment for Identity Theft?",
    "options": ["Section 66", "Section 66C", "Section 66D", "Section 66F"],
    "answer": 1,
    "explanation": "Section 66C provides criminal penalties for dishonestly or fraudulently using the electronic signature, password, or unique identification feature of another person."
  },
  {
    "id": "q76",
    "subject": "IS & Cybersecurity",
    "topic": "IT Act 2000",
    "question": "Which section of the IT Act 2000 targets online impersonation fraud, including phishing and vishing?",
    "options": ["Section 65", "Section 66C", "Section 66D", "Section 70B"],
    "answer": 2,
    "explanation": "Section 66D targets online impersonation fraud, including phishing scams and vishing operations that deceive individuals using communication devices."
  },
  {
    "id": "q77",
    "subject": "IS & Cybersecurity",
    "topic": "IT Act 2000",
    "question": "Which section addresses Cyber Terrorism and is punishable by life imprisonment?",
    "options": ["Section 65", "Section 66", "Section 66D", "Section 66F"],
    "answer": 3,
    "explanation": "Section 66F addresses acts threatening India's unity, integrity, security, or sovereignty, or infiltrating critical defense networks, punishable by imprisonment for life."
  },
  {
    "id": "q78",
    "subject": "IS & Cybersecurity",
    "topic": "IT Act 2000",
    "question": "Which section of the IT Act designates CERT-In as the national agency for cyber security incident response?",
    "options": ["Section 43A", "Section 65", "Section 70B", "Section 66F"],
    "answer": 2,
    "explanation": "Under Section 70B of the IT Act, CERT-In is designated as the national agency for cyber security incident response in India."
  },
  {
    "id": "q79",
    "subject": "IS & Cybersecurity",
    "topic": "IT Act 2000",
    "question": "Which section imposes criminal penalties for intentionally altering or concealing computer source code required to be maintained by law?",
    "options": ["Section 43", "Section 65", "Section 66", "Section 66C"],
    "answer": 1,
    "explanation": "Section 65 (Tampering with Computer Source Documents) imposes criminal penalties for intentionally destroying, altering, or concealing computer source code required by law."
  },
  {
    "id": "q80",
    "subject": "IS & Cybersecurity",
    "topic": "Case Studies",
    "question": "In the Cosmos Bank Cyber Heist (2018), how did attackers manipulate the ATM withdrawal process?",
    "options": ["By cracking the database encryption", "By disconnecting the ATM switch from the Core Banking System and installing malware that auto-approved withdrawals", "By exploiting a DNS vulnerability", "By using a phishing email to the CEO"],
    "answer": 1,
    "explanation": "Attackers installed malware on the central ATM switch server, disconnected it from the Core Banking System, creating an isolated loop where malware auto-approved unauthorized withdrawals."
  },
  {
    "id": "q81",
    "subject": "IS & Cybersecurity",
    "topic": "Case Studies",
    "question": "Approximately how much was stolen in the Cosmos Bank Cyber Heist (2018)?",
    "options": ["₹94 lakh", "₹94 crore (~$13.5 million)", "₹9.4 crore", "₹940 crore"],
    "answer": 1,
    "explanation": "Hackers stole approximately ₹94 crore (about $13.5 million) from Cosmos Bank through a coordinated malware attack on its transaction processing systems."
  },
  {
    "id": "q82",
    "subject": "IS & Cybersecurity",
    "topic": "Case Studies",
    "question": "What was the key lesson learned from the Cosmos Bank heist?",
    "options": ["Banks should avoid using ATMs", "Strict logical isolation and end-to-end cryptographic verification between ATM switches and core banking is critical", "Banks should not use the SWIFT network", "ATMs should be replaced with mobile banking"],
    "answer": 1,
    "explanation": "The heist highlighted the critical need for strict logical isolation of core payment switches and end-to-end cryptographic verification of ATM-to-core-banking communications."
  },
  {
    "id": "q83",
    "subject": "IS & Cybersecurity",
    "topic": "Case Studies",
    "question": "How much did attackers successfully steal in the Bangladesh Bank SWIFT exploitation (2016)?",
    "options": ["$1 billion (the full attempted amount)", "$81 million", "$13.5 million", "$500 million"],
    "answer": 1,
    "explanation": "Although attackers attempted to steal nearly $1 billion, they successfully stole $81 million from Bangladesh Bank's account at the Federal Reserve Bank of New York."
  },
  {
    "id": "q84",
    "subject": "IS & Cybersecurity",
    "topic": "Case Studies",
    "question": "What malware/RAT was used in the Bangladesh Bank SWIFT attack to capture credentials?",
    "options": ["WannaCry", "Evicls (a custom RAT)", "Stuxnet", "NotPetya"],
    "answer": 1,
    "explanation": "Attackers used a custom Remote Access Trojan (RAT) called Evicls to compromise the bank's network and capture SWIFT terminal credentials."
  },
  {
    "id": "q85",
    "subject": "IS & Cybersecurity",
    "topic": "Case Studies",
    "question": "What major industry initiative resulted from the Bangladesh Bank SWIFT incident?",
    "options": ["The creation of CERT-In", "The SWIFT Customer Security Programme (CSP)", "The IT Act 2000 amendment", "The NIST CSF framework"],
    "answer": 1,
    "explanation": "The Bangladesh Bank incident led directly to the creation of the SWIFT Customer Security Programme (CSP), emphasizing endpoint security at member banks."
  },
  {
    "id": "q86",
    "subject": "IS & Cybersecurity",
    "topic": "InfoSec Fundamentals",
    "question": "Which mitigation technique addresses Integrity breaches like man-in-the-middle data alterations?",
    "options": ["Load balancers", "Cryptographic hashing algorithms (SHA-256) and digital signatures", "RAID configurations", "Firewalls only"],
    "answer": 1,
    "explanation": "Integrity, which assures data remains accurate and unaltered, is mitigated via cryptographic hashing algorithms (SHA-256) and digital signatures."
  },
  {
    "id": "q87",
    "subject": "IS & Cybersecurity",
    "topic": "Social Engineering",
    "question": "What is a Secure Email Gateway (SEG) used for in social engineering mitigation?",
    "options": ["Sending phishing simulations only", "Sandboxing to detonate links and document payloads before delivery to users", "Encrypting all outbound email", "Filtering only spam content"],
    "answer": 1,
    "explanation": "Secure Email Gateways (SEGs) with sandboxing capabilities detonate links and inbound document payloads in a safe environment before delivery to the actual user."
  },
  {
    "id": "q88",
    "subject": "IS & Cybersecurity",
    "topic": "Malware",
    "question": "What is the defining characteristic of a Trojan Horse?",
    "options": ["It self-replicates across networks", "It masquerades as legitimate software while performing malicious actions once executed", "It only affects mobile devices", "It cannot be detected by antivirus software"],
    "answer": 1,
    "explanation": "A Trojan Horse masquerades as legitimate, helpful software. Once executed under false pretenses, it unpacks malicious components like RATs."
  },
  {
    "id": "q89",
    "subject": "IS & Cybersecurity",
    "topic": "IAM",
    "question": "Which mechanisms are used for Authorization (AuthZ) according to this material?",
    "options": ["Passwords and tokens", "RBAC, ABAC, and Access Control Lists (ACLs)", "Biometrics only", "OTP codes"],
    "answer": 1,
    "explanation": "Authorization mechanisms include Role-Based Access Control (RBAC), Attribute-Based Access Control (ABAC), and Access Control Lists (ACLs)."
  },
  {
    "id": "q90",
    "subject": "IS & Cybersecurity",
    "topic": "Cryptography",
    "question": "Which hashing algorithms are explicitly noted as deprecated in this material?",
    "options": ["SHA-256 and SHA-3", "MD5 and SHA-1", "AES and RSA", "ECC and Diffie-Hellman"],
    "answer": 1,
    "explanation": "MD5 and SHA-1 are explicitly noted as deprecated hashing algorithms, while SHA-256 and SHA-3 remain common, secure algorithms."
  },
  {
    "id": "q91",
    "subject": "IS & Cybersecurity",
    "topic": "Network Security",
    "question": "What does a DMZ accomplish by exposing web, DNS, and mail servers to the internet?",
    "options": ["It eliminates the need for any firewall", "It isolates public-facing services from the internal corporate network, protecting internal databases", "It speeds up internet connectivity", "It removes the need for authentication"],
    "answer": 1,
    "explanation": "A DMZ isolates public-facing services (web, DNS, mail) from the internal corporate network, adding an extra layer of protection for internal databases and directories."
  },
  {
    "id": "q92",
    "subject": "IS & Cybersecurity",
    "topic": "Network Security - NGFW",
    "question": "What capability distinguishes a Next-Generation Firewall (NGFW) from older firewall types?",
    "options": ["It only filters by port number", "Deep packet inspection, application-level (Layer 7) awareness, and inline threat intelligence", "It cannot inspect encrypted traffic at all", "It works only on wireless networks"],
    "answer": 1,
    "explanation": "NGFWs provide deep packet inspection, application-level awareness (Layer 7 tracking), and inline threat intelligence integration, beyond basic packet filtering or stateful inspection."
  },
  {
    "id": "q93",
    "subject": "IS & Cybersecurity",
    "topic": "Incident Response",
    "question": "What activity occurs during the 'Post-Incident Activity (Lessons Learned)' phase?",
    "options": ["Isolating affected assets", "Documenting root cause, analyzing team performance, and updating defensive playbooks", "Removing malware from systems", "Detecting indicators of compromise"],
    "answer": 1,
    "explanation": "Post-Incident Activity involves documenting the root cause, analyzing team performance, and updating defensive playbooks to prevent similar breaches in the future."
  },
  {
    "id": "q94",
    "subject": "IS & Cybersecurity",
    "topic": "Cloud Security",
    "question": "In the SaaS shared responsibility model, what does the provider manage?",
    "options": ["Only the hardware layer", "Nearly the entire stack, from hardware to the application layer", "Only the customer's data", "Nothing; the customer manages everything"],
    "answer": 1,
    "explanation": "In SaaS, the provider manages nearly the entire stack, from hardware to the application layer, while the customer's responsibility narrows mainly to data and access management."
  },
  {
    "id": "q95",
    "subject": "IS & Cybersecurity",
    "topic": "OWASP Top 10",
    "question": "What does OWASP stand for?",
    "options": ["Online Web Application Security Project", "Open Web Application Security Project", "Organized Web Attack Surface Project", "Open Web Authentication Security Protocol"],
    "answer": 1,
    "explanation": "OWASP stands for the Open Web Application Security Project, which provides a consensus framework on critical web application security risks (the OWASP Top 10)."
  },
  {
    "id": "q96",
    "subject": "IS & Cybersecurity",
    "topic": "Banking Security",
    "question": "What does HSM stand for in the context of SWIFT transaction signing?",
    "options": ["Hardware Security Module", "High Security Mainframe", "Host Security Mechanism", "Hybrid Storage Manager"],
    "answer": 0,
    "explanation": "HSM (Hardware Security Module) is used to secure transaction signing keys, as mandated by the SWIFT Customer Security Programme."
  },
  {
    "id": "q97",
    "subject": "IS & Cybersecurity",
    "topic": "Digital Forensics",
    "question": "Why are cryptographic hashes calculated before and after forensic analysis on an imaged drive?",
    "options": ["To compress the image for storage", "To prove the forensic image remains completely unaltered during analysis", "To encrypt the evidence permanently", "To speed up the imaging process"],
    "answer": 1,
    "explanation": "Cryptographic hashes (e.g., SHA-256) are calculated before and after analysis to prove the forensic image remains completely unaltered, preserving evidentiary integrity."
  },
  {
    "id": "q98",
    "subject": "IS & Cybersecurity",
    "topic": "RBI Regulations",
    "question": "What does RBI's 'IT Architecture & Isolation' requirement demand of banks?",
    "options": ["Single firewall zone for all systems", "Strict isolation between internet-facing web servers and core banking system backends using tiered firewall zones", "Public access to core banking systems", "Elimination of all internet-facing services"],
    "answer": 1,
    "explanation": "RBI demands strict isolation between internet-facing web servers and core banking system backends using tiered firewall zones to prevent direct compromise paths."
  },
  {
    "id": "q99",
    "subject": "IS & Cybersecurity",
    "topic": "IT Act 2000",
    "question": "Under Section 43 of the IT Act 2000, what type of liability is established for unauthorized data access?",
    "options": ["Criminal liability with imprisonment", "Civil liability with mandatory financial compensation", "No liability is established", "Liability only for government entities"],
    "answer": 1,
    "explanation": "Section 43 provides civil liability and mandates financial compensation to affected parties for unauthorized access, downloading, copying, or extracting of data."
  },
  {
    "id": "q100",
    "subject": "IS & Cybersecurity",
    "topic": "Cryptography",
    "question": "What advantage does asymmetric encryption have over symmetric encryption regarding scalability?",
    "options": ["Asymmetric requires fewer total keys (2N) compared to symmetric's N(N-1)/2, offering high scalability across distributed networks", "Asymmetric is always faster for bulk data", "Asymmetric requires no key management at all", "Symmetric scales better at all sizes"],
    "answer": 0,
    "explanation": "Asymmetric encryption offers high scalability across distributed public networks, requiring only 2N total keys compared to symmetric encryption's poor N(N-1)/2 scaling."
  }
]
```
