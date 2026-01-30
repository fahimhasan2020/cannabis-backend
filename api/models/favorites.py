from django.db import models
from .user import User


class Favorite(models.Model):
    TYPE_CHOICES = [('product', 'Product'), ('store', 'Store')]

    customer = models.ForeignKey(User, on_delete=models.CASCADE)
    product_id = models.BigIntegerField(null=True, blank=True)
    vendor = models.ForeignKey(User, on_delete=models.CASCADE, null=True, blank=True, related_name='favorited_by')
    favorite_type = models.CharField(max_length=20, choices=TYPE_CHOICES)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)


class SaveProduct(models.Model):
    customer = models.ForeignKey(User, on_delete=models.CASCADE)
    product_id = models.BigIntegerField()
    status = models.CharField(max_length=20, choices=[('active', 'Active'), ('inactive', 'Inactive')], default='active')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
