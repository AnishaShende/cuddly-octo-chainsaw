from typing import Dict, Any, List
from .base import BaseAgent
from uuid import uuid4

class SplitAgent(BaseAgent):
    def __init__(self):
        super().__init__(name="SplitAgent")

    async def process(self, input_data: Dict[str, Any]) -> Dict[str, Any]:
        # Input: {"group_id": "...", "transactions": [...]}
        # Output: {"net_balances": {...}, "settlement_plan": [...]}
        
        # Mock logic: Equal split for now
        transactions = input_data.get("transactions", [])
        members = input_data.get("members", []) # List of user_ids
        
        if not members:
            return {"error": "No members provided"}
            
        total_amount = sum(t.get("amount", 0) for t in transactions)
        per_person = total_amount / len(members)
        
        net_balances = {m: -per_person for m in members}
        # Assume payer is the first member for simplicity in this mock
        payer = members[0]
        net_balances[payer] += total_amount
        
        settlement_plan = []
        for m, balance in net_balances.items():
            if balance < 0:
                settlement_plan.append({
                    "from": m,
                    "to": payer,
                    "amount": abs(balance)
                })
                
        return {
            "net_balances": net_balances,
            "settlement_plan": settlement_plan,
            "payment_links": [
                {"to": payer, "link": f"https://mock-payment.com/{uuid4()}"}
            ]
        }
