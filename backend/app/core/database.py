from typing import Dict, Any, List, Optional
from uuid import UUID
from datetime import date
from .supabase import supabase

class Database:
    @staticmethod
    async def create_user(name: str, email: str, persona: str) -> Dict[str, Any]:
        result = supabase.table('users').insert({
            'name': name,
            'email': email,
            'persona': persona
        }).execute()
        return result.data[0] if result.data else {}

    @staticmethod
    async def get_user(user_id: str) -> Optional[Dict[str, Any]]:
        result = supabase.table('users').select('*').eq('id', user_id).execute()
        return result.data[0] if result.data else None

    @staticmethod
    async def create_transaction(
        user_id: str,
        source: str,
        amount: float,
        merchant: str,
        date_val: str,
        category: Optional[str] = None,
        tags: Optional[List[str]] = None,
        raw_text: Optional[str] = None
    ) -> Dict[str, Any]:
        result = supabase.table('transactions').insert({
            'user_id': user_id,
            'source': source,
            'amount': amount,
            'merchant': merchant,
            'date': date_val,
            'category': category,
            'tags': tags or [],
            'raw_text': raw_text
        }).execute()
        return result.data[0] if result.data else {}

    @staticmethod
    async def get_transactions(user_id: str, limit: int = 50) -> List[Dict[str, Any]]:
        result = supabase.table('transactions')\
            .select('*')\
            .eq('user_id', user_id)\
            .order('date', desc=True)\
            .limit(limit)\
            .execute()
        return result.data or []

    @staticmethod
    async def update_transaction(transaction_id: str, updates: Dict[str, Any]) -> Dict[str, Any]:
        result = supabase.table('transactions')\
            .update(updates)\
            .eq('id', transaction_id)\
            .execute()
        return result.data[0] if result.data else {}

    @staticmethod
    async def create_group(name: str, members: List[Dict[str, Any]]) -> Dict[str, Any]:
        # Create group
        group_result = supabase.table('groups').insert({'name': name}).execute()
        if not group_result.data:
            return {}
        
        group_id = group_result.data[0]['id']
        
        # Add members
        for member in members:
            supabase.table('group_members').insert({
                'group_id': group_id,
                'user_id': member['user_id'],
                'share': member['share']
            }).execute()
        
        return group_result.data[0]

    @staticmethod
    async def get_user_groups(user_id: str) -> List[Dict[str, Any]]:
        # Get groups where user is a member
        result = supabase.table('group_members')\
            .select('group_id, groups(*)')\
            .eq('user_id', user_id)\
            .execute()
        
        groups = []
        for item in result.data or []:
            if item.get('groups'):
                groups.append(item['groups'])
        return groups
