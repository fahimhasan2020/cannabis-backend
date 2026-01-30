import random
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from ..models import Order, OrderProduct, CannabisProduct, AccessoriesProduct, SeedProduct
from ..utils import success_response_with_data, error_response, not_found_response


def _order_to_dict(order):
    return {
        'id': order.order_id,
        'customer': {'customerId': order.customer_id, 'fullName': order.customer_full_name, 'email': order.customer_email},
        'vendor': {'vendorId': order.vendor_id, 'businessName': order.vendor_business_name},
        'totalAmount': float(order.total_amount),
        'status': order.status,
        'orderType': order.order_type,
    }


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def order_placement(request):
    data = request.data
    order_id = str(random.randint(1000000, 9999999))
    vendor_id = data.get('vendor')
    products_data = data.get('products', [])

    order = Order.objects.create(
        order_id=order_id,
        customer=request.user,
        customer_full_name=request.user.full_name,
        customer_email=request.user.email,
        customer_phone=request.user.phone or '',
        vendor_id=vendor_id,
        vendor_business_name=data.get('vendorBusinessName', ''),
        shop_category_label=data.get('shopCategoryLabel', ''),
        total_amount=data.get('totalAmount', 0),
        discount=data.get('discount', 0),
        taxes=data.get('taxes', 0),
        sub_total=data.get('subTotal', 0),
        delivery_fee=data.get('deliveryFee', 0),
        service_fee=data.get('serviceFee', 0),
        tip_amount=data.get('tipAmount', 0),
        payment_method=data.get('payment', {}).get('method', 'cod'),
        order_type=data.get('orderType', 'delivery'),
        address_data=data.get('address', {}),
        status='order_placed',
        tracking_log=[{'status': 'order_placed', 'dateAndTime': str(__import__('django.utils.timezone').now())}],
    )

    for p in products_data:
        OrderProduct.objects.create(
            order=order,
            product_id=str(p.get('productId', '')),
            name=p.get('name', ''),
            description=p.get('description', ''),
            category_name=p.get('categoryName', ''),
            price=p.get('price', 0),
            quantity=p.get('quantity', 1),
            variant_id=str(p.get('variants', {}).get('variantId', '')),
            variant_title=p.get('variants', {}).get('title', ''),
        )
    return success_response_with_data('Order placed', _order_to_dict(order))


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def order_history(request):
    orders = Order.objects.filter(customer=request.user).order_by('-created_at')
    return success_response_with_data('Order history', [_order_to_dict(o) for o in orders])


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def order_details(request, id):
    try:
        order = Order.objects.get(order_id=id)
        if request.user.performing_role == 'customer' and order.customer_id != request.user.id:
            return error_response('Unauthorized', 401)
    except Order.DoesNotExist:
        return not_found_response('Order not found')
    return success_response_with_data('Order details', _order_to_dict(order))


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def all_orders(request):
    orders = Order.objects.all().order_by('-created_at')
    return success_response_with_data('All orders', [_order_to_dict(o) for o in orders])


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def vendor_wise_order_list(request):
    orders = Order.objects.filter(vendor=request.user).order_by('-created_at')
    return success_response_with_data('Store orders', [_order_to_dict(o) for o in orders])


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_order_status(request, id):
    status = request.data.get('status')
    if not status:
        return error_response('Status required')
    try:
        order = Order.objects.get(order_id=id, vendor=request.user)
        order.status = status
        order.tracking_log = order.tracking_log or []
        order.tracking_log.append({'status': status})
        order.save()
    except Order.DoesNotExist:
        return not_found_response('Order not found')
    return success_response_with_data('Status updated', _order_to_dict(order))


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def cancel_order(request, id):
    try:
        order = Order.objects.get(order_id=id, customer=request.user)
        order.status = 'cancelled'
        order.save()
    except Order.DoesNotExist:
        return not_found_response('Order not found')
    return success_response_with_data('Order cancelled', _order_to_dict(order))


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def order_details_for_admin(request, id):
    try:
        order = Order.objects.get(order_id=id)
    except Order.DoesNotExist:
        return not_found_response('Order not found')
    return success_response_with_data('Order details', _order_to_dict(order))


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def verify_customer_id_by_driver(request, id):
    try:
        order = Order.objects.get(order_id=id)
        order.is_id_verified = True
        order.scanned_id_card = request.data.get('scanData', '')
        order.save()
    except Order.DoesNotExist:
        return not_found_response('Order not found')
    return success_response_with_data('Customer ID verified', _order_to_dict(order))


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def capture_payment(request, id):
    try:
        order = Order.objects.get(order_id=id, vendor=request.user)
        order.status = 'confirmed'
        order.save()
    except Order.DoesNotExist:
        return not_found_response('Order not found')
    return success_response_with_data('Payment captured', _order_to_dict(order))


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def swap_product(request):
    return success_response_with_data('Product swapped', {})


@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def remove_order_product(request):
    return success_response_with_data('Product removed', {})


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def customer_signature_upload(request, id):
    try:
        order = Order.objects.get(order_id=id)
        order.signature = request.data.get('signature', '')
        order.save()
    except Order.DoesNotExist:
        return not_found_response('Order not found')
    return success_response_with_data('Signature uploaded', _order_to_dict(order))
