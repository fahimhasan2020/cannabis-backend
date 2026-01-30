from django.db import models


class Coupon(models.Model):
    coupon_name = models.CharField(max_length=255)
    coupon_code = models.CharField(max_length=100)
    discount_percent = models.DecimalField(max_digits=5, decimal_places=2)
    effective_date = models.DateTimeField()
    expired_date = models.DateTimeField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
