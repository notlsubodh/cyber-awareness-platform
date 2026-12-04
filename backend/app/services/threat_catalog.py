from app.schemas.threat import ThreatPublic

GROUPS: tuple[tuple[str, tuple[str, ...]], ...] = (
    ("Phishing & impersonation", ("Email phishing", "Spear phishing", "SMS phishing (smishing)", "Voice phishing (vishing)", "QR-code phishing (quishing)", "Social media phishing", "Clone phishing", "Impersonation scams", "Business email compromise", "Tech-support scams")),
    ("Social engineering & financial deception", ("Romance and confidence scams", "Fake job and recruitment scams", "Urgency and authority manipulation", "Investment scams", "Cryptocurrency scams", "Fake online shopping", "Advance-fee scams", "Payment and QR-code fraud", "Rental and real-estate scams")),
    ("Account & identity", ("Account takeover", "Credential theft", "Password reuse attacks", "SIM swapping", "Identity theft", "Session and account hijacking")),
    ("Malware & data", ("Ransomware", "Spyware", "Trojan malware", "Malicious mobile applications", "Data theft and information breaches")),
)


def slugify(name: str) -> str:
    return "-".join("".join(c.lower() if c.isalnum() else " " for c in name).split())


THREATS = [ThreatPublic(slug=slugify(name), name=name, category=category,
    difficulty="Beginner" if index < 6 else "Intermediate", minutes=5 + (index % 4) * 2,
    summary=f"Learn how {name.lower()} can affect someone and what practical steps may help.")
    for category, names in GROUPS for index, name in enumerate(names)]


def list_threats(category: str | None = None, q: str | None = None) -> list[ThreatPublic]:
    results = THREATS
    if category:
        results = [item for item in results if item.category.casefold() == category.casefold()]
    if q:
        term = q.casefold()
        results = [item for item in results if term in f"{item.name} {item.category} {item.summary}".casefold()]
    return results


def get_threat(slug: str) -> ThreatPublic | None:
    return next((item for item in THREATS if item.slug == slug), None)
