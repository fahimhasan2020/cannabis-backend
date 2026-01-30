from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from ..models import TaxAndFees, Fees, State
from ..serializers import TaxAndFeesSerializer, FeesSerializer
from ..utils import success_response_with_data, not_found_response


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_tax_and_fees(request):
    data = request.data
    tax = TaxAndFees.objects.create(
        vendor_id=data.get('vendorId'),
        processing_fee=data.get('processingFee', 0),
        multiplier=data.get('multiplier', 2.6),
        state_excise_tax=data.get('stateExciseTax', 15),
        state_tax=data.get('stateTax', 15),
        local_excise_tax=data.get('localExciseTex', 0),
        state=data.get('state', ''),
    )
    return success_response_with_data('Tax and fees added', TaxAndFeesSerializer(tax).data)


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_tax_and_fees(request, id):
    try:
        tax = TaxAndFees.objects.get(id=id)
    except TaxAndFees.DoesNotExist:
        return not_found_response('Not found')
    data = request.data
    tax.processing_fee = data.get('processingFee', tax.processing_fee)
    tax.multiplier = data.get('multiplier', tax.multiplier)
    tax.state_excise_tax = data.get('stateExciseTax', tax.state_excise_tax)
    tax.state_tax = data.get('stateTax', tax.state_tax)
    tax.save()
    return success_response_with_data('Updated', TaxAndFeesSerializer(tax).data)


@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_tax_and_fees(request, id):
    try:
        TaxAndFees.objects.get(id=id).delete()
    except TaxAndFees.DoesNotExist:
        return not_found_response('Not found')
    return success_response_with_data('Deleted', None)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_all_tax_and_fees(request):
    taxes = TaxAndFees.objects.all()
    return success_response_with_data('Tax and fees list', TaxAndFeesSerializer(taxes, many=True).data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_tax_and_fees_by_id(request, id):
    try:
        tax = TaxAndFees.objects.get(id=id)
    except TaxAndFees.DoesNotExist:
        return not_found_response('Not found')
    return success_response_with_data('Tax and fees', TaxAndFeesSerializer(tax).data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_all_states(request):
    states = State.objects.all()
    return success_response_with_data('States', [{'id': s.id, 'stateCode': s.state_code, 'stateName': s.state_name} for s in states])


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_fee_tier(request):
    data = request.data
    fee = Fees.objects.create(
        min_subtotal=data.get('minSubtotal', 0),
        max_subtotal=data.get('maxSubtotal', 0),
        pickup_fee_droppz=data.get('pickupFeeDroppz', 0),
        self_delivery_fee_droppz=data.get('selfDeliveryFeeDroppz', 0),
        vendor_delivery_fee=data.get('vendorDeliveryFee', 0),
    )
    return success_response_with_data('Fee tier created', FeesSerializer(fee).data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_all_fee_tiers(request):
    fees = Fees.objects.all()
    return success_response_with_data('Fee tiers', FeesSerializer(fees, many=True).data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_fee_tier_by_id(request, id):
    try:
        fee = Fees.objects.get(id=id)
    except Fees.DoesNotExist:
        return not_found_response('Not found')
    return success_response_with_data('Fee tier', FeesSerializer(fee).data)


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_fee_tier(request, id):
    try:
        fee = Fees.objects.get(id=id)
    except Fees.DoesNotExist:
        return not_found_response('Not found')
    data = request.data
    fee.min_subtotal = data.get('minSubtotal', fee.min_subtotal)
    fee.max_subtotal = data.get('maxSubtotal', fee.max_subtotal)
    fee.pickup_fee_droppz = data.get('pickupFeeDroppz', fee.pickup_fee_droppz)
    fee.self_delivery_fee_droppz = data.get('selfDeliveryFeeDroppz', fee.self_delivery_fee_droppz)
    fee.vendor_delivery_fee = data.get('vendorDeliveryFee', fee.vendor_delivery_fee)
    fee.save()
    return success_response_with_data('Updated', FeesSerializer(fee).data)


@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_fee_tier(request, id):
    try:
        Fees.objects.get(id=id).delete()
    except Fees.DoesNotExist:
        return not_found_response('Not found')
    return success_response_with_data('Deleted', None)
