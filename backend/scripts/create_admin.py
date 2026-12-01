"""Create or reset the admin account.  Run from the backend folder:
    python -m scripts.create_admin
The password is typed at a hidden prompt and stored only as an Argon2 hash."""
import getpass
from app.config import get_settings
from app.database import Base, SessionLocal, engine
from app.models import AdminUser
from app.security import hash_password


def main() -> None:
    Base.metadata.create_all(bind=engine)
    username = get_settings().admin_username
    password = getpass.getpass(f"New password for '{username}' (min 12 characters): ")
    if len(password) < 12:
        raise SystemExit("Password too short.")
    if password != getpass.getpass("Repeat password: "):
        raise SystemExit("Passwords do not match.")
    with SessionLocal() as db:
        user = db.query(AdminUser).filter(AdminUser.username == username).first()
        if user:
            user.password_hash = hash_password(password)
        else:
            db.add(AdminUser(username=username, password_hash=hash_password(password)))
        db.commit()
    print(f"Admin '{username}' saved.")


if __name__ == "__main__":
    main()
