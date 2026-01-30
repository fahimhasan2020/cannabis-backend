import os
import uuid
from django.conf import settings
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from ..utils import success_response_with_data, error_response


@api_view(['POST'])
@permission_classes([AllowAny])
def upload_photo(request):
    if 'file' not in request.FILES:
        return error_response('No file provided')
    f = request.FILES['file']
    ext = os.path.splitext(f.name)[1] or '.jpg'
    filename = f"{uuid.uuid4()}{ext}"
    path = os.path.join(settings.MEDIA_ROOT, 'uploads', filename)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'wb+') as dest:
        for chunk in f.chunks():
            dest.write(chunk)
    url = f"{settings.MEDIA_URL}uploads/{filename}"
    return success_response_with_data('Photo uploaded', {'url': url, 'filename': filename})


@api_view(['POST'])
@permission_classes([AllowAny])
def upload_file(request):
    return upload_photo(request)
