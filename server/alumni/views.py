from rest_framework import viewsets
from rest_framework.permissions import AllowAny, IsAuthenticated

from .models import AlumniReview
from .serializers import AlumniReviewSerializer


class AlumniReviewViewSet(viewsets.ModelViewSet):

    serializer_class = AlumniReviewSerializer

    def get_queryset(self):
        queryset = AlumniReview.objects.filter(
            published=True
        ).order_by("-created_at")

        content_type = self.request.query_params.get("content_type")

        if content_type:
            queryset = queryset.filter(
                content_type=content_type
            )

        return queryset

    def get_permissions(self):
        if self.request.method in ["GET", "HEAD", "OPTIONS"]:
            return [AllowAny()]

        return [IsAuthenticated()]