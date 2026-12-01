import httpx
from ..config import get_settings

VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify"


async def verify_turnstile(token: str | None, ip: str | None) -> bool:
    """Returns True if the check passes or Turnstile is not configured."""
    secret = get_settings().turnstile_secret
    if not secret:
        return True
    if not token:
        return False
    try:
        async with httpx.AsyncClient(timeout=8) as client:
            r = await client.post(VERIFY_URL, data={"secret": secret, "response": token, "remoteip": ip or ""})
        return bool(r.json().get("success"))
    except (httpx.HTTPError, ValueError):
        return False
