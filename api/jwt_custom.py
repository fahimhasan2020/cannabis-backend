"""Custom JWT token with performing_role claim."""
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer


class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        token['email'] = user.email
        token['performing_role'] = getattr(user, 'performing_role', 'customer')
        return token
