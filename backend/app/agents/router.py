from typing import Dict, Any, List
from .base import BaseAgent
from .receipt_ocr import ReceiptOCRAgent
from .auto_classifier import AutoClassifierAgent
from .split_agent import SplitAgent
from .subscription_manager import SubscriptionManagerAgent
from .ghost_hunter import GhostExpenseHunterAgent
from .pre_decision import PreDecisionAgent
from .cash_balancer import CashBalancerAgent

class AgentRouter:
    def __init__(self):
        self.agents: Dict[str, BaseAgent] = {}
        self.register_agent(ReceiptOCRAgent())
        self.register_agent(AutoClassifierAgent())
        self.register_agent(SplitAgent())
        self.register_agent(SubscriptionManagerAgent())
        self.register_agent(GhostExpenseHunterAgent())
        self.register_agent(PreDecisionAgent())
        self.register_agent(CashBalancerAgent())

    def register_agent(self, agent: BaseAgent):
        self.agents[agent.name] = agent

    async def route(self, task: str, context: Dict[str, Any]) -> List[Dict[str, Any]]:
        # This is where the LLM would decide which agents to call.
        # For now, we'll implement a simple keyword-based routing or mock it.
        
        # Mock routing logic
        tool_calls = []
        if "receipt" in task.lower() or "image" in task.lower():
            tool_calls.append({"tool": "ReceiptOCR", "input": context})
        elif "split" in task.lower():
            tool_calls.append({"tool": "SplitAgent", "input": context})
        
        return tool_calls

    async def execute_tool_calls(self, tool_calls: List[Dict[str, Any]]) -> Dict[str, Any]:
        results = {}
        for call in tool_calls:
            tool_name = call["tool"]
            input_data = call["input"]
            if tool_name in self.agents:
                results[tool_name] = await self.agents[tool_name].process(input_data)
            else:
                results[tool_name] = {"error": f"Agent {tool_name} not found"}
        return results
