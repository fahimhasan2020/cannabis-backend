import random
import jwt
from django.conf import settings
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.views import TokenObtainPairView

from ..models import User, VendorUser
from ..serializers import UserRegisterSerializer, VendorRegisterSerializer, LoginSerializer, VerifyOTPSerializer
from ..utils import success_response_with_data, error_response
from ..jwt_custom import CustomTokenObtainPairSerializer


class CustomTokenObtainPairView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer


@api_view(['POST'])
@permission_classes([AllowAny])
def register(request):
    ser = UserRegisterSerializer(data=request.data)
    if not ser.is_valid():
        return error_response(ser.errors, 400)
    data = ser.validated_data
    email = data['email'].lower()
    if VendorUser.objects.filter(email=email).exists():
        return error_response('Email Already Exists!')
    if User.objects.filter(email=email).exists():
        return error_response('Email Already Exists!')

    role = data.get('role', 'customer')
    code = random.randint(100000, 999999) if data['verification_type'] == 'otp' else None

    user = User.objects.create(
        full_name=data['full_name'],
        email=email,
        performing_role=role,
        role=[role],
        status='pending',
        verification_code=str(code) if code else '',
        verification_status='active',
    )
    user.set_password(data['password'])
    if data.get('phone'):
        user.phone = data['phone']
    if data.get('shop_sub_category'):
        from ..models import ShopSubCategory
        try:
            user.shop_sub_category_id = data['shop_sub_category']
        except ShopSubCategory.DoesNotExist:
            pass
    if data.get('address'):
        addr = data['address']
        user.street_number = addr.get('streetNumber', '')
        user.address_state = addr.get('state', '')
        user.latitude = addr.get('google', {}).get('latitude', '')
        user.longitude = addr.get('google', {}).get('longitude', '')
    user.save()

    refresh = RefreshToken.for_user(user)
    refresh['performing_role'] = user.performing_role
    access_token = str(refresh.access_token)

    user.logged_in_devices = [{'refreshToken': str(refresh), 'status': 'active'}]
    user.access_token = access_token
    user.save(update_fields=['logged_in_devices', 'access_token'])

    result = {
        'id': user.id,
        'fullName': user.full_name,
        'email': user.email,
        'phone': user.phone or '',
        'role': user.role,
        'accessToken': access_token,
        'status': user.status,
        'performingRole': user.performing_role,
    }
    if code:
        result['code'] = code
    if data['verification_type'] == 'link':
        result['emailVerifyLink'] = f"{getattr(settings, 'VENDOR_BASE_URL', '')}/verify-account/{access_token}"
    return Response({'success': True, 'message': 'Your account has been created, please verify your email address and get access.', 'data': result}, status=201)


@api_view(['POST'])
@permission_classes([AllowAny])
def vendor_register(request):
    ser = VendorRegisterSerializer(data=request.data)
    if not ser.is_valid():
        return error_response(ser.errors, 400)
    data = ser.validated_data
    email = data['email'].lower()
    if VendorUser.objects.filter(email=email).exists() or User.objects.filter(email=email).exists():
        return error_response('Email Already Exists!')

    role = data['role']
    code = random.randint(100000, 999999) if data['verification_type'] == 'otp' else None

    user = User.objects.create(
        full_name=data['full_name'],
        email=email,
        performing_role=role,
        role=[role],
        status='pending',
        business_name=data['business_name'],
        store_type=data.get('store_type', ''),
        verification_code=str(code) if code else '',
        verification_status='active',
    )
    user.set_password(data['password'])
    user.phone = data.get('phone', '')
    user.shop_sub_category_id = data['shop_sub_category']
    if data.get('business_address'):
        addr = data['business_address']
        user.biz_street_number = addr.get('streetNumber', '')
        user.biz_state = addr.get('state', '')
        user.biz_latitude = addr.get('google', {}).get('latitude', '')
        user.biz_longitude = addr.get('google', {}).get('longitude', '')
    user.save()

    refresh = RefreshToken.for_user(user)
    access_token = str(refresh.access_token)
    user.logged_in_devices = [{'refreshToken': str(refresh), 'status': 'active'}]
    user.access_token = access_token
    user.save(update_fields=['logged_in_devices', 'access_token'])

    result = {
        'id': user.id,
        'fullName': user.full_name,
        'email': user.email,
        'phone': user.phone,
        'businessName': user.business_name,
        'storeType': user.store_type,
        'role': user.role,
        'accessToken': access_token,
        'status': user.status,
        'performingRole': user.performing_role,
    }
    if code:
        result['code'] = code
    return Response({'success': True, 'message': 'Your account has been created, please verify your email address and get access.', 'data': result}, status=201)


@api_view(['POST'])
@permission_classes([AllowAny])
def login(request):
    ser = LoginSerializer(data=request.data)
    if not ser.is_valid():
        return error_response(ser.errors, 400)
    email = ser.validated_data['email'].lower()
    try:
        user = User.objects.get(email=email)
    except User.DoesNotExist:
        return error_response('Invalid credentials')

    if not user.check_password(ser.validated_data['password']):
        return error_response('Invalid credentials')

    if user.status not in ('active', 'approved', 'email_verified', 'document_submitted'):
        return error_response('Account not active')

    refresh = RefreshToken.for_user(user)
    refresh['performing_role'] = user.performing_role
    access = str(refresh.access_token)
    refresh_str = str(refresh)

    user.logged_in_devices = user.logged_in_devices or []
    user.logged_in_devices.append({'refreshToken': refresh_str, 'status': 'active'})
    user.save(update_fields=['logged_in_devices'])

    return Response({
        'success': True,
        'message': 'Login successful',
        'data': {
            'refreshToken': refresh_str,
            'accessToken': access,
            'user': {
                'id': user.id,
                'email': user.email,
                'fullName': user.full_name,
                'performingRole': user.performing_role,
            }
        }
    })


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def logout(request):
    user = request.user
    token = request.headers.get('Authorization', '').replace('Bearer ', '')
    if user.logged_in_devices:
        user.logged_in_devices = [d for d in user.logged_in_devices if d.get('refreshToken') != token]
        user.save(update_fields=['logged_in_devices'])
    return Response({'success': True, 'message': 'Logged out successfully'})


@api_view(['GET'])
@permission_classes([AllowAny])
def verify_token(request, token):
    try:
        payload = jwt.decode(token, settings.SECRET_KEY, algorithms=['HS256'])
        user_id = payload.get('user_id') or payload.get('id')
        user = User.objects.get(id=user_id)
        user.status = 'email_verified'
        user.save(update_fields=['status'])
        return Response({'success': True, 'data': {'valid': True, 'user': {'id': user.id, 'email': user.email}}})
    except Exception:
        return error_response('Invalid or expired token', 400)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def verify_otp(request):
    ser = VerifyOTPSerializer(data=request.data)
    if not ser.is_valid():
        return error_response(ser.errors, 400)
    user = request.user
    if str(user.verification_code) != str(ser.validated_data['code']):
        return error_response('This OTP is incorrect')
    user.verification_status = 'inactive'
    user.status = 'email_verified'
    user.access_token = None
    user.save(update_fields=['verification_status', 'status', 'access_token'])

    refresh = RefreshToken.for_user(user)
    return Response({'success': True, 'message': 'OTP has been verified successfully.', 'data': {'refreshToken': str(refresh)}})


@api_view(['POST'])
@permission_classes([AllowAny])
def forgot_password(request):
    email = request.data.get('email', '').lower()
    if not email:
        return error_response('Email is required')
    try:
        user = User.objects.get(email=email)
        # In production: send reset email
        return Response({'success': True, 'message': 'If the email exists, a reset link has been sent.'})
    except User.DoesNotExist:
        return Response({'success': True, 'message': 'If the email exists, a reset link has been sent.'})


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def reset_password(request):
    new_password = request.data.get('password')
    if not new_password:
        return error_response('Password is required')
    request.user.set_password(new_password)
    request.user.save()
    return Response({'success': True, 'message': 'Password reset successfully'})


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def change_password(request):
    old = request.data.get('old_password')
    new = request.data.get('new_password')
    if not old or not new:
        return error_response('Old and new password required')
    if not request.user.check_password(old):
        return error_response('Invalid current password')
    request.user.set_password(new)
    request.user.save()
    return Response({'success': True, 'message': 'Password changed successfully'})


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def update_step(request):
    step = request.data.get('step', 0)
    request.user.step = step
    request.user.save(update_fields=['step'])
    return Response({'success': True, 'message': 'Step updated', 'data': {'step': step}})


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def update_terms_and_condition(request):
    data = request.data
    user = request.user
    user.general_terms = data.get('generalTermsOfService', False)
    user.marketplace_terms = data.get('marketplaceOfService', False)
    user.order_via_droppz = data.get('isOrderViaDroppzPlatform', False)
    user.via_delivery_own_platform = data.get('isViaDeliveryOwnPlatform', False)
    user.via_delivery_droppz_platform = data.get('isViaDeliveryDroppzPlatform', False)
    user.save()
    return Response({'success': True, 'message': 'Terms updated'})


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def resend_otp(request):
    code = random.randint(100000, 999999)
    request.user.verification_code = str(code)
    request.user.verification_status = 'active'
    request.user.save(update_fields=['verification_code', 'verification_status'])
    return Response({'success': True, 'message': 'OTP sent', 'data': {'code': code}})


@api_view(['POST'])
@permission_classes([AllowAny])
def resend_link(request):
    email = request.data.get('email', '').lower()
    if not email:
        return error_response('Email required')
    try:
        user = User.objects.get(email=email)
        refresh = RefreshToken.for_user(user)
        link = f"{getattr(settings, 'VENDOR_BASE_URL', '')}/verify-account/{refresh.access_token}"
        return Response({'success': True, 'message': 'Link sent', 'data': {'emailVerifyLink': link}})
    except User.DoesNotExist:
        return Response({'success': True, 'message': 'If the email exists, a link has been sent.'})
