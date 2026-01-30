from django.db import models
from .user import User


class ShopifyMerchantAccount(models.Model):
    api_key = models.CharField(max_length=255)
    base_url = models.CharField(max_length=500)
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    status = models.CharField(max_length=20, choices=[('active', 'Active'), ('inactive', 'Inactive')], default='active')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
