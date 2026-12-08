from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health_endpoint() -> None:
    response = client.get("/api/v1/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_public_catalog_has_thirty_topics() -> None:
    response = client.get("/api/v1/threats")
    assert response.status_code == 200
    assert len(response.json()) == 30
    published = [item for item in response.json() if item["status"] == "published"]
    assert [item["slug"] for item in published] == ["email-phishing"]
    assert published[0]["minutes"] == 5


def test_catalog_search_and_unknown_topic() -> None:
    response = client.get("/api/v1/threats", params={"q": "ransomware"})
    assert [item["slug"] for item in response.json()] == ["ransomware"]
    assert client.get("/api/v1/threats/not-a-topic").status_code == 404
    overview = client.get("/api/v1/threats/ransomware").json()
    assert overview["status"] == "overview"
    assert overview["minutes"] is None
