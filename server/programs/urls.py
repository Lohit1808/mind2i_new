from django.urls import path
from .views import ProgramEnquiryCreateView


urlpatterns = [
    path(
        "enquiries/",
        ProgramEnquiryCreateView.as_view(),
        name="program-enquiry-create"
    ),
]