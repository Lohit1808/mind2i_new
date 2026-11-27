from django.urls import path

from .views import CourseEnquiryCreateView


urlpatterns = [
    path(
        "enquiries/",
        CourseEnquiryCreateView.as_view(),
        name="course-enquiry",
    ),
]