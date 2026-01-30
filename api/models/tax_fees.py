from django.db import models
from .user import User


class TaxAndFees(models.Model):
    vendor = models.ForeignKey(User, on_delete=models.CASCADE)
    processing_fee = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    multiplier = models.DecimalField(max_digits=10, decimal_places=2, default=2.6)
    state_excise_tax = models.DecimalField(max_digits=10, decimal_places=2, default=15)
    state_tax = models.DecimalField(max_digits=10, decimal_places=2, default=15)
    local_excise_tax = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    state = models.CharField(max_length=50, blank=True)
    created_by = models.CharField(max_length=100, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)


class Fees(models.Model):
    min_subtotal = models.DecimalField(max_digits=10, decimal_places=2)
    max_subtotal = models.DecimalField(max_digits=10, decimal_places=2)
    pickup_fee_droppz = models.DecimalField(max_digits=10, decimal_places=2)
    self_delivery_fee_droppz = models.DecimalField(max_digits=10, decimal_places=2)
    vendor_delivery_fee = models.DecimalField(max_digits=10, decimal_places=2)
