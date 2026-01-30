from django.db import models
from .user import User


class NotificationEvent(models.Model):
    event_name = models.CharField(max_length=255)
    description = models.TextField()
    users = models.JSONField(default=list)  # List of user IDs
    created_by = models.ForeignKey(User, on_delete=models.CASCADE)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)


class NotificationCampaign(models.Model):
    STATUS_CHOICES = [
        ('draft', 'Draft'), ('scheduled', 'Scheduled'), ('active', 'Active'),
        ('completed', 'Completed'), ('cancelled', 'Cancelled'), ('failed', 'Failed'), ('queued', 'Queued'),
    ]
    ELIGIBLE_CHOICES = [('all', 'All'), ('specific', 'Specific'), ('segment', 'Segment')]

    notification_image = models.CharField(max_length=500, default='')
    notification_title = models.CharField(max_length=255)
    notification_message = models.TextField()
    backgroundColor = models.CharField(max_length=20, default='#FFFFFF')
    textColor = models.CharField(max_length=20, default='#000000')
    action_url = models.URLField(blank=True)
    campaign_name = models.CharField(max_length=255)
    campaign_description = models.TextField(blank=True)
    eligible_user = models.CharField(max_length=20, choices=ELIGIBLE_CHOICES, default='all')
    campaign_start_date = models.DateField()
    time_zone = models.CharField(max_length=50, default='UTC')
    campaign_start_time = models.CharField(max_length=10)
    campaign_start_date_time = models.CharField(max_length=50, blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='draft')
    created_by = models.ForeignKey(User, on_delete=models.CASCADE)
    events = models.ManyToManyField(NotificationEvent, blank=True)
    targeted_users = models.JSONField(default=list)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
