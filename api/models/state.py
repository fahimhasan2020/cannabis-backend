from django.db import models


class State(models.Model):
    state_code = models.CharField(max_length=10)
    state_name = models.CharField(max_length=100)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.state_code} - {self.state_name}"
