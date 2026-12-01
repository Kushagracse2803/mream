import html
import logging
import httpx
from ..config import get_settings

log = logging.getLogger("mream.email")


def _send(to: str, subject: str, body_html: str, reply_to: str | None = None) -> None:
    s = get_settings()
    if not s.resend_api_key:
        # Development mode: show the email in the terminal instead of sending it.
        log.warning("EMAIL (not sent, no RESEND_API_KEY) to=%s subject=%s", to, subject)
        return
    payload = {"from": s.email_from, "to": [to], "subject": subject, "html": body_html}
    if reply_to:
        payload["reply_to"] = reply_to
    try:
        r = httpx.post("https://api.resend.com/emails", json=payload, headers={"Authorization": f"Bearer {s.resend_api_key}"}, timeout=10)
        r.raise_for_status()
    except httpx.HTTPError:
        # Never fail the visitor's request because email failed. The enquiry is already saved.
        log.exception("Failed to send email to %s", to)


def send_enquiry_emails(enquiry: dict) -> None:
    """Notify the client and send an automatic acknowledgement to the visitor.
    All user-supplied text is HTML-escaped before it goes into an email."""
    s = get_settings()
    e = {k: html.escape(str(v)) if v is not None else "-" for k, v in enquiry.items()}
    if s.notify_email:
        _send(
            s.notify_email,
            f"New enquiry from {enquiry['name']}",
            f"<h2>New website enquiry</h2><p><b>Name:</b> {e['name']}<br><b>Company:</b> {e['company']}<br>"
            f"<b>Email:</b> {e['email']}<br><b>Phone:</b> {e['phone']}<br><b>Interested in:</b> {e['interest']}</p>"
            f"<p style='white-space:pre-wrap'>{e['message']}</p>",
            reply_to=enquiry["email"],
        )
    _send(
        enquiry["email"],
        "We have received your enquiry - MetaRefine Engineering AM",
        f"<p>Dear {e['name']},</p><p>Thank you for contacting MetaRefine Engineering AM (MREAM). "
        "We have received your enquiry and will reply to this email address.</p><p>Regards,<br>MREAM Team</p>",
    )
