from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response

from ..models import ShopCategory
from ..serializers import ShopCategorySerializer
from ..utils import success_response_with_data, not_found_response


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_shop_category(request):
    data = request.data
    cat = ShopCategory.objects.create(
        name=data['name'],
        label=data['label'],
        icon=data.get('icon', ''),
        status=data.get('status', 'active'),
    )
    return success_response_with_data('Shop category added', ShopCategorySerializer(cat).data)


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_shop_category(request, id):
    try:
        cat = ShopCategory.objects.get(id=id)
    except ShopCategory.DoesNotExist:
        return not_found_response('Shop category not found')
    data = request.data
    cat.name = data.get('name', cat.name)
    cat.label = data.get('label', cat.label)
    cat.icon = data.get('icon', cat.icon)
    cat.status = data.get('status', cat.status)
    cat.save()
    return success_response_with_data('Shop category updated', ShopCategorySerializer(cat).data)


@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_shop_category(request, id):
    try:
        ShopCategory.objects.get(id=id).delete()
    except ShopCategory.DoesNotExist:
        return not_found_response('Shop category not found')
    return success_response_with_data('Deleted', None)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_shop_category(request):
    cats = ShopCategory.objects.all()
    return success_response_with_data('Shop category list', ShopCategorySerializer(cats, many=True).data)


@api_view(['GET'])
@permission_classes([AllowAny])
def get_active_shop_category(request):
    cats = ShopCategory.objects.filter(status='active')
    return success_response_with_data('Active shop categories', ShopCategorySerializer(cats, many=True).data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def shop_category_details(request, id):
    try:
        cat = ShopCategory.objects.get(id=id)
    except ShopCategory.DoesNotExist:
        return not_found_response('Shop category not found')
    return success_response_with_data('Details', ShopCategorySerializer(cat).data)
