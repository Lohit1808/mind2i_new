from rest_framework.routers import DefaultRouter
from .views import AlumniReviewViewSet

router = DefaultRouter()

router.register(
    "alumni-reviews",
    AlumniReviewViewSet,
    basename="alumni-review"
)

urlpatterns = router.urls