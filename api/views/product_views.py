from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from ..models import CannabisProduct, AccessoriesProduct, SeedProduct, Product, Category
from ..serializers import CannabisProductSerializer, AccessoriesProductSerializer, SeedProductSerializer
from ..utils import success_response_with_data, error_response, not_found_response


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_cannabis_product(request):
    data = request.data
    product_id = CannabisProduct.objects.count() + 1000000
    prod = CannabisProduct.objects.create(
        product_id=product_id,
        name=data['name'],
        description=data.get('description', ''),
        shop_category_id=data['shopCategory'],
        category_id=data['category'],
        vendor=request.user,
        variants=data.get('variants', []),
        images=data.get('images', []),
        tags=data.get('tags', []),
    )
    return success_response_with_data('Product added', CannabisProductSerializer(prod).data)


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_cannabis_product(request, id):
    try:
        prod = CannabisProduct.objects.get(product_id=id, vendor=request.user)
    except CannabisProduct.DoesNotExist:
        return not_found_response('Product not found')
    data = request.data
    prod.name = data.get('name', prod.name)
    prod.description = data.get('description', prod.description)
    prod.variants = data.get('variants', prod.variants)
    prod.images = data.get('images', prod.images)
    prod.status = data.get('status', prod.status)
    prod.save()
    return success_response_with_data('Product updated', CannabisProductSerializer(prod).data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_cannabis_products(request):
    prods = CannabisProduct.objects.filter(vendor=request.user)
    return success_response_with_data('Products', CannabisProductSerializer(prods, many=True).data)


@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_cannabis_product(request, id):
    try:
        CannabisProduct.objects.get(product_id=id).delete()
    except CannabisProduct.DoesNotExist:
        return not_found_response('Product not found')
    return success_response_with_data('Product deleted', None)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def cannabis_product_details(request, id):
    try:
        prod = CannabisProduct.objects.get(product_id=id)
    except CannabisProduct.DoesNotExist:
        return not_found_response('Product not found')
    return success_response_with_data('Product details', CannabisProductSerializer(prod).data)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_accessories_product(request):
    data = request.data
    product_id = AccessoriesProduct.objects.count() + 1000000
    prod = AccessoriesProduct.objects.create(
        product_id=product_id,
        name=data['name'],
        description=data.get('description', ''),
        shop_category_id=data['shopCategory'],
        category_id=data['category'],
        vendor=request.user,
        variants=data.get('variants', []),
        images=data.get('images', []),
    )
    return success_response_with_data('Product added', AccessoriesProductSerializer(prod).data)


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_accessories_product(request, id):
    try:
        prod = AccessoriesProduct.objects.get(product_id=id, vendor=request.user)
    except AccessoriesProduct.DoesNotExist:
        return not_found_response('Product not found')
    data = request.data
    prod.name = data.get('name', prod.name)
    prod.description = data.get('description', prod.description)
    prod.variants = data.get('variants', prod.variants)
    prod.images = data.get('images', prod.images)
    prod.save()
    return success_response_with_data('Product updated', AccessoriesProductSerializer(prod).data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_accessories_products(request):
    prods = AccessoriesProduct.objects.filter(vendor=request.user)
    return success_response_with_data('Products', AccessoriesProductSerializer(prods, many=True).data)


@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_accessories_product(request, id):
    try:
        AccessoriesProduct.objects.get(product_id=id).delete()
    except AccessoriesProduct.DoesNotExist:
        return not_found_response('Product not found')
    return success_response_with_data('Product deleted', None)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_seed_product(request):
    data = request.data
    product_id = SeedProduct.objects.count() + 1000000
    prod = SeedProduct.objects.create(
        product_id=product_id,
        name=data['name'],
        description=data.get('description', ''),
        shop_category_id=data['shopCategory'],
        category_id=data['category'],
        vendor=request.user,
        variants=data.get('variants', []),
        images=data.get('images', []),
    )
    return success_response_with_data('Product added', SeedProductSerializer(prod).data)


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_seed_product(request, id):
    try:
        prod = SeedProduct.objects.get(product_id=id, vendor=request.user)
    except SeedProduct.DoesNotExist:
        return not_found_response('Product not found')
    data = request.data
    prod.name = data.get('name', prod.name)
    prod.description = data.get('description', prod.description)
    prod.variants = data.get('variants', prod.variants)
    prod.save()
    return success_response_with_data('Product updated', SeedProductSerializer(prod).data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_seed_products(request):
    prods = SeedProduct.objects.filter(vendor=request.user)
    return success_response_with_data('Products', SeedProductSerializer(prods, many=True).data)


@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_seed_product(request, id):
    try:
        SeedProduct.objects.get(product_id=id).delete()
    except SeedProduct.DoesNotExist:
        return not_found_response('Product not found')
    return success_response_with_data('Product deleted', None)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def product_details(request, id):
    for Model, Serializer in [(CannabisProduct, CannabisProductSerializer), (AccessoriesProduct, AccessoriesProductSerializer), (SeedProduct, SeedProductSerializer)]:
        try:
            prod = Model.objects.get(product_id=id)
            return success_response_with_data('Product details', Serializer(prod).data)
        except Model.DoesNotExist:
            continue
    return not_found_response('Product not found')


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_temp_metrc_products(request):
    from ..models import TempMetrcProduct
    prods = TempMetrcProduct.objects.filter(vendor=request.user)
    return success_response_with_data('Temp METRC products', list(prods.values()))


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def cannabis_filter_products(request):
    prods = CannabisProduct.objects.filter(status='active')
    return success_response_with_data('Products', CannabisProductSerializer(prods[:50], many=True).data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def accessories_filter_products(request):
    prods = AccessoriesProduct.objects.filter(status='active')
    return success_response_with_data('Products', AccessoriesProductSerializer(prods[:50], many=True).data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def seed_filter_products(request):
    prods = SeedProduct.objects.filter(status='active')
    return success_response_with_data('Products', SeedProductSerializer(prods[:50], many=True).data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def store_wise_product_list(request):
    vendor_id = request.query_params.get('vendorId')
    if vendor_id:
        cannabis = list(CannabisProduct.objects.filter(vendor_id=vendor_id).values())
        accessories = list(AccessoriesProduct.objects.filter(vendor_id=vendor_id).values())
        seeds = list(SeedProduct.objects.filter(vendor_id=vendor_id).values())
    else:
        cannabis = list(CannabisProduct.objects.all()[:20].values())
        accessories = list(AccessoriesProduct.objects.all()[:20].values())
        seeds = list(SeedProduct.objects.all()[:20].values())
    return success_response_with_data('Products', {'cannabis': cannabis, 'accessories': accessories, 'seeds': seeds})


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def filter_wise_product_list(request):
    return store_wise_product_list(request)


@api_view(['GET'])
def shop_category_wise_product_list(request):
    prods = list(CannabisProduct.objects.filter(status='active')[:20].values()) + list(AccessoriesProduct.objects.filter(status='active')[:20].values()) + list(SeedProduct.objects.filter(status='active')[:20].values())
    return success_response_with_data('Products', prods)


@api_view(['GET'])
def shop_category_category_wise_product_list(request):
    return shop_category_wise_product_list(request)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_brand_list(request):
    brands = CannabisProduct.objects.values_list('brand_name', flat=True).distinct()
    return success_response_with_data('Brands', list(brands))
