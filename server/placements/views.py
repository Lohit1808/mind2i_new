from rest_framework import viewsets
from rest_framework.permissions import AllowAny, IsAuthenticated

from .models import PlacementReview
from .serializers import PlacementReviewSerializer


class PlacementReviewViewSet(viewsets.ModelViewSet):

    serializer_class = PlacementReviewSerializer

    def get_queryset(self):
        return PlacementReview.objects.filter(
            published=True
        ).order_by("-created_at")

    def get_permissions(self):
        if self.request.method in [
            "GET",
            "HEAD",
            "OPTIONS",
        ]:
            return [AllowAny()]

        return [IsAuthenticated()]