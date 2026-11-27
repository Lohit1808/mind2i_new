from rest_framework.routers import DefaultRouter

from .views import PlacementReviewViewSet


router = DefaultRouter()

router.register(
    "placement-reviews",
    PlacementReviewViewSet,
    basename="placement-review"
)


urlpatterns = router.urls