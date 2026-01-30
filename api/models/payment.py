from django.db import models
from .user import User


class PaymentMethod(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    name = models.CharField(max_length=255)
    account_number = models.CharField(max_length=100)
    status = models.CharField(max_length=20, choices=[('active', 'Active'), ('inactive', 'Inactive')], default='active')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)


class PaymentProcessing(models.Model):
    STATUS_CHOICES = [('processing', 'Processing'), ('accept', 'Accept')]

    customer = models.ForeignKey(User, on_delete=models.CASCADE, related_name='payment_as_customer')
    vendor = models.ForeignKey(User, on_delete=models.CASCADE, related_name='payment_as_vendor')
    transaction_data = models.JSONField(default=dict)
    amount = models.CharField(max_length=50, blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='processing')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
