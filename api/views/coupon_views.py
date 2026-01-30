from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from ..models import Coupon
from ..serializers import CouponSerializer
from ..utils import success_response_with_data, not_found_response


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_coupon(request):
    data = request.data
    from django.utils import timezone
    from datetime import datetime
    eff = data.get('effectiveDate')
    exp = data.get('expiredDate')
    if isinstance(eff, str):
        eff = datetime.fromisoformat(eff.replace('Z', '+00:00'))
    if isinstance(exp, str):
        exp = datetime.fromisoformat(exp.replace('Z', '+00:00'))
    coupon = Coupon.objects.create(
        coupon_name=data.get('couponName', ''),
        coupon_code=data.get('couponCode', ''),
        discount_percent=data.get('discountPercent', 0),
        effective_date=eff or timezone.now(),
        expired_date=exp or timezone.now(),
    )
    return success_response_with_data('Coupon created', CouponSerializer(coupon).data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_coupons(request):
    coupons = Coupon.objects.all()
    return success_response_with_data('Coupons', CouponSerializer(coupons, many=True).data)


@api_view(['GET', 'PUT', 'DELETE'])
@permission_classes([IsAuthenticated])
def coupon_detail(request, id):
    try:
        coupon = Coupon.objects.get(id=id)
    except Coupon.DoesNotExist:
        return not_found_response('Not found')
    if request.method == 'GET':
        return success_response_with_data('Coupon', CouponSerializer(coupon).data)
    elif request.method == 'PUT':
        data = request.data
        coupon.coupon_name = data.get('couponName', coupon.coupon_name)
        coupon.coupon_code = data.get('couponCode', coupon.coupon_code)
        coupon.discount_percent = data.get('discountPercent', coupon.discount_percent)
        coupon.save()
        return success_response_with_data('Updated', CouponSerializer(coupon).data)
    else:
        coupon.delete()
        return success_response_with_data('Deleted', None)
