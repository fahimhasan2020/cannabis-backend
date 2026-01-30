from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from ..models import Favorite, SaveProduct
from ..utils import success_response_with_data, error_response, not_found_response


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_favorite_product(request):
    data = request.data
    product_id = data.get('productId')
    if Favorite.objects.filter(customer=request.user, product_id=product_id).exists():
        return error_response('Product already in favorites')
    fav = Favorite.objects.create(customer=request.user, product_id=product_id, favorite_type='product')
    return success_response_with_data('Product added to favorites', {'id': fav.id})


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_favorite_store(request):
    data = request.data
    vendor_id = data.get('vendorId')
    if Favorite.objects.filter(customer=request.user, vendor_id=vendor_id).exists():
        return error_response('Store already in favorites')
    fav = Favorite.objects.create(customer=request.user, vendor_id=vendor_id, favorite_type='store')
    return success_response_with_data('Store added to favorites', {'id': fav.id})


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def favorite_product_list(request):
    favs = Favorite.objects.filter(customer=request.user, favorite_type='product')
    return success_response_with_data('Favorite products', [{'id': f.id, 'productId': f.product_id} for f in favs])


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def favorite_store_list(request):
    favs = Favorite.objects.filter(customer=request.user, favorite_type='store')
    return success_response_with_data('Favorite stores', [{'id': f.id, 'vendorId': f.vendor_id} for f in favs])


@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_favorite(request, id):
    try:
        Favorite.objects.get(id=id, customer=request.user).delete()
    except Favorite.DoesNotExist:
        return not_found_response('Not found')
    return success_response_with_data('Favorite removed', None)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def subscriber_store_list(request):
    favs = Favorite.objects.filter(favorite_type='store', vendor=request.user)
    return success_response_with_data('Subscribers', [{'id': f.id, 'customerId': f.customer_id} for f in favs])


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def save_product(request):
    data = request.data
    product_id = data.get('productId')
    if SaveProduct.objects.filter(customer=request.user, product_id=product_id).exists():
        return error_response('Product already saved')
    sp = SaveProduct.objects.create(customer=request.user, product_id=product_id)
    return success_response_with_data('Product saved', {'id': sp.id})


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def save_product_list(request):
    sps = SaveProduct.objects.filter(customer=request.user)
    return success_response_with_data('Saved products', [{'id': s.id, 'productId': s.product_id} for s in sps])


@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_save_product(request, id):
    try:
        SaveProduct.objects.get(id=id, customer=request.user).delete()
    except SaveProduct.DoesNotExist:
        return not_found_response('Not found')
    return success_response_with_data('Saved product removed', None)
