from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response

from ..models import ShopSubCategory
from ..serializers import ShopSubCategorySerializer
from ..utils import success_response_with_data, not_found_response


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_shop_sub_category(request):
    data = request.data
    cat = ShopSubCategory.objects.create(
        name=data['name'],
        label=data['label'],
        icon=data['icon'],
        order_number=data['orderNumber'],
        shop_category_id=data['shopCategory'],
        status=data.get('status', 'active'),
    )
    return success_response_with_data('Shop sub category added', ShopSubCategorySerializer(cat).data)


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_shop_sub_category(request, id):
    try:
        cat = ShopSubCategory.objects.get(id=id)
    except ShopSubCategory.DoesNotExist:
        return not_found_response('Not found')
    data = request.data
    cat.name = data.get('name', cat.name)
    cat.label = data.get('label', cat.label)
    cat.icon = data.get('icon', cat.icon)
    cat.order_number = data.get('orderNumber', cat.order_number)
    cat.shop_category_id = data.get('shopCategory', cat.shop_category_id)
    cat.status = data.get('status', cat.status)
    cat.save()
    return success_response_with_data('Updated', ShopSubCategorySerializer(cat).data)


@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_shop_sub_category(request, id):
    try:
        ShopSubCategory.objects.get(id=id).delete()
    except ShopSubCategory.DoesNotExist:
        return not_found_response('Not found')
    return success_response_with_data('Deleted', None)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_all_shop_sub_category(request):
    cats = ShopSubCategory.objects.all().order_by('order_number')
    return success_response_with_data('List', ShopSubCategorySerializer(cats, many=True).data)


@api_view(['GET'])
@permission_classes([AllowAny])
def get_active_shop_sub_category(request):
    cats = ShopSubCategory.objects.filter(status='active').order_by('order_number')
    return success_response_with_data('Active list', ShopSubCategorySerializer(cats, many=True).data)


@api_view(['GET'])
@permission_classes([AllowAny])
def get_active_shop_sub_category_by_label(request):
    label = request.query_params.get('shopCategoryLabel')
    if label:
        cats = ShopSubCategory.objects.filter(shop_category__label=label, status='active')
    else:
        cats = ShopSubCategory.objects.filter(status='active')
    return success_response_with_data('List', ShopSubCategorySerializer(cats, many=True).data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def shop_sub_category_details(request, id):
    try:
        cat = ShopSubCategory.objects.get(id=id)
    except ShopSubCategory.DoesNotExist:
        return not_found_response('Not found')
    return success_response_with_data('Details', ShopSubCategorySerializer(cat).data)
