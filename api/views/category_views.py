from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response

from ..models import Category
from ..serializers import CategorySerializer
from ..utils import success_response_with_data, error_response, not_found_response


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_category(request):
    data = request.data
    cat = Category.objects.create(
        name=data['name'],
        icon=data.get('icon', ''),
        order_number=data['orderNumber'],
        shop_category_id=data['shopCategory'],
        status=data.get('status', 'active'),
    )
    return success_response_with_data('Category added', CategorySerializer(cat).data)


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_category(request, id):
    try:
        cat = Category.objects.get(id=id)
    except Category.DoesNotExist:
        return not_found_response('Category not found')
    data = request.data
    cat.name = data.get('name', cat.name)
    cat.icon = data.get('icon', cat.icon)
    cat.order_number = data.get('orderNumber', cat.order_number)
    cat.shop_category_id = data.get('shopCategory', cat.shop_category_id)
    cat.status = data.get('status', cat.status)
    cat.save()
    return success_response_with_data('Category updated', CategorySerializer(cat).data)


@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_category(request, id):
    try:
        Category.objects.get(id=id).delete()
    except Category.DoesNotExist:
        return not_found_response('Category not found')
    return success_response_with_data('Category deleted', None)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_all_category(request):
    cats = Category.objects.all().order_by('order_number')
    return success_response_with_data('Category list', CategorySerializer(cats, many=True).data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_active_category_by_category_id(request):
    cat_id = request.query_params.get('categoryId')
    shop_cat_id = request.query_params.get('shopCategoryId')
    qs = Category.objects.filter(status='active')
    if cat_id:
        qs = qs.filter(id=cat_id)
    if shop_cat_id:
        qs = qs.filter(shop_category_id=shop_cat_id)
    return success_response_with_data('Categories', CategorySerializer(qs, many=True).data)


@api_view(['GET'])
@permission_classes([AllowAny])
def get_active_category(request):
    cats = Category.objects.filter(status='active').order_by('order_number')
    return success_response_with_data('Active categories', CategorySerializer(cats, many=True).data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def category_details(request, id):
    try:
        cat = Category.objects.get(id=id)
    except Category.DoesNotExist:
        return not_found_response('Category not found')
    return success_response_with_data('Category details', CategorySerializer(cat).data)


@api_view(['GET'])
@permission_classes([AllowAny])
def get_active_category_by_shop_category_id(request, id):
    cats = Category.objects.filter(shop_category_id=id, status='active').order_by('order_number')
    return success_response_with_data('Categories', CategorySerializer(cats, many=True).data)
