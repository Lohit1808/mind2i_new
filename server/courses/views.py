from django.shortcuts import render
from django.conf import settings
from django.core.mail import send_mail

from rest_framework import generics
from rest_framework.permissions import AllowAny

from .models import CourseEnquiry
from .serializers import CourseEnquirySerializer


class CourseEnquiryCreateView(generics.CreateAPIView):
    queryset = CourseEnquiry.objects.all()
    serializer_class = CourseEnquirySerializer
    permission_classes = [AllowAny]

    def perform_create(self, serializer):
        # Save enquiry to database
        enquiry = serializer.save()

        # Send email notification
        send_mail(
            subject=f"New Course Enquiry - {enquiry.course.title}",

            message=f"""
New course enquiry received.

Name: {enquiry.name}
Email: {enquiry.email}
Phone: {enquiry.phone}
Course: {enquiry.course.title}
Enquiry Type: {enquiry.get_enquiry_type_display()}
Preferred Date: {enquiry.preferred_date or "Not specified"}
Preferred Time: {enquiry.preferred_time or "Not specified"}
Message: {enquiry.message or "No message"}

Submitted at:
{enquiry.created_at}
""",

            from_email=settings.DEFAULT_FROM_EMAIL,

            recipient_list=[
                enquiry.email,
            ],

            fail_silently=False,
        )