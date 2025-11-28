from typing import Dict, Any, List
from .base import BaseAgent

class SubscriptionManagerAgent(BaseAgent):
    def __init__(self):
        super().__init__(name="SubscriptionManager")

    async def process(self, input_data: Dict[str, Any]) -> Dict[str, Any]:
        # Input: {"transactions": [...], "user_id": "..."}
        # Output: {"subscription_candidates": [...]}
        
        # Mock logic: Detect "Spotify" or "Netflix"
        candidates = []
        transactions = input_data.get("transactions", [])
        
        for tx in transactions:
            merchant = tx.get("merchant", "").lower()
            if "spotify" in merchant or "netflix" in merchant:
                candidates.append({
                    "merchant": tx.get("merchant"),
                    "amount": tx.get("amount"),
                    "freq": "monthly",
                    "confidence": 0.98
                })
                
        return {
            "subscription_candidates": candidates,
            "action": "suggest_split" if candidates else "ignore"
        }
