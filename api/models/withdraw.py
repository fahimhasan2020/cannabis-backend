from django.db import models
from .user import User


class Withdraw(models.Model):
    STATUS_CHOICES = [('processing', 'Processing'), ('cancelled', 'Cancelled'), ('completed', 'Completed')]

    user = models.ForeignKey(User, on_delete=models.CASCADE)
    payment_method = models.JSONField(default=dict)
    withdraw_amount = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='processing')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
