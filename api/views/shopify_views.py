from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from ..models import ShopifyMerchantAccount
from ..utils import success_response_with_data


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def setup_shopify_merchant(request):
    data = request.data
    acc, _ = ShopifyMerchantAccount.objects.update_or_create(
        user=request.user,
        defaults={
            'api_key': data.get('apiKey', ''),
            'base_url': data.get('baseUrl', ''),
        }
    )
    return success_response_with_data('Shopify merchant setup', {'id': acc.id})


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_shopify_merchant(request):
    try:
        acc = ShopifyMerchantAccount.objects.get(user=request.user)
    except ShopifyMerchantAccount.DoesNotExist:
        return success_response_with_data('Shopify merchant', {})
    return success_response_with_data('Shopify merchant', {'id': acc.id})
