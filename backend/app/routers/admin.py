import csv
import io
from fastapi import APIRouter, Depends, HTTPException, Query
from fastapi.responses import StreamingResponse
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import Enquiry
from ..schemas import EnquiryOut, EnquiryUpdate
from ..security import current_admin

router = APIRouter(prefix="/api/admin", tags=["admin"], dependencies=[Depends(current_admin)])


@router.get("/enquiries", response_model=list[EnquiryOut])
def list_enquiries(
    status: str | None = Query(default=None, pattern="^(new|contacted|quoted|closed)$"),
    limit: int = Query(default=50, ge=1, le=200),
    offset: int = Query(default=0, ge=0),
    db: Session = Depends(get_db),
):
    q = db.query(Enquiry)
    if status:
        q = q.filter(Enquiry.status == status)
    return q.order_by(Enquiry.created_at.desc()).offset(offset).limit(limit).all()


@router.patch("/enquiries/{enquiry_id}", response_model=EnquiryOut)
def update_enquiry(enquiry_id: int, data: EnquiryUpdate, db: Session = Depends(get_db)):
    enquiry = db.get(Enquiry, enquiry_id)
    if not enquiry:
        raise HTTPException(404, "Enquiry not found")
    if data.status is not None:
        enquiry.status = data.status
    if data.admin_notes is not None:
        enquiry.admin_notes = data.admin_notes
    db.commit()
    db.refresh(enquiry)
    return enquiry


def _safe_cell(value) -> str:
    """Stops spreadsheet formula injection: cells starting with = + - @ are prefixed with a quote."""
    text = "" if value is None else str(value)
    return "'" + text if text[:1] in ("=", "+", "-", "@", "\t", "\r") else text


@router.get("/enquiries.csv")
def export_csv(db: Session = Depends(get_db)):
    buf = io.StringIO()
    w = csv.writer(buf)
    w.writerow(["id", "created_at", "name", "company", "email", "phone", "interest", "status", "message", "admin_notes"])
    for e in db.query(Enquiry).order_by(Enquiry.created_at.desc()).all():
        w.writerow([_safe_cell(x) for x in (e.id, e.created_at.isoformat(), e.name, e.company, e.email, e.phone, e.interest, e.status, e.message, e.admin_notes)])
    buf.seek(0)
    return StreamingResponse(iter([buf.getvalue()]), media_type="text/csv", headers={"Content-Disposition": "attachment; filename=enquiries.csv"})
