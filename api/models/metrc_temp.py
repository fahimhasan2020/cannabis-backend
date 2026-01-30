from django.db import models
from .user import User
from .category import Category


class TempMergingMetrcCat(models.Model):
    metrc_category = models.CharField(max_length=255)
    droppz_category = models.ForeignKey(Category, on_delete=models.CASCADE)
    vendor = models.ForeignKey(User, on_delete=models.CASCADE)
    created_by = models.CharField(max_length=100, default='vendor')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
