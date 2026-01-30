from django.db import models
from .shop_category import ShopCategory


class ShopSubCategory(models.Model):
    name = models.CharField(max_length=255, unique=True)
    label = models.CharField(max_length=255, unique=True)
    icon = models.CharField(max_length=255)
    order_number = models.IntegerField()
    shop_category = models.ForeignKey(ShopCategory, on_delete=models.CASCADE)
    status = models.CharField(max_length=20, choices=[('active', 'Active'), ('inactive', 'Inactive')], default='active')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name
