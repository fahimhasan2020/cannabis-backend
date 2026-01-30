from django.db import models
from .category import Category


class SubCategory(models.Model):
    name = models.CharField(max_length=255, unique=True)
    icon = models.CharField(max_length=255)
    order_number = models.IntegerField()
    category = models.ForeignKey(Category, on_delete=models.CASCADE)
    status = models.CharField(max_length=20, choices=[('active', 'Active'), ('inactive', 'Inactive')], default='active')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name
