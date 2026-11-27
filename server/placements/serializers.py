from rest_framework import serializers

from .models import PlacementReview


class PlacementReviewSerializer(serializers.ModelSerializer):

    photo_url = serializers.SerializerMethodField()

    class Meta:
        model = PlacementReview

        fields = [
            "id",
            "name",
            "photo_url",
            "designation",
            "company_name",
            "review",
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