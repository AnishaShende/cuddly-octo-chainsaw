import os
from typing import Dict, Any, List, Optional
import json
from groq import Groq

class LLMService:
    def __init__(self, provider: str = "mock", api_key: Optional[str] = None):
        self.provider = provider
        self.api_key = api_key or os.getenv("OPENAI_API_KEY")
        self.groq_api_key = os.getenv("GROQ_API_KEY")
        
        if self.provider == "groq" and self.groq_api_key:
            self.groq_client = Groq(api_key=self.groq_api_key)

    async def generate_response(self, system_prompt: str, user_prompt: str, json_schema: Optional[Dict] = None) -> Dict[str, Any]:
        if self.provider == "mock":
            return self._mock_response(system_prompt, user_prompt)
        elif self.provider == "groq":
            return self._groq_response(system_prompt, user_prompt)
        elif self.provider == "openai":
            # Placeholder for OpenAI integration
            pass
        return {"error": "Provider not supported"}

    def _groq_response(self, system_prompt: str, user_prompt: str) -> Dict[str, Any]:
        try:
            completion = self.groq_client.chat.completions.create(
                model="llama3-70b-8192",
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_prompt}
                ],
                temperature=0.1,
                response_format={"type": "json_object"}
            )
            return json.loads(completion.choices[0].message.content)
        except Exception as e:
            print(f"Groq Error: {e}")
            return {"error": str(e)}

    def _mock_response(self, system_prompt: str, user_prompt: str) -> Dict[str, Any]:
        # Simple mock logic based on keywords
        if "AutoClassifier" in system_prompt:
            return {
                "category": "Food",
                "confidence": 0.95,
                "tags": ["mock", "food"],
                "gl_code": "101"
            }
        elif "ReceiptOCR" in system_prompt:
            return {
                "merchant": "Mock Merchant",
                "amount": 100.0,
                "currency": "INR",
                "date": "2025-11-28",
                "items": []
            }
        return {"message": "Mock response"}
