from rest_framework.views import APIView
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework import status

from django.conf import settings
from  django.core.mail import send_mail

from .serializers import ContactEnquirySerializer


class ContactEnquiryView(APIView):

    permission_classes = [AllowAny]

    def post(self, request):

        serializer = ContactEnquirySerializer(data=request.data)

        if serializer.is_valid():
            contact = serializer.save()

            message_data = contact.message or {}

            message_text = message_data.get("text", "")
            source = message_data.get("source", "contact_form")

            email_body = f"""
New Contact Us Enquiry

Name: {contact.name}
Phone: {contact.phone}
Email: {contact.email}
Course: {contact.course}

Message:
{message_data}

Source:
{source}

Submitted At:
{contact.created_at}
"""

            send_mail(
                subject=f"New Contact Us Enquiry - {contact.name}",
                message=email_body,
                from_email=settings.DEFAULT_FROM_EMAIL,
                recipient_list=[settings.CONTACT_ADMIN_EMAIL],
                fail_silently=False,
            )

            return Response(
                {
                    "success": True,
                    "message": "Your enquiry has been submitted successfully.",
                    "data": ContactEnquirySerializer(contact).data,
                },
                status=status.HTTP_201_CREATED,
            )

        return Response(
            {
                "success": False,
                "message": "Please correct the errors below.",
                "errors": serializer.errors,
            },
            status=status.HTTP_400_BAD_REQUEST,
        )