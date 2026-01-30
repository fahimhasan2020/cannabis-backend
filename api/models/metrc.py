from django.db import models
from .user import User


class MetrcAdminMerchantAccount(models.Model):
    metrc_vendor_api_key = models.CharField(max_length=255, unique=True)
    state = models.CharField(max_length=50, unique=True)
    sandbox_url = models.URLField(unique=True)
    status = models.CharField(max_length=20, choices=[('active', 'Active'), ('inactive', 'Inactive')], default='active')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)


class MetrcVendorMerchantAccount(models.Model):
    metrc_user_api_key = models.CharField(max_length=255)
    license_number = models.CharField(max_length=255)
    metrc_vendor = models.ForeignKey(MetrcAdminMerchantAccount, on_delete=models.CASCADE)
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    status = models.CharField(max_length=20, choices=[('active', 'Active'), ('inactive', 'Inactive')], default='active')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
