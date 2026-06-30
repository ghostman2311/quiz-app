# MCQ: Networking & Network Security

```json
[
  {
    "id": "q1",
    "subject": "Networking & Network Security",
    "topic": "Types of Networks",
    "question": "What does LAN stand for?",
    "options": ["Large Area Network", "Local Area Network", "Long Area Network", "Limited Area Network"],
    "answer": 1,
    "explanation": "LAN stands for Local Area Network, covering a small geographic area like a building or campus."
  },
  {
    "id": "q2",
    "subject": "Networking & Network Security",
    "topic": "Types of Networks",
    "question": "Which network type spans large geographic areas such as cities, states, or countries?",
    "options": ["LAN", "PAN", "MAN", "WAN"],
    "answer": 3,
    "explanation": "WAN (Wide Area Network) spans large geographic areas. The internet itself is the largest WAN."
  },
  {
    "id": "q3",
    "subject": "Networking & Network Security",
    "topic": "Types of Networks",
    "question": "NICNET, the network connecting thousands of government offices across India, is an example of which type of network?",
    "options": ["LAN", "MAN", "WAN", "PAN"],
    "answer": 2,
    "explanation": "NICNET operated by NIC is a Wide Area Network (WAN) connecting government offices across India."
  },
  {
    "id": "q4",
    "subject": "Networking & Network Security",
    "topic": "Types of Networks",
    "question": "A Bluetooth connection between a phone and earphones is an example of which network type?",
    "options": ["LAN", "WAN", "MAN", "PAN"],
    "answer": 3,
    "explanation": "PAN (Personal Area Network) covers a very short range, typically within a few meters around a person, such as Bluetooth connections."
  },
  {
    "id": "q5",
    "subject": "Networking & Network Security",
    "topic": "Types of Networks",
    "question": "Which network type is larger than a LAN but smaller than a WAN?",
    "options": ["PAN", "MAN", "VPN", "WLAN"],
    "answer": 1,
    "explanation": "MAN (Metropolitan Area Network) covers a city or metropolitan area, making it larger than a LAN but smaller than a WAN."
  },
  {
    "id": "q6",
    "subject": "Networking & Network Security",
    "topic": "Network Topologies",
    "question": "In which topology do all devices connect to a central switch or hub?",
    "options": ["Bus", "Ring", "Mesh", "Star"],
    "answer": 3,
    "explanation": "In a Star topology, all devices connect to a central switch or hub. Easy to manage, but if the central switch fails, the entire network goes down."
  },
  {
    "id": "q7",
    "subject": "Networking & Network Security",
    "topic": "Network Topologies",
    "question": "Which topology uses a single shared backbone cable for all devices?",
    "options": ["Star", "Bus", "Ring", "Mesh"],
    "answer": 1,
    "explanation": "In Bus topology, all devices share a single cable (backbone). Simple and cheap but a break in the backbone brings down the whole network."
  },
  {
    "id": "q8",
    "subject": "Networking & Network Security",
    "topic": "Network Topologies",
    "question": "Which topology provides the highest fault tolerance by connecting every device to every other device?",
    "options": ["Star", "Bus", "Ring", "Mesh"],
    "answer": 3,
    "explanation": "In Mesh topology, each device connects to every other device, making it highly fault-tolerant and reliable, though expensive."
  },
  {
    "id": "q9",
    "subject": "Networking & Network Security",
    "topic": "Network Topologies",
    "question": "In Ring topology, data travels in which manner?",
    "options": ["Broadcast to all nodes", "One direction only", "Both directions simultaneously", "Randomly"],
    "answer": 1,
    "explanation": "In Ring topology, each device connects to exactly two others and data travels in one direction."
  },
  {
    "id": "q10",
    "subject": "Networking & Network Security",
    "topic": "Network Topologies",
    "question": "A combination of two or more topologies is called a _____ topology.",
    "options": ["Mesh", "Star-Bus", "Hybrid", "Extended"],
    "answer": 2,
    "explanation": "Hybrid topology is a combination of two or more topologies (e.g., Star-Bus). It is flexible and scalable but complex to design."
  },
  {
    "id": "q11",
    "subject": "Networking & Network Security",
    "topic": "Network Devices",
    "question": "What is the unique hardware address embedded in a NIC called?",
    "options": ["IP Address", "MAC Address", "Port Number", "Gateway Address"],
    "answer": 1,
    "explanation": "Every device on a network has a unique MAC (Media Access Control) address embedded in its NIC. It is a 48-bit address written in hexadecimal."
  },
  {
    "id": "q12",
    "subject": "Networking & Network Security",
    "topic": "Network Devices",
    "question": "A hub operates at which layer of the OSI model?",
    "options": ["Layer 2 – Data Link", "Layer 3 – Network", "Layer 1 – Physical", "Layer 4 – Transport"],
    "answer": 2,
    "explanation": "A hub operates at Layer 1 (Physical Layer) of the OSI model and broadcasts data to all ports."
  },
  {
    "id": "q13",
    "subject": "Networking & Network Security",
    "topic": "Network Devices",
    "question": "A switch operates at which layer of the OSI model?",
    "options": ["Layer 1 – Physical", "Layer 2 – Data Link", "Layer 3 – Network", "Layer 4 – Transport"],
    "answer": 1,
    "explanation": "Switches operate at Layer 2 (Data Link Layer) and use MAC addresses to forward data only to the intended recipient port."
  },
  {
    "id": "q14",
    "subject": "Networking & Network Security",
    "topic": "Network Devices",
    "question": "Which device connects different networks and routes data packets using IP addresses?",
    "options": ["Switch", "Hub", "Router", "Modem"],
    "answer": 2,
    "explanation": "A router connects different networks and routes data packets between them using IP addresses at Layer 3 (Network Layer)."
  },
  {
    "id": "q15",
    "subject": "Networking & Network Security",
    "topic": "Network Devices",
    "question": "What does a modem do?",
    "options": ["Filters network traffic", "Converts digital data to transmission signals and vice versa", "Assigns IP addresses", "Extends Wi-Fi range"],
    "answer": 1,
    "explanation": "A modem (Modulator-Demodulator) converts digital data from a computer into signals suitable for transmission over telephone/cable lines, and vice versa."
  },
  {
    "id": "q16",
    "subject": "Networking & Network Security",
    "topic": "Network Devices",
    "question": "Which device is the primary line of defense for any network by monitoring and filtering traffic?",
    "options": ["Router", "Switch", "Firewall", "Access Point"],
    "answer": 2,
    "explanation": "A firewall monitors incoming and outgoing network traffic and decides whether to allow or block specific traffic based on security rules. It is the primary line of defense."
  },
  {
    "id": "q17",
    "subject": "Networking & Network Security",
    "topic": "Network Devices",
    "question": "Which device extends a wired network to allow Wi-Fi devices to connect?",
    "options": ["Switch", "Router", "Modem", "Access Point"],
    "answer": 3,
    "explanation": "A wireless Access Point (AP) extends a wired network to allow Wi-Fi devices to connect. Enterprise APs support WPA2-Enterprise with 802.1X authentication."
  },
  {
    "id": "q18",
    "subject": "Networking & Network Security",
    "topic": "OSI Model",
    "question": "How many layers does the OSI model have?",
    "options": ["4", "5", "6", "7"],
    "answer": 3,
    "explanation": "The OSI model has 7 distinct layers: Physical, Data Link, Network, Transport, Session, Presentation, and Application."
  },
  {
    "id": "q19",
    "subject": "Networking & Network Security",
    "topic": "OSI Model",
    "question": "Which OSI layer is responsible for end-to-end communication and error recovery?",
    "options": ["Network Layer", "Data Link Layer", "Transport Layer", "Session Layer"],
    "answer": 2,
    "explanation": "Layer 4 – Transport Layer provides end-to-end communication, error recovery, and flow control. TCP ensures reliable delivery; UDP is faster but unreliable."
  },
  {
    "id": "q20",
    "subject": "Networking & Network Security",
    "topic": "OSI Model",
    "question": "TLS encryption operates at which OSI layer?",
    "options": ["Application Layer", "Presentation Layer", "Session Layer", "Transport Layer"],
    "answer": 1,
    "explanation": "TLS (SSL/TLS) operates at Layer 6 – Presentation Layer, which handles data format translation, encryption/decryption, and compression."
  },
  {
    "id": "q21",
    "subject": "Networking & Network Security",
    "topic": "OSI Model",
    "question": "Which OSI layer handles logical addressing (IP) and routing of packets?",
    "options": ["Data Link Layer", "Transport Layer", "Network Layer", "Physical Layer"],
    "answer": 2,
    "explanation": "Layer 3 – Network Layer handles logical addressing (IP) and routing of packets. Protocols include IP, ICMP, OSPF, BGP, and ARP."
  },
  {
    "id": "q22",
    "subject": "Networking & Network Security",
    "topic": "OSI Model",
    "question": "The Application Layer of the OSI model includes which of the following protocols?",
    "options": ["TCP, UDP", "IP, ICMP", "HTTP, FTP, SMTP, DNS", "Ethernet, Wi-Fi"],
    "answer": 2,
    "explanation": "Layer 7 – Application Layer provides network services directly to user applications using protocols like HTTP, FTP, SMTP, DNS, and SNMP."
  },
  {
    "id": "q23",
    "subject": "Networking & Network Security",
    "topic": "OSI Model",
    "question": "Which OSI layer establishes, manages, and terminates sessions between applications?",
    "options": ["Transport Layer", "Presentation Layer", "Session Layer", "Network Layer"],
    "answer": 2,
    "explanation": "Layer 5 – Session Layer establishes, manages, and terminates sessions between applications. Example: maintaining a video conference session."
  },
  {
    "id": "q24",
    "subject": "Networking & Network Security",
    "topic": "IP Addressing",
    "question": "How many bits does an IPv4 address contain?",
    "options": ["16", "32", "64", "128"],
    "answer": 1,
    "explanation": "An IPv4 address is a 32-bit numerical address written in dotted-decimal notation (e.g., 192.168.1.1)."
  },
  {
    "id": "q25",
    "subject": "Networking & Network Security",
    "topic": "IP Addressing",
    "question": "Which IP address range belongs to Class A?",
    "options": ["128.0.0.0 – 191.255.255.255", "192.0.0.0 – 223.255.255.255", "1.0.0.0 – 126.255.255.255", "224.0.0.0 – 239.255.255.255"],
    "answer": 2,
    "explanation": "Class A addresses range from 1.0.0.0 to 126.255.255.255, supporting a large number of hosts per network."
  },
  {
    "id": "q26",
    "subject": "Networking & Network Security",
    "topic": "IP Addressing",
    "question": "Which IPv4 address range is designated for private (non-routable) networks in Class C?",
    "options": ["10.0.0.0/8", "172.16.0.0/12", "192.168.0.0/16", "169.254.0.0/16"],
    "answer": 2,
    "explanation": "192.168.0.0/16 is the private address range for Class C networks, used widely in home and office LANs."
  },
  {
    "id": "q27",
    "subject": "Networking & Network Security",
    "topic": "IP Addressing",
    "question": "How many bits does an IPv6 address contain?",
    "options": ["32", "64", "96", "128"],
    "answer": 3,
    "explanation": "IPv6 uses 128-bit addresses, written in hexadecimal separated by colons, vastly expanding the address space compared to IPv4."
  },
  {
    "id": "q28",
    "subject": "Networking & Network Security",
    "topic": "Protocols",
    "question": "Which protocol is responsible for automatically assigning IP addresses to devices on a network?",
    "options": ["DNS", "FTP", "DHCP", "SMTP"],
    "answer": 2,
    "explanation": "DHCP (Dynamic Host Configuration Protocol) automatically assigns IP addresses, subnet masks, default gateways, and DNS servers to devices."
  },
  {
    "id": "q29",
    "subject": "Networking & Network Security",
    "topic": "Protocols",
    "question": "Which protocol translates domain names (like www.nic.in) into IP addresses?",
    "options": ["DHCP", "ARP", "DNS", "SNMP"],
    "answer": 2,
    "explanation": "DNS (Domain Name System) is the internet's phone book, translating human-readable domain names into machine-readable IP addresses."
  },
  {
    "id": "q30",
    "subject": "Networking & Network Security",
    "topic": "Protocols",
    "question": "Which protocol provides reliable, connection-oriented communication?",
    "options": ["UDP", "ICMP", "ARP", "TCP"],
    "answer": 3,
    "explanation": "TCP (Transmission Control Protocol) provides reliable, ordered, and error-checked delivery of data between applications using connection-oriented communication."
  },
  {
    "id": "q31",
    "subject": "Networking & Network Security",
    "topic": "Protocols",
    "question": "Which protocol is faster but unreliable, used for video streaming or DNS queries?",
    "options": ["TCP", "UDP", "FTP", "SSH"],
    "answer": 1,
    "explanation": "UDP (User Datagram Protocol) is connectionless and faster than TCP but does not guarantee delivery. It is used for video streaming, DNS, and VoIP."
  },
  {
    "id": "q32",
    "subject": "Networking & Network Security",
    "topic": "Protocols",
    "question": "Which protocol is used to securely transfer files and remote login to servers?",
    "options": ["FTP", "Telnet", "HTTP", "SSH"],
    "answer": 3,
    "explanation": "SSH (Secure Shell) provides encrypted remote login and file transfer, replacing insecure protocols like Telnet and FTP."
  },
  {
    "id": "q33",
    "subject": "Networking & Network Security",
    "topic": "Protocols",
    "question": "ARP (Address Resolution Protocol) is used to resolve which type of address mapping?",
    "options": ["Domain name to IP", "IP to MAC address", "MAC to IP address", "Port to IP address"],
    "answer": 1,
    "explanation": "ARP resolves a known IP address to a corresponding MAC (hardware) address within a local network segment."
  },
  {
    "id": "q34",
    "subject": "Networking & Network Security",
    "topic": "Port Numbers",
    "question": "Which port number is used by HTTPS?",
    "options": ["80", "21", "25", "443"],
    "answer": 3,
    "explanation": "HTTPS (HTTP Secure) uses port 443. Standard HTTP uses port 80."
  },
  {
    "id": "q35",
    "subject": "Networking & Network Security",
    "topic": "Port Numbers",
    "question": "Which port does SSH use by default?",
    "options": ["21", "22", "23", "25"],
    "answer": 1,
    "explanation": "SSH uses port 22 by default for secure remote login and file transfer."
  },
  {
    "id": "q36",
    "subject": "Networking & Network Security",
    "topic": "Port Numbers",
    "question": "Which port is associated with DNS?",
    "options": ["25", "53", "80", "110"],
    "answer": 1,
    "explanation": "DNS (Domain Name System) uses port 53 for both UDP (queries) and TCP (zone transfers)."
  },
  {
    "id": "q37",
    "subject": "Networking & Network Security",
    "topic": "Port Numbers",
    "question": "Which port does RDP (Remote Desktop Protocol) use?",
    "options": ["3306", "3389", "5432", "8080"],
    "answer": 1,
    "explanation": "RDP (Remote Desktop Protocol) uses port 3389 to provide graphical remote desktop access to Windows systems."
  },
  {
    "id": "q38",
    "subject": "Networking & Network Security",
    "topic": "Port Numbers",
    "question": "Which port is used by SMTP for email transmission?",
    "options": ["25", "110", "143", "993"],
    "answer": 0,
    "explanation": "SMTP (Simple Mail Transfer Protocol) uses port 25 for sending emails between mail servers."
  },
  {
    "id": "q39",
    "subject": "Networking & Network Security",
    "topic": "Network Security",
    "question": "What type of attack overwhelms a target system with excessive traffic to make it unavailable?",
    "options": ["Man-in-the-Middle", "SQL Injection", "DDoS", "Phishing"],
    "answer": 2,
    "explanation": "A DDoS (Distributed Denial of Service) attack overwhelms a target with traffic from many sources, making it unavailable to legitimate users."
  },
  {
    "id": "q40",
    "subject": "Networking & Network Security",
    "topic": "Network Security",
    "question": "Which attack involves an attacker secretly intercepting and possibly altering communications between two parties?",
    "options": ["DoS Attack", "Man-in-the-Middle (MitM)", "Phishing", "Brute Force"],
    "answer": 1,
    "explanation": "A Man-in-the-Middle (MitM) attack intercepts communications between two parties without their knowledge, allowing the attacker to eavesdrop or alter data."
  },
  {
    "id": "q41",
    "subject": "Networking & Network Security",
    "topic": "Network Security",
    "question": "ARP Spoofing involves an attacker sending fake ARP messages to associate their MAC address with a legitimate IP address. What is the primary risk?",
    "options": ["Data encryption failure", "Traffic interception (MitM)", "DNS misconfiguration", "Bandwidth throttling"],
    "answer": 1,
    "explanation": "ARP Spoofing allows an attacker to intercept, modify, or stop data in transit (MitM attack) by poisoning the ARP cache of victim devices."
  },
  {
    "id": "q42",
    "subject": "Networking & Network Security",
    "topic": "Network Security",
    "question": "Which attack redirects users to a fake DNS entry to a malicious website?",
    "options": ["ARP Spoofing", "DNS Spoofing / Poisoning", "Port Scanning", "IP Spoofing"],
    "answer": 1,
    "explanation": "DNS Spoofing (DNS Cache Poisoning) injects malicious DNS records to redirect users from legitimate websites to fraudulent ones."
  },
  {
    "id": "q43",
    "subject": "Networking & Network Security",
    "topic": "Network Security",
    "question": "A packet sniffer is used to capture and analyze network traffic. Which of the following is a popular packet analysis tool?",
    "options": ["Nmap", "Wireshark", "Metasploit", "Nessus"],
    "answer": 1,
    "explanation": "Wireshark is a popular GUI-based packet capture and analysis tool used for troubleshooting and detecting suspicious traffic."
  },
  {
    "id": "q44",
    "subject": "Networking & Network Security",
    "topic": "Encryption",
    "question": "Which encryption standard is recommended for protecting sensitive data at rest and in transit?",
    "options": ["DES", "MD5", "AES-256", "RC4"],
    "answer": 2,
    "explanation": "AES-256 (Advanced Encryption Standard with 256-bit key) is the current gold standard for encrypting sensitive data at rest and in transit."
  },
  {
    "id": "q45",
    "subject": "Networking & Network Security",
    "topic": "Encryption",
    "question": "Which protocol provides encrypted web communication?",
    "options": ["HTTP", "FTP", "TLS/HTTPS", "Telnet"],
    "answer": 2,
    "explanation": "TLS (Transport Layer Security) provides encrypted communication over the web, used in HTTPS to protect data in transit."
  },
  {
    "id": "q46",
    "subject": "Networking & Network Security",
    "topic": "Encryption",
    "question": "In asymmetric encryption, which key is used to encrypt data that only the recipient can decrypt?",
    "options": ["Private Key", "Public Key", "Session Key", "Shared Key"],
    "answer": 1,
    "explanation": "In asymmetric encryption, data is encrypted with the recipient's public key, which only the recipient's private key can decrypt."
  },
  {
    "id": "q47",
    "subject": "Networking & Network Security",
    "topic": "Encryption",
    "question": "What is a digital signature used for in network security?",
    "options": ["Encrypting data at rest", "Verifying authenticity and ensuring non-repudiation", "Compressing data for transmission", "Blocking unauthorized access"],
    "answer": 1,
    "explanation": "Digital signatures verify the authenticity of a message and ensure non-repudiation — the sender cannot deny sending the message."
  },
  {
    "id": "q48",
    "subject": "Networking & Network Security",
    "topic": "VPN & Wireless Security",
    "question": "What does VPN stand for?",
    "options": ["Virtual Private Network", "Verified Public Network", "Virtual Proxy Node", "Verified Private Node"],
    "answer": 0,
    "explanation": "VPN stands for Virtual Private Network. It creates an encrypted tunnel over the internet for secure remote access."
  },
  {
    "id": "q49",
    "subject": "Networking & Network Security",
    "topic": "VPN & Wireless Security",
    "question": "Which Wi-Fi security protocol is currently recommended for enterprise networks?",
    "options": ["WEP", "WPA", "WPA2-Enterprise", "Open Authentication"],
    "answer": 2,
    "explanation": "WPA2-Enterprise with 802.1X authentication is the current recommendation for enterprise wireless networks, offering strong per-user authentication."
  },
  {
    "id": "q50",
    "subject": "Networking & Network Security",
    "topic": "VPN & Wireless Security",
    "question": "Which VPN protocol is commonly considered the most secure for site-to-site VPNs?",
    "options": ["PPTP", "L2TP", "IPSec", "SOCKS5"],
    "answer": 2,
    "explanation": "IPSec (Internet Protocol Security) provides strong authentication and encryption and is widely used for site-to-site VPN tunnels."
  },
  {
    "id": "q51",
    "subject": "Networking & Network Security",
    "topic": "Access Control",
    "question": "In which access control model does the resource owner control who can access the resource?",
    "options": ["MAC", "RBAC", "ABAC", "DAC"],
    "answer": 3,
    "explanation": "DAC (Discretionary Access Control) allows the resource owner to control access permissions. Common in operating systems."
  },
  {
    "id": "q52",
    "subject": "Networking & Network Security",
    "topic": "Access Control",
    "question": "Access granted based on a user's role (e.g., Clerk, Officer, Administrator) is called?",
    "options": ["DAC", "MAC", "RBAC", "ABAC"],
    "answer": 2,
    "explanation": "RBAC (Role-Based Access Control) grants access based on user roles. It is the most common model in enterprise applications."
  },
  {
    "id": "q53",
    "subject": "Networking & Network Security",
    "topic": "Access Control",
    "question": "Which access control model is used in high-security government systems with security labels?",
    "options": ["DAC", "MAC", "RBAC", "ABAC"],
    "answer": 1,
    "explanation": "MAC (Mandatory Access Control) is system-enforced based on security labels/classifications and is used in high-security government systems."
  },
  {
    "id": "q54",
    "subject": "Networking & Network Security",
    "topic": "Authentication",
    "question": "Multi-Factor Authentication (MFA) requires which of the following?",
    "options": ["Only a password", "Only a biometric", "Two or more authentication factors", "A hardware key only"],
    "answer": 2,
    "explanation": "MFA requires two or more factors from: something you KNOW (password), something you HAVE (OTP/token), and something you ARE (biometrics)."
  },
  {
    "id": "q55",
    "subject": "Networking & Network Security",
    "topic": "Authentication",
    "question": "A fingerprint or iris scan is categorized as which authentication factor?",
    "options": ["Something you KNOW", "Something you HAVE", "Something you ARE", "Something you DO"],
    "answer": 2,
    "explanation": "Biometrics like fingerprint, iris scan, and facial recognition are categorized as 'Something you ARE' – the third authentication factor."
  },
  {
    "id": "q56",
    "subject": "Networking & Network Security",
    "topic": "Authentication",
    "question": "An OTP (One-Time Password) sent to a mobile phone is which authentication factor?",
    "options": ["Something you KNOW", "Something you HAVE", "Something you ARE", "Something you DO"],
    "answer": 1,
    "explanation": "An OTP sent to a registered mobile device is categorized as 'Something you HAVE' – the second authentication factor."
  },
  {
    "id": "q57",
    "subject": "Networking & Network Security",
    "topic": "Network Segmentation",
    "question": "What is a DMZ (Demilitarized Zone) in network architecture?",
    "options": ["A zone with no internet access", "A segment between the internal network and internet for public-facing servers", "A backup server room", "A type of firewall rule"],
    "answer": 1,
    "explanation": "A DMZ is a network segment between the internal trusted network and the untrusted internet, where public-facing servers (web, mail) are placed."
  },
  {
    "id": "q58",
    "subject": "Networking & Network Security",
    "topic": "Network Segmentation",
    "question": "VLANs are primarily used for which purpose?",
    "options": ["Increasing internet speed", "Logically segmenting a network to isolate traffic", "Assigning IP addresses", "Monitoring network traffic"],
    "answer": 1,
    "explanation": "VLANs (Virtual LANs) logically segment a network into isolated groups, reducing broadcast traffic and improving security."
  },
  {
    "id": "q59",
    "subject": "Networking & Network Security",
    "topic": "Troubleshooting Commands",
    "question": "Which command tests connectivity between two hosts by sending ICMP Echo Request packets?",
    "options": ["tracert", "nslookup", "ping", "netstat"],
    "answer": 2,
    "explanation": "The ping command tests connectivity by sending ICMP Echo Request packets and measuring the round-trip time (RTT)."
  },
  {
    "id": "q60",
    "subject": "Networking & Network Security",
    "topic": "Troubleshooting Commands",
    "question": "Which command maps the path packets take to reach a destination, showing each router hop?",
    "options": ["ping", "tracert / traceroute", "netstat", "arp"],
    "answer": 1,
    "explanation": "tracert (Windows) / traceroute (Linux) maps the path packets take to reach a destination, showing each router hop and its RTT."
  },
  {
    "id": "q61",
    "subject": "Networking & Network Security",
    "topic": "Troubleshooting Commands",
    "question": "Which command displays active network connections and listening ports?",
    "options": ["ping", "ipconfig", "arp", "netstat"],
    "answer": 3,
    "explanation": "netstat (or ss on Linux) displays active network connections, listening ports, routing tables, and interface statistics."
  },
  {
    "id": "q62",
    "subject": "Networking & Network Security",
    "topic": "Troubleshooting Commands",
    "question": "Which command is used to query DNS servers to resolve hostnames to IP addresses?",
    "options": ["arp", "netstat", "nslookup / dig", "ipconfig"],
    "answer": 2,
    "explanation": "nslookup and dig are DNS diagnostic tools that query DNS servers to resolve hostnames to IPs and troubleshoot DNS issues."
  },
  {
    "id": "q63",
    "subject": "Networking & Network Security",
    "topic": "Troubleshooting Commands",
    "question": "The 'arp -a' command is useful for detecting which type of attack?",
    "options": ["DDoS attacks", "SQL Injection", "ARP Spoofing attacks", "Phishing attacks"],
    "answer": 2,
    "explanation": "The arp -a command displays the ARP cache (IP-to-MAC mappings) and is useful for detecting ARP Spoofing attacks."
  },
  {
    "id": "q64",
    "subject": "Networking & Network Security",
    "topic": "Security Policies",
    "question": "The 3-2-1 backup rule means?",
    "options": ["3 passwords, 2 users, 1 admin", "3 copies, 2 different media types, 1 offsite copy", "3 firewalls, 2 switches, 1 router", "3 servers, 2 backups, 1 restore point"],
    "answer": 1,
    "explanation": "The 3-2-1 backup rule means: 3 copies of data, stored on 2 different types of media, with 1 copy stored offsite or offline."
  },
  {
    "id": "q65",
    "subject": "Networking & Network Security",
    "topic": "Security Policies",
    "question": "What does an Acceptable Use Policy (AUP) define?",
    "options": ["Password complexity rules", "What users may and may not do with organizational IT resources", "Backup schedules", "Network topology design"],
    "answer": 1,
    "explanation": "An Acceptable Use Policy (AUP) defines what users may and may not do with the organization's IT resources."
  },
  {
    "id": "q66",
    "subject": "Networking & Network Security",
    "topic": "Security Policies",
    "question": "Government organizations in India must report cyber incidents to CERT-In within how many hours?",
    "options": ["12 hours", "24 hours", "6 hours", "48 hours"],
    "answer": 2,
    "explanation": "As per CERT-In (Indian Computer Emergency Response Team) mandate, government organizations must report cyber incidents within 6 hours."
  },
  {
    "id": "q67",
    "subject": "Networking & Network Security",
    "topic": "Security Policies",
    "question": "Which Indian legislation provides the legal framework for cybersecurity?",
    "options": ["Companies Act 2013", "IT Act 2000 (amended 2008)", "Information Act 1950", "Digital India Act 2023"],
    "answer": 1,
    "explanation": "The IT Act 2000 (amended in 2008) is the legal framework for cybersecurity in India. Section 43A mandates reasonable security practices for sensitive personal data."
  },
  {
    "id": "q68",
    "subject": "Networking & Network Security",
    "topic": "Malware & Threats",
    "question": "Which malware encrypts a victim's files and demands payment for the decryption key?",
    "options": ["Worm", "Trojan", "Ransomware", "Adware"],
    "answer": 2,
    "explanation": "Ransomware encrypts the victim's files and demands a ransom payment (often in cryptocurrency) for the decryption key."
  },
  {
    "id": "q69",
    "subject": "Networking & Network Security",
    "topic": "Malware & Threats",
    "question": "A self-replicating malware that spreads across networks without user interaction is called?",
    "options": ["Virus", "Worm", "Trojan", "Spyware"],
    "answer": 1,
    "explanation": "A worm is self-replicating malware that spreads automatically across networks without requiring user interaction, unlike a virus which needs a host file."
  },
  {
    "id": "q70",
    "subject": "Networking & Network Security",
    "topic": "Malware & Threats",
    "question": "Which type of malware disguises itself as legitimate software but performs malicious actions?",
    "options": ["Worm", "Ransomware", "Trojan Horse", "Adware"],
    "answer": 2,
    "explanation": "A Trojan Horse disguises itself as legitimate software but performs malicious actions like opening backdoors or stealing data when executed."
  },
  {
    "id": "q71",
    "subject": "Networking & Network Security",
    "topic": "IDS/IPS",
    "question": "What is the difference between IDS and IPS?",
    "options": ["IDS blocks threats; IPS only detects them", "IDS detects and alerts; IPS detects and actively blocks threats", "IDS is software; IPS is hardware only", "IDS uses signatures; IPS uses anomaly detection only"],
    "answer": 1,
    "explanation": "IDS (Intrusion Detection System) detects and alerts on threats; IPS (Intrusion Prevention System) detects and actively blocks threats in real time."
  },
  {
    "id": "q72",
    "subject": "Networking & Network Security",
    "topic": "IDS/IPS",
    "question": "A SIEM system primarily does which of the following?",
    "options": ["Assigns IP addresses dynamically", "Collects and analyzes security event logs from multiple sources for threat detection", "Encrypts data in transit", "Backs up critical data"],
    "answer": 1,
    "explanation": "SIEM (Security Information and Event Management) collects, correlates, and analyzes security events from multiple sources to detect threats."
  },
  {
    "id": "q73",
    "subject": "Networking & Network Security",
    "topic": "Firewall",
    "question": "A stateful firewall differs from a stateless firewall in that it?",
    "options": ["Only filters by IP address", "Tracks the state of active connections and makes decisions based on context", "Only works on Layer 1", "Requires manual rule updates"],
    "answer": 1,
    "explanation": "A stateful firewall tracks the state of active network connections and allows or denies traffic based on the connection context, unlike stateless packet filtering."
  },
  {
    "id": "q74",
    "subject": "Networking & Network Security",
    "topic": "Firewall",
    "question": "A Next-Generation Firewall (NGFW) adds which capabilities beyond traditional firewalls?",
    "options": ["Only port-based filtering", "Deep Packet Inspection (DPI), application awareness, and intrusion prevention", "Only MAC address filtering", "Only IP whitelisting"],
    "answer": 1,
    "explanation": "NGFWs add Deep Packet Inspection (DPI), application-layer filtering, intrusion prevention (IPS), and SSL inspection beyond traditional port/protocol filtering."
  },
  {
    "id": "q75",
    "subject": "Networking & Network Security",
    "topic": "Network Security",
    "question": "Which security principle states that users should have only the minimum access needed to perform their job?",
    "options": ["Defense in Depth", "Principle of Least Privilege", "Need-to-Know Basis", "Zero Trust"],
    "answer": 1,
    "explanation": "The Principle of Least Privilege states that users and systems should have only the minimum access rights needed to perform their function, reducing the attack surface."
  },
  {
    "id": "q76",
    "subject": "Networking & Network Security",
    "topic": "Network Security",
    "question": "Which security strategy involves multiple overlapping layers of security controls?",
    "options": ["Single-Factor Authentication", "Defense in Depth", "Perimeter Security Only", "DMZ Architecture"],
    "answer": 1,
    "explanation": "Defense in Depth uses multiple overlapping security layers so that if one layer fails, others continue to protect the system."
  },
  {
    "id": "q77",
    "subject": "Networking & Network Security",
    "topic": "Physical Security",
    "question": "Which physical security control prevents unauthorized persons from following an authorized employee into a secure area?",
    "options": ["CCTV", "Biometric scanner", "Anti-tailgating/mantrap", "ID card"],
    "answer": 2,
    "explanation": "Anti-tailgating controls (like mantraps or turnstiles) prevent unauthorized individuals from following authorized personnel into secure areas."
  },
  {
    "id": "q78",
    "subject": "Networking & Network Security",
    "topic": "Social Engineering",
    "question": "An attacker calls an employee pretending to be IT support and asks for the employee's password. This is an example of?",
    "options": ["Phishing", "Smishing", "Vishing", "Whaling"],
    "answer": 2,
    "explanation": "Vishing (Voice Phishing) is social engineering executed via telephone where attackers impersonate IT support or authorities to extract credentials."
  },
  {
    "id": "q79",
    "subject": "Networking & Network Security",
    "topic": "Social Engineering",
    "question": "A highly targeted email attack against a specific senior executive is called?",
    "options": ["Mass Phishing", "Spear Phishing", "Whaling", "Smishing"],
    "answer": 2,
    "explanation": "Whaling is a specialized form of spear phishing targeting high-profile executives (CEOs, CFOs) with lures that mimic legal or financial urgency."
  },
  {
    "id": "q80",
    "subject": "Networking & Network Security",
    "topic": "Social Engineering",
    "question": "An attacker sending malicious links via SMS messages is an example of?",
    "options": ["Phishing", "Vishing", "Spear Phishing", "Smishing"],
    "answer": 3,
    "explanation": "Smishing (SMS Phishing) uses text messages to deliver malicious links or fraudulent alerts, exploiting users' lower suspicion of SMS channels."
  },
  {
    "id": "q81",
    "subject": "Networking & Network Security",
    "topic": "Network Security",
    "question": "Which of the following best describes a Zero-Day vulnerability?",
    "options": ["A vulnerability that is patched within 24 hours", "A flaw known only to the vendor", "A security flaw with no available patch at the time of discovery", "A type of DDoS attack"],
    "answer": 2,
    "explanation": "A Zero-Day vulnerability is a security flaw that has been discovered but has no available patch, giving attackers an opportunity to exploit it before a fix is released."
  },
  {
    "id": "q82",
    "subject": "Networking & Network Security",
    "topic": "Network Security",
    "question": "What type of firewall policy blocks all traffic by default and only allows explicitly permitted traffic?",
    "options": ["Default Allow", "Whitelist / Default Deny", "Blacklist Only", "Stateless Filter"],
    "answer": 1,
    "explanation": "A Default Deny (Whitelist) policy blocks all traffic by default and only permits traffic that matches explicitly defined allow rules — the most secure approach."
  },
  {
    "id": "q83",
    "subject": "Networking & Network Security",
    "topic": "Protocols",
    "question": "Which protocol is used to synchronize clocks across networked devices?",
    "options": ["SNMP", "NTP", "LDAP", "BGP"],
    "answer": 1,
    "explanation": "NTP (Network Time Protocol) uses port 123 and synchronizes clocks across networked devices, critical for security log correlation."
  },
  {
    "id": "q84",
    "subject": "Networking & Network Security",
    "topic": "Protocols",
    "question": "Which protocol is used to manage network devices and monitor their performance?",
    "options": ["FTP", "SMTP", "SNMP", "POP3"],
    "answer": 2,
    "explanation": "SNMP (Simple Network Management Protocol) is used to manage and monitor network devices like routers, switches, and servers."
  },
  {
    "id": "q85",
    "subject": "Networking & Network Security",
    "topic": "Protocols",
    "question": "LDAP is commonly used for which purpose?",
    "options": ["Sending emails", "Directory services and user authentication", "File transfer", "Video streaming"],
    "answer": 1,
    "explanation": "LDAP (Lightweight Directory Access Protocol) on port 389 is used for directory services — accessing and managing user accounts and authentication information."
  },
  {
    "id": "q86",
    "subject": "Networking & Network Security",
    "topic": "Network Security",
    "question": "Which attack attempts every possible password combination to gain unauthorized access?",
    "options": ["Phishing", "SQL Injection", "Brute Force", "Man-in-the-Middle"],
    "answer": 2,
    "explanation": "A Brute Force attack systematically tries every possible password or key combination until the correct one is found."
  },
  {
    "id": "q87",
    "subject": "Networking & Network Security",
    "topic": "Network Security",
    "question": "What is the purpose of HSTS (HTTP Strict Transport Security)?",
    "options": ["Increase download speeds", "Force browsers to only use HTTPS and prevent downgrade attacks", "Block all HTTP traffic at the firewall", "Encrypt DNS queries"],
    "answer": 1,
    "explanation": "HSTS instructs browsers to only connect via HTTPS, preventing protocol downgrade attacks that could strip encryption."
  },
  {
    "id": "q88",
    "subject": "Networking & Network Security",
    "topic": "Network Security",
    "question": "Which of the following is NOT a recommended wireless security best practice?",
    "options": ["Using WPA2 encryption", "Broadcasting SSID with the organization's name", "Enabling MAC filtering", "Regularly auditing connected devices"],
    "answer": 1,
    "explanation": "Broadcasting the SSID with the organization's name reveals information to attackers. Best practice is to use a strong, unique SSID that does not reveal the organization name."
  },
  {
    "id": "q89",
    "subject": "Networking & Network Security",
    "topic": "Encryption",
    "question": "Which hashing algorithm produces a 256-bit hash and is widely used for data integrity?",
    "options": ["MD5", "SHA-1", "SHA-256", "CRC32"],
    "answer": 2,
    "explanation": "SHA-256 produces a 256-bit hash and is widely used for verifying data integrity and in digital signatures. MD5 and SHA-1 are considered deprecated."
  },
  {
    "id": "q90",
    "subject": "Networking & Network Security",
    "topic": "Encryption",
    "question": "PKI (Public Key Infrastructure) is used to manage?",
    "options": ["Network routing tables", "Digital certificates and public/private key pairs", "IP address assignments", "Firewall rule sets"],
    "answer": 1,
    "explanation": "PKI manages digital certificates and public/private key pairs, providing the foundation for secure communications, digital signatures, and SSL/TLS."
  },
  {
    "id": "q91",
    "subject": "Networking & Network Security",
    "topic": "OSI Model",
    "question": "Which OSI layer is responsible for the physical transmission of raw bits over a medium?",
    "options": ["Data Link Layer", "Network Layer", "Physical Layer", "Transport Layer"],
    "answer": 2,
    "explanation": "Layer 1 – Physical Layer handles the physical transmission of raw bits over cables, fiber, or wireless media."
  },
  {
    "id": "q92",
    "subject": "Networking & Network Security",
    "topic": "OSI Model",
    "question": "Ethernet and Wi-Fi standards operate at which OSI layer?",
    "options": ["Network Layer", "Transport Layer", "Data Link Layer", "Physical Layer"],
    "answer": 2,
    "explanation": "Ethernet and Wi-Fi (802.11) operate at Layer 2 – Data Link Layer, handling MAC addressing and framing within a local network."
  },
  {
    "id": "q93",
    "subject": "Networking & Network Security",
    "topic": "Network Devices",
    "question": "A managed switch differs from an unmanaged switch in that it?",
    "options": ["Has no ports", "Supports VLANs, port security, and remote configuration", "Cannot forward data packets", "Is only used in homes"],
    "answer": 1,
    "explanation": "Managed switches support advanced features like VLANs, port security, QoS, and remote configuration via CLI or web interface."
  },
  {
    "id": "q94",
    "subject": "Networking & Network Security",
    "topic": "Protocols",
    "question": "Which protocol is used for secure email retrieval using SSL/TLS on port 993?",
    "options": ["POP3", "SMTP", "IMAPS", "LDAPS"],
    "answer": 2,
    "explanation": "IMAPS (IMAP over SSL/TLS) uses port 993 for secure email retrieval, encrypting the connection between client and mail server."
  },
  {
    "id": "q95",
    "subject": "Networking & Network Security",
    "topic": "Network Security",
    "question": "What is a honeypot in network security?",
    "options": ["A sweet reward for ethical hackers", "A decoy system designed to lure and detect attackers", "A type of firewall", "An encrypted backup system"],
    "answer": 1,
    "explanation": "A honeypot is a decoy system intentionally set up to attract attackers, allowing security teams to study their techniques and detect intrusions."
  },
  {
    "id": "q96",
    "subject": "Networking & Network Security",
    "topic": "Network Security",
    "question": "Which of the following is an example of a network-based IDS?",
    "options": ["Host-based antivirus", "NIDS monitoring traffic at a network chokepoint", "Personal firewall on a PC", "File integrity monitor"],
    "answer": 1,
    "explanation": "A Network-based IDS (NIDS) monitors traffic at key network chokepoints (like a mirror port on a switch) to detect suspicious patterns across the network."
  },
  {
    "id": "q97",
    "subject": "Networking & Network Security",
    "topic": "Security Policies",
    "question": "Patch Management Policy primarily ensures?",
    "options": ["Employees change passwords regularly", "OS and application updates are applied within defined SLA to close known vulnerabilities", "Backups are taken daily", "Network diagrams are maintained"],
    "answer": 1,
    "explanation": "Patch Management Policy ensures regular OS and application updates are applied within a defined SLA to close known vulnerabilities before they can be exploited."
  },
  {
    "id": "q98",
    "subject": "Networking & Network Security",
    "topic": "IP Addressing",
    "question": "What is subnetting primarily used for?",
    "options": ["Increasing internet speed", "Dividing a large network into smaller, manageable sub-networks", "Assigning MAC addresses", "Encrypting IP traffic"],
    "answer": 1,
    "explanation": "Subnetting divides a large IP network into smaller sub-networks (subnets), improving security, reducing broadcast traffic, and enabling better IP address management."
  },
  {
    "id": "q99",
    "subject": "Networking & Network Security",
    "topic": "Protocols",
    "question": "What does NAT (Network Address Translation) do?",
    "options": ["Assigns IPv6 addresses", "Translates private IP addresses to a public IP for internet communication", "Encrypts all network traffic", "Resolves domain names to IP addresses"],
    "answer": 1,
    "explanation": "NAT translates private (internal) IP addresses to a public IP address, allowing multiple devices on a LAN to share a single public internet IP."
  },
  {
    "id": "q100",
    "subject": "Networking & Network Security",
    "topic": "Network Security",
    "question": "Which government body in India is the national nodal agency for cybersecurity and issues cybersecurity advisories?",
    "options": ["NIC", "MeitY", "CERT-In", "TRAI"],
    "answer": 2,
    "explanation": "CERT-In (Indian Computer Emergency Response Team) is the national nodal agency for cybersecurity in India, issuing advisories and handling incident response."
  }
]
```
