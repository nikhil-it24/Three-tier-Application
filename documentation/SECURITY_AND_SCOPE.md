# Scope and safety
- Scan only networks you own or are explicitly authorized to assess.
- The discovery endpoint accepts RFC1918 private IPv4 CIDR ranges /24 through /32 and runs Nmap `-sn` only.
- This does not exploit vulnerabilities or test credentials.
- The topology screen maps saved inventory and user-created links; it does not infer switch ports, VLANs or physical adjacency automatically.
- Security findings are informational review indicators, not proof of compromise.
- Before production exposure, add rate limiting, password-change/reset flows, audit logs, HTTPS, backups and further security hardening.
