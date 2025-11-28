from typing import Dict, Any
from .base import BaseAgent
from .llm import LLMService

class AutoClassifierAgent(BaseAgent):
    def __init__(self, use_real_llm: bool = True):
        super().__init__(name="AutoClassifier")
        # Use groq for real classification
        provider = "groq" if use_real_llm else "mock"
        self.llm = LLMService(provider=provider)

    async def process(self, input_data: Dict[str, Any]) -> Dict[str, Any]:
        # Input: {"merchant": "...", "raw_text": "...", "amount": ...}
        # Output: {"category": "...", "tags": [...]}
        
        system_prompt = """You are AutoClassifier Agent. Map a transaction to taxonomy categories.
Valid categories: Food, Travel, Groceries, Utilities, Subscription:Music, Subscription:Video, Salary, Refund, OfficeSupplies, Other.
Return ONLY valid JSON with keys: category, confidence, tags (array of strings).
Example: {"category": "Food", "confidence": 0.95, "tags": ["restaurant", "dinner"]}"""
        
        merchant = input_data.get("merchant", "")
        amount = input_data.get("amount", 0)
        raw_text = input_data.get("raw_text", "")
        
        user_prompt = f"Classify this transaction:\nMerchant: {merchant}\nAmount: {amount}\nDetails: {raw_text}"
        
        response = await self.llm.generate_response(system_prompt, user_prompt)
        
        return response
