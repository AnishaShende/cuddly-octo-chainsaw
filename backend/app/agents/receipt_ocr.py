from typing import Dict, Any
from .base import BaseAgent

class ReceiptOCRAgent(BaseAgent):
    def __init__(self):
        super().__init__(name="ReceiptOCR")

    async def process(self, input_data: Dict[str, Any]) -> Dict[str, Any]:
        # Input: {"image_url": "...", "user_id": "..."}
        # Output: {"merchant": "...", "amount": ..., "date": "...", ...}
        
        # Mock implementation for hackathon
        # In production, this would call Google Vision API or Tesseract
        
        return {
            "merchant": "Mock Merchant (OCR)",
            "amount": 150.00,
            "currency": "INR",
            "date": "2025-11-28",
            "items": [
                {"name": "Item 1", "qty": 1, "price": 100.00},
                {"name": "Item 2", "qty": 1, "price": 50.00}
            ],
            "raw_text": "Mock Receipt Text\nItem 1 100.00\nItem 2 50.00\nTotal 150.00"
        }
