from typing import Dict, Any, List
from .base import BaseAgent

class GhostExpenseHunterAgent(BaseAgent):
    def __init__(self):
        super().__init__(name="GhostExpenseHunter")

    async def process(self, input_data: Dict[str, Any]) -> Dict[str, Any]:
        # Input: {"transactions": [...], "subscriptions": [...]}
        # Output: {"anomalies": [...]}
        
        # Mock logic: Find duplicate charges
        anomalies = []
        transactions = input_data.get("transactions", [])
        
        # Simple check for duplicate amount + merchant
        seen = {}
        for tx in transactions:
            key = (tx.get("merchant"), tx.get("amount"))
            if key in seen:
                anomalies.append({
                    "type": "duplicate_charge",
                    "tx_id": tx.get("tx_id"),
                    "reason": "Duplicate merchant and amount detected",
                    "confidence": 0.95
                })
            else:
                seen[key] = tx
                
        return {
            "anomalies": anomalies,
            "recommended_action": "review" if anomalies else "none"
        }
