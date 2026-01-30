"""API response utilities matching original backend format."""
from rest_framework.response import Response


def success_response(message='Success'):
    return Response({'success': True, 'message': message}, status=200)


def success_response_with_data(message, data):
    return Response({'success': True, 'message': message, 'data': data}, status=200)


def created_response(message, data):
    return Response({'success': True, 'message': message, 'data': data}, status=201)


def error_response(message, status=400):
    return Response({'error': True, 'message': str(message)}, status=status)


def not_found_response(message='Not found'):
    return Response({'error': True, 'message': message}, status=404)


def unauthorized_response(message='Unauthorized', is_login_redirect=True):
    return Response({
        'error': True,
        'message': message,
        'isLoginRedirect': is_login_redirect
    }, status=401)


def validation_error_response(message, data=None):
    return Response({'error': True, 'message': message, 'data': data or {}}, status=400)
