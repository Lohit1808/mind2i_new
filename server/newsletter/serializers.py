
from rest_framework import serializers

from .models import (
    Article,
    ArticleSource,
    Category,
    NewsletterSubscriber,
    Tag,
)


class NewsletterSubscriptionSerializer(serializers.ModelSerializer):
    email = serializers.EmailField(validators=[])

    class Meta:
        model = NewsletterSubscriber
        fields = ["email"]

    def validate_email(self, value):
        return value.strip().lower()


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ["id", "name", "slug", "description"]


class TagSerializer(serializers.ModelSerializer):
    class Meta:
        model = Tag
        fields = ["id", "name", "slug"]


class ArticleSourceSerializer(serializers.ModelSerializer):
    class Meta:
        model = ArticleSource
        fields = [
            "publisher",
            "source_title",
            "source_url",
        ]


class ArticleSerializer(serializers.ModelSerializer):
    category = CategorySerializer(read_only=True)
    tags = TagSerializer(many=True, read_only=True)
    sources = ArticleSourceSerializer(many=True, read_only=True)

    author = serializers.SerializerMethodField()
    cover_image = serializers.SerializerMethodField()
    read_time = serializers.SerializerMethodField()

    class Meta:
        model = Article
        fields = [
            "id",
            "title",
            "slug",
            "summary",
            "content",
            "cover_image",
            "category",
            "tags",
            "sources",
            "author",
            "status",
            "is_featured",
            "published_at",
            "created_at",
            "read_time",
        ]

    def get_author(self, obj):
        return obj.author.get_username() if obj.author else "Mind2i Team"

    def get_cover_image(self, obj):
        if not obj.cover_image:
            return None

        request = self.context.get("request")
        url = obj.cover_image.url

        return request.build_absolute_uri(url) if request else url

    def get_read_time(self, obj):
        word_count = len(obj.content.split())
        minutes = max(1, (word_count + 199) // 200)
        return f"{minutes} min read"
