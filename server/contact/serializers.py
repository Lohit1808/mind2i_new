from rest_framework import serializers
from .models import ContactEnquiry

class ContactEnquirySerializer(serializers.ModelSerializer):

   course_title = serializers.CharField(
        source="course",
        read_only=True,
    )

   class Meta:
    model = ContactEnquiry
    fields = [
      "id",
      "name",
      "phone",
      "email",
      "course",

      "course_title",
      "message",
      "created_at"
    ]
    read_only_fields = [

      "created_at",
      "course_title",
      "id",
    ]