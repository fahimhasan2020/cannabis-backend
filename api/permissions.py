"""Role-based permissions for multivendor ecommerce API."""
from rest_framework.permissions import BasePermission

ALLOWED_ROLES = {
    'admin': 'admin',
    'vendor': 'vendor',
    'cannabis': 'cannabis',
    'accessories': 'accessories',
    'smoke': 'smoke',
    'brand': 'brand',
    'seed': 'seeds',
    'customer': 'customer',
    'driver': 'driver',
}


class RolePermission(BasePermission):
    """Allow access only to users with specified roles."""
    allowed_roles = []

    def has_permission(self, request, view):
        if not request.user or not request.user.is_authenticated:
            return False
        role = getattr(request.user, 'performing_role', None)
        if not role:
            return False
        return role in self.allowed_roles


class AuthenticatedPermission(BasePermission):
    """Allow any authenticated user."""
    def has_permission(self, request, view):
        return request.user and request.user.is_authenticated


class ApprovedUserPermission(RolePermission):
    """Allow only approved/active users with specified roles."""
    def has_permission(self, request, view):
        if not super().has_permission(request, view):
            return False
        status = getattr(request.user, 'status', None)
        return status in ('approved', 'active')


class EmailVerifiedPermission(RolePermission):
    """Allow users with email_verified, document_submitted, approved, or active status."""
    def has_permission(self, request, view):
        if not super().has_permission(request, view):
            return False
        status = getattr(request.user, 'status', None)
        return status in ('email_verified', 'document_submitted', 'approved', 'active')


def role_required(*roles):
    """Decorator/factory for role-based permission class."""
    class Permission(RolePermission):
        allowed_roles = list(roles)
    return Permission
