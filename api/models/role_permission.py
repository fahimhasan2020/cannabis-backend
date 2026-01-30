from django.db import models
from .user import User


class Permission(models.Model):
    name = models.CharField(max_length=255, unique=True)
    feature = models.JSONField()  # List of features
    status = models.CharField(max_length=20, choices=[('active', 'Active'), ('inactive', 'Inactive')], default='active')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name


class Role(models.Model):
    name = models.CharField(max_length=255, unique=True)
    vendor = models.ForeignKey(User, on_delete=models.CASCADE, related_name='vendor_roles')
    permission = models.JSONField()  # List of permission names
    status = models.CharField(max_length=20, choices=[('active', 'Active'), ('inactive', 'Inactive')], default='active')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name
