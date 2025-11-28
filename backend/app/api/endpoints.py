from fastapi import APIRouter, HTTPException, UploadFile, File
from typing import Dict, Any, Optional
from pydantic import BaseModel
from datetime import datetime
from ..agents.router import AgentRouter
from ..models.core import Transaction
from ..core.database import Database

router = APIRouter()
agent_router = AgentRouter()
db = Database()

class ProcessRequest(BaseModel):
    text: Optional[str] = None
    context: Dict[str, Any] = {}

class CreateTransactionRequest(BaseModel):
    user_id: str
    merchant: str
    amount: float
    date: Optional[str] = None
    source: str = "manual"
    raw_text: Optional[str] = None

@router.post("/process")
async def process_input(request: ProcessRequest):
    """
    Process user input (text) via the Agent Router.
    """
    if not request.text:
        raise HTTPException(status_code=400, detail="Text input required")
    
    tool_calls = await agent_router.route(request.text, request.context)
    results = await agent_router.execute_tool_calls(tool_calls)
    
    return {"tool_calls": tool_calls, "results": results}

@router.post("/transactions")
async def create_transaction(request: CreateTransactionRequest):
    """
    Create a new transaction and auto-classify it.
    """
    # Auto-classify the transaction
    classification = await agent_router.agents["AutoClassifier"].process({
        "merchant": request.merchant,
        "amount": request.amount,
        "raw_text": request.raw_text or ""
    })
    
    # Create transaction in database
    transaction = await db.create_transaction(
        user_id=request.user_id,
        source=request.source,
        amount=request.amount,
        merchant=request.merchant,
        date_val=request.date or datetime.now().strftime("%Y-%m-%d"),
        category=classification.get("category"),
        tags=classification.get("tags", []),
        raw_text=request.raw_text
    )
    
    return {
        "transaction": transaction,
        "classification": classification
    }

@router.get("/transactions/{user_id}")
async def get_transactions(user_id: str, limit: int = 50):
    """
    Get transactions for a user.
    """
    transactions = await db.get_transactions(user_id, limit)
    return {"transactions": transactions}

@router.post("/upload")
async def upload_file(file: UploadFile = File(...)):
    """
    Handle file upload (receipt/voice) and route to appropriate agent.
    """
    # Mock processing for now
    return {"filename": file.filename, "message": "File received"}
