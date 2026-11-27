from rest_framework import serializers
from .models import AlumniReview


class AlumniReviewSerializer(serializers.ModelSerializer):

    photo_url = serializers.SerializerMethodField()

    class Meta:
        model = AlumniReview
        fields = [
            "id",
            "name",
            "email",
            "photo_url",
            "designation",
            "company_name",
            "content_type",
            "review",
            "rating",
            "course",
            "linkedin_url",
            "youtube_url",
            "published",
            "created_at",
            "updated_at",
        ]

    def get_photo_url(self, obj):
        request = self.context.get("request")

        if obj.photo:
            url = obj.photo.url

            if request:
                return request.build_absolute_uri(url)

            return url

        return None