import os
import tempfile

# Use a throwaway database and a test secret BEFORE the app is imported.
_tmp = tempfile.mkdtemp()
os.environ["DATABASE_URL"] = f"sqlite:///{_tmp}/test.db"
os.environ["SECRET_KEY"] = "test-secret-key-for-pytest-only-1234567890"
os.environ["RESEND_API_KEY"] = ""
os.environ["TURNSTILE_SECRET"] = ""
os.environ["NOTIFY_EMAIL"] = ""

import pytest
from fastapi.testclient import TestClient
from app.main import app
from app.database import SessionLocal
from app.models import AdminUser
from app.routers.enquiries import limiter
from app.security import hash_password


@pytest.fixture(autouse=True)
def _reset_limiter():
    limiter.reset()


@pytest.fixture()
def client():
    with TestClient(app) as c:
        yield c


@pytest.fixture()
def admin_token(client):
    with SessionLocal() as db:
        if not db.query(AdminUser).filter_by(username="tester").first():
            db.add(AdminUser(username="tester", password_hash=hash_password("a-long-test-password")))
            db.commit()
    r = client.post("/api/auth/login", json={"username": "tester", "password": "a-long-test-password"})
    return r.json()["access_token"]
