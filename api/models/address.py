from django.db import models
from .user import User


class Address(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    street_number = models.CharField(max_length=255)
    state = models.CharField(max_length=100)
    county = models.CharField(max_length=100, blank=True)
    radius = models.CharField(max_length=50, blank=True)
    description = models.TextField(blank=True)
    default_address = models.BooleanField(default=False)
    apartment = models.CharField(max_length=100, blank=True)
    latitude = models.CharField(max_length=50)
    longitude = models.CharField(max_length=50)
    latitude_delta = models.CharField(max_length=50, blank=True)
    longitude_delta = models.CharField(max_length=50, blank=True)
    name = models.CharField(max_length=255)
    phone = models.CharField(max_length=50)
    status = models.CharField(max_length=20, choices=[('active', 'Active'), ('inactive', 'Inactive'), ('deleted', 'Deleted')], default='active')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.name} - {self.street_number}"
