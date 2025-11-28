from typing import Dict, Any, List
from .base import BaseAgent

class CashBalancerAgent(BaseAgent):
    def __init__(self):
        super().__init__(name="CashBalancer")

    async def process(self, input_data: Dict[str, Any]) -> Dict[str, Any]:
        # Input: {"entities": [{"id": "...", "cash": ...}]}
        # Output: {"transfers": [...]}
        
        entities = input_data.get("entities", [])
        transfers = []
        
        # Mock logic: Move cash from richest to poorest
        if len(entities) >= 2:
            sorted_entities = sorted(entities, key=lambda x: x.get("cash", 0))
            poorest = sorted_entities[0]
            richest = sorted_entities[-1]
            
            amount_to_transfer = (richest["cash"] - poorest["cash"]) / 2
            
            if amount_to_transfer > 1000:
                transfers.append({
                    "from": richest["id"],
                    "to": poorest["id"],
                    "amount": amount_to_transfer
                })
                
        return {
            "transfers": transfers,
            "status": "optimized" if transfers else "balanced"
        }
