"""Role-based permissions for multivendor ecommerce API."""
from rest_framework.permissions import BasePermission


class RolePermission(BasePermission):
    """Allow access only to users with specified roles."""
    allowed_roles = []

    def has_permission(self, request, view):
        if not request.user or not request.user.is_authenticated:
            return False
        role = getattr(request.user, 'performing_role', None)
        return role in self.allowed_roles if role else False
