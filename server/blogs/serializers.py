from rest_framework import serializers
from .models import Blog, BlogCategory, CareerGoal, NewsletterSubscriber


class BlogCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = BlogCategory
        fields = [
            "id",
            "name",
            "slug",
            "description",
        ]


class BlogSerializer(serializers.ModelSerializer):
    category = BlogCategorySerializer(read_only=True)

    image = serializers.SerializerMethodField()

    date = serializers.SerializerMethodField()

    readTime = serializers.IntegerField(
        source="read_time",
        read_only=True
    )

    class Meta:
        model = Blog
        fields = [
            "id",
            "title",
            "slug",
            "category",
            "description",
            "content",
            "image",
            "author",
            "readTime",
            "status",
            "is_featured",
            "is_trending",
            "views",
            "published_at",
            "date",
            "created_at",
            "updated_at",
        ]

    def get_image(self, obj):
        request = self.context.get("request")

        if obj.image:
            if request:
                return request.build_absolute_uri(
                    obj.image.url
                )

            return obj.image.url

        return None

    def get_date(self, obj):
        if obj.published_at:
            return obj.published_at.strftime("%B %d, %Y")

        return obj.created_at.strftime("%B %d, %Y")

class CareerGoalSerializer(serializers.ModelSerializer):
    image = serializers.SerializerMethodField()

    class Meta:
        model = CareerGoal
        fields = [
            "id",
            "title",
            "description",
            "image",
            "link",
            "is_active",
            "order",
        ]

    def get_image(self, obj):
        request = self.context.get("request")

        if obj.image:
            if request:
                return request.build_absolute_uri(obj.image.url)

            return obj.image.url

        return None

class NewsletterSubscriberSerializer(serializers.ModelSerializer):

    class Meta:
        model = NewsletterSubscriber
        fields = [
            "id",
            "email",
            "is_active",
            "subscribed_at",
        ]
        read_only_fields = [
            "id",
            "is_active",
            "subscribed_at",
        ]