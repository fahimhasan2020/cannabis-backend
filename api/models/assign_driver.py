from django.db import models
from .user import User


class AssignDriver(models.Model):
    STATUS_CHOICES = [
        ('pending', 'Pending'), ('accept', 'Accept'), ('delivered', 'Delivered'),
        ('completed', 'Completed'), ('ready_for_pickup', 'Ready for Pickup'),
        ('cancelled', 'Cancelled'), ('hold', 'Hold'), ('pickup', 'Pickup'),
    ]

    vendor = models.ForeignKey(User, on_delete=models.CASCADE)
    order_id = models.CharField(max_length=50)  # References Order order_id
    driver = models.ForeignKey(User, on_delete=models.CASCADE, related_name='assigned_orders')
    status = models.CharField(max_length=30, choices=STATUS_CHOICES)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
