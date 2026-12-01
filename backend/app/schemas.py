import re
from datetime import datetime
from typing import Literal
from pydantic import BaseModel, ConfigDict, EmailStr, Field, field_validator

PHONE_RE = re.compile(r"^[0-9+()\-\s]{7,25}$")


class EnquiryCreate(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    company: str | None = Field(default=None, max_length=150)
    email: EmailStr
    phone: str | None = Field(default=None, max_length=25)
    interest: str | None = Field(default=None, max_length=120)
    message: str = Field(min_length=10, max_length=3000)
    consent: bool
    website: str = ""  # honeypot field: must stay empty
    turnstile_token: str | None = None

    @field_validator("name", "company", "interest", "message", mode="before")
    @classmethod
    def strip(cls, v):
        return v.strip() if isinstance(v, str) else v

    @field_validator("company", "interest", "phone", mode="before")
    @classmethod
    def blank_to_none(cls, v):
        return None if isinstance(v, str) and not v.strip() else v

    @field_validator("phone")
    @classmethod
    def check_phone(cls, v):
        if v is not None and not PHONE_RE.match(v):
            raise ValueError("Please enter a valid phone number.")
        return v

    @field_validator("consent")
    @classmethod
    def must_consent(cls, v):
        if not v:
            raise ValueError("Please accept the privacy policy to send your enquiry.")
        return v


class EnquiryReceipt(BaseModel):
    ok: bool = True
    message: str = "Thank you. We have received your enquiry."


class EnquiryOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    created_at: datetime
    name: str
    company: str | None
    email: str
    phone: str | None
    interest: str | None
    message: str
    status: str
    admin_notes: str | None


class EnquiryUpdate(BaseModel):
    status: Literal["new", "contacted", "quoted", "closed"] | None = None
    admin_notes: str | None = Field(default=None, max_length=5000)


class LoginIn(BaseModel):
    username: str = Field(max_length=50)
    password: str = Field(max_length=200)


class TokenOut(BaseModel):
    access_token: str
    token_type: str = "bearer"
