from fastapi import APIRouter, BackgroundTasks, Depends, HTTPException, Request
from slowapi import Limiter
from slowapi.util import get_remote_address
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import Enquiry
from ..schemas import EnquiryCreate, EnquiryReceipt
from ..services.email import send_enquiry_emails
from ..services.turnstile import verify_turnstile

router = APIRouter(prefix="/api", tags=["public"])
limiter = Limiter(key_func=get_remote_address)


@router.post("/enquiries", response_model=EnquiryReceipt, status_code=201)
@limiter.limit("5/minute;30/day")
async def create_enquiry(
    request: Request,
    data: EnquiryCreate,
    background: BackgroundTasks,
    db: Session = Depends(get_db),
):
    # Honeypot: real visitors never see this field. Pretend success so bots learn nothing.
    if data.website.strip():
        return EnquiryReceipt()

    if not await verify_turnstile(data.turnstile_token, get_remote_address(request)):
        raise HTTPException(400, "Spam check failed. Please refresh the page and try again.")

    enquiry = Enquiry(
        name=data.name, company=data.company, email=str(data.email), phone=data.phone,
        interest=data.interest, message=data.message, consent=data.consent,
    )
    db.add(enquiry)
    db.commit()

    # Emails run after the response is sent, so the visitor never waits on them.
    background.add_task(
        send_enquiry_emails,
        {"name": data.name, "company": data.company, "email": str(data.email), "phone": data.phone,
         "interest": data.interest, "message": data.message},
    )
    return EnquiryReceipt()
