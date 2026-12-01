GOOD = {
    "name": "Anil Verma",
    "company": "Verma Jewellers",
    "email": "anil@example.com",
    "phone": "+91 98765 43210",
    "interest": "Melting Furnaces",
    "message": "Need a 20 kg gold melting furnace for our workshop.",
    "consent": True,
    "website": "",
}


def test_health(client):
    assert client.get("/api/health").json() == {"status": "ok"}


def test_create_enquiry_and_admin_can_read_it(client, admin_token):
    r = client.post("/api/enquiries", json=GOOD)
    assert r.status_code == 201 and r.json()["ok"] is True
    h = {"Authorization": f"Bearer {admin_token}"}
    rows = client.get("/api/admin/enquiries", headers=h).json()
    assert any(e["email"] == "anil@example.com" and e["status"] == "new" for e in rows)


def test_honeypot_is_silently_dropped(client, admin_token):
    r = client.post("/api/enquiries", json={**GOOD, "email": "bot@example.com", "website": "http://spam.test"})
    assert r.status_code == 201
    rows = client.get("/api/admin/enquiries", headers={"Authorization": f"Bearer {admin_token}"}).json()
    assert not any(e["email"] == "bot@example.com" for e in rows)


def test_validation_rejects_bad_input(client):
    assert client.post("/api/enquiries", json={**GOOD, "email": "not-an-email"}).status_code == 422
    assert client.post("/api/enquiries", json={**GOOD, "message": "short"}).status_code == 422
    assert client.post("/api/enquiries", json={**GOOD, "consent": False}).status_code == 422
    assert client.post("/api/enquiries", json={**GOOD, "phone": "abc"}).status_code == 422


def test_rate_limit(client):
    codes = [client.post("/api/enquiries", json=GOOD).status_code for _ in range(7)]
    assert 429 in codes


def test_admin_requires_login(client):
    assert client.get("/api/admin/enquiries").status_code == 401
    assert client.get("/api/admin/enquiries", headers={"Authorization": "Bearer junk"}).status_code == 401
    assert client.post("/api/auth/login", json={"username": "tester", "password": "wrong"}).status_code == 401


def test_update_status_and_csv_export_is_formula_safe(client, admin_token):
    h = {"Authorization": f"Bearer {admin_token}"}
    client.post("/api/enquiries", json={**GOOD, "name": "=HYPERLINK(\"http://evil.test\")", "email": "csv@example.com"})
    rows = client.get("/api/admin/enquiries", headers=h).json()
    target = next(e for e in rows if e["email"] == "csv@example.com")
    r = client.patch(f"/api/admin/enquiries/{target['id']}", headers=h, json={"status": "quoted", "admin_notes": "Sent quote"})
    assert r.status_code == 200 and r.json()["status"] == "quoted"
    assert client.patch(f"/api/admin/enquiries/{target['id']}", headers=h, json={"status": "bogus"}).status_code == 422
    csv_text = client.get("/api/admin/enquiries.csv", headers=h).text
    assert "'=HYPERLINK" in csv_text


def test_html_in_message_is_escaped_in_emails():
    from app.services import email as mail
    sent = []
    mail._send = lambda to, subject, body, reply_to=None: sent.append(body)
    from app.config import get_settings
    get_settings().notify_email = "client@example.com"
    mail.send_enquiry_emails({"name": "<script>x</script>", "company": None, "email": "a@b.co", "phone": None, "interest": None, "message": "<img src=x onerror=1>"})
    get_settings().notify_email = ""
    assert all("<script>" not in b and "<img" not in b for b in sent)
