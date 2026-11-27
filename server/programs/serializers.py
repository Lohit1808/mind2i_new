from rest_framework import serializers
from .models import ProgramEnquiry


class ProgramEnquirySerializer(serializers.ModelSerializer):

    class Meta:
        model = ProgramEnquiry
        fields = [
            "id",
            "name",
            "email",
            "phone",
            "background",
            "program",
            "preferred_date",
            "preferred_time",
            "message",
            "created_at",
        ]
        read_only_fields = ["id", "created_at"]

    def validate(self, attrs):
        program = attrs.get("program")
        background = attrs.get("background")

        corporate_backgrounds = [
            "btech_cs_it",
            "btech_other",
            "bca",
            "bsc",
            "bba_bcom_arts",
            "other_degree",
        ]

        industry_backgrounds = [
            "it_support",
            "it_developer",
            "non_it",
            "career_break",
            "other",
        ]

        student_backgrounds = [
            "post12th",
            "1st_year",
            "2nd_year",
            "3rd_year",
            "final_year",
        ]

        if program == "corporate_pro":
            if background not in corporate_backgrounds:
                raise serializers.ValidationError({
                    "background": "The selected background is not valid for Corporate Pro."
                })

        elif program == "industry_pro":
            if background not in industry_backgrounds:
                raise serializers.ValidationError({
                    "background": "The selected background is not valid for Industry Pro."
                })

        elif program == "student_pro":
            if background not in student_backgrounds:
                raise serializers.ValidationError({
                    "background": "The selected background is not valid for Student Pro."
                })

        return attrs