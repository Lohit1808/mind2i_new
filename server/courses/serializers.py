from rest_framework import serializers
from .models import CourseEnquiry


class CourseEnquirySerializer(serializers.ModelSerializer):
    class Meta:
        model = CourseEnquiry
        fields = [
            "id",
            "name",
            "email",
            "phone",
            "course",
            "enquiry_type",
            "preferred_date",
            "preferred_time",
            "message",
            "created_at",
        ]

        read_only_fields = [
            "id",
            "created_at",
        ]