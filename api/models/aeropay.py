from django.db import models
from .user import User


class AeroPayMerchantAccountSetting(models.Model):
    SCOPE_CHOICES = [('merchant', 'Merchant'), ('user', 'User'), ('userForMerchant', 'User For Merchant')]
    TYPE_CHOICES = [('vendor', 'Vendor'), ('admin', 'Admin')]

    api_key = models.CharField(max_length=255)
    api_secret = models.CharField(max_length=255)
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    scope = models.CharField(max_length=30, choices=SCOPE_CHOICES, default='merchant')
    type = models.CharField(max_length=20, choices=TYPE_CHOICES, default='vendor')
    merchant_id = models.CharField(max_length=255)
    status = models.CharField(max_length=20, choices=[('active', 'Active'), ('inactive', 'Inactive')], default='active')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)


class AeroPayUserAccount(models.Model):
    TYPE_CHOICES = [('consumer', 'Consumer'), ('business', 'Business')]

    aeropay_user_id = models.CharField(max_length=100)  # External AeroPay user ID
    first_name = models.CharField(max_length=255, blank=True)
    last_name = models.CharField(max_length=255, blank=True)
    email = models.EmailField(blank=True)
    phone = models.CharField(max_length=50, blank=True)
    bank_accounts = models.JSONField(default=list)
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='aeropay_account')
    associated_merchant = models.ForeignKey(User, on_delete=models.CASCADE, null=True, blank=True, related_name='aeropay_merchant_users')
    type = models.CharField(max_length=20, choices=TYPE_CHOICES, default='consumer')
    aeropass_uuid = models.CharField(max_length=255, blank=True)
    status = models.CharField(max_length=20, choices=[('active', 'Active'), ('inactive', 'Inactive')], default='active')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
