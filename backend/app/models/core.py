from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
from uuid import UUID, uuid4
from datetime import date, datetime
from enum import Enum

class Persona(str, Enum):
    INDIVIDUAL = "individual"
    BUSINESS = "business"

class TransactionSource(str, Enum):
    BANK = "bank"
    RECEIPT = "receipt"
    VOICE = "voice"
    MANUAL = "manual"

class TransactionStatus(str, Enum):
    PENDING = "pending"
    SETTLED = "settled"

class User(BaseModel):
    user_id: UUID = Field(default_factory=uuid4)
    name: str
    email: str
    persona: Persona
    connected_accounts: List[str] = []
    preferences: Dict[str, Any] = {}

class Transaction(BaseModel):
    tx_id: UUID = Field(default_factory=uuid4)
    user_id: UUID
    entity_id: Optional[str] = None
    source: TransactionSource
    amount: float
    currency: str = "INR"
    date: date
    merchant: str
    category: Optional[str] = None
    tags: List[str] = []
    receipt_id: Optional[UUID] = None
    raw_text: Optional[str] = None
    status: TransactionStatus = TransactionStatus.PENDING

class GroupMember(BaseModel):
    user_id: UUID
    share: float

class Group(BaseModel):
    group_id: UUID = Field(default_factory=uuid4)
    name: str
    members: List[GroupMember]
    transactions: List[UUID] = []
    settlement: Dict[str, Any] = {}

class Subscription(BaseModel):
    sub_id: UUID = Field(default_factory=uuid4)
    merchant: str
    amount: float
    freq: str
    members: List[UUID]
    split: str
    next_billing_date: date
    status: str = "active"
