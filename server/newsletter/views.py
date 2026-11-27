
from django.db import IntegrityError, transaction
from django.db.models import Q
from django.utils import timezone

from rest_framework import generics, status
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.pagination import PageNumberPagination

from .models import Article, Category, NewsletterSubscriber
from .serializers import (
    ArticleSerializer,
    CategorySerializer,
    NewsletterSubscriptionSerializer,
)


class NewsletterPagination(PageNumberPagination):
    page_size = 9
    page_size_query_param = "page_size"
    max_page_size = 30


class PublishedArticleListView(generics.ListAPIView):
    serializer_class = ArticleSerializer
    permission_classes = [AllowAny]
    pagination_class = NewsletterPagination

    def get_queryset(self):
        queryset = Article.objects.filter(
            status=Article.Status.PUBLISHED,
            published_at__lte=timezone.now(),
        ).select_related(
            "category",
            "author",
        ).prefetch_related(
            "tags",
            "sources",
        )

        category = self.request.query_params.get("category")
        search = self.request.query_params.get("search")
        featured = self.request.query_params.get("featured")

        if category:
            queryset = queryset.filter(category__slug=category)

        if search:
            queryset = queryset.filter(
                Q(title__icontains=search)
                | Q(summary__icontains=search)
                | Q(content__icontains=search)
            )

        if featured == "true":
            queryset = queryset.filter(is_featured=True)

        return queryset


class FeaturedArticleView(generics.ListAPIView):
    serializer_class = ArticleSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        return Article.objects.filter(
            status=Article.Status.PUBLISHED,
            published_at__lte=timezone.now(),
            is_featured=True,
        ).select_related(
            "category",
            "author",
        ).prefetch_related(
            "tags",
            "sources",
        )[:1]


class ArticleDetailView(generics.RetrieveAPIView):
    serializer_class = ArticleSerializer
    permission_classes = [AllowAny]
    lookup_field = "slug"

    def get_queryset(self):
        return Article.objects.filter(
            status=Article.Status.PUBLISHED,
            published_at__lte=timezone.now(),
        ).select_related(
            "category",
            "author",
        ).prefetch_related(
            "tags",
            "sources",
        )


class CategoryListView(generics.ListAPIView):
    serializer_class = CategorySerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        return Category.objects.filter(
            is_active=True,
            articles__status=Article.Status.PUBLISHED,
            articles__published_at__lte=timezone.now(),
        ).distinct()


class NewsletterSubscribeView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = NewsletterSubscriptionSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        email = serializer.validated_data["email"]

        try:
            with transaction.atomic():
                subscriber, created = NewsletterSubscriber.objects.get_or_create(
                    email=email,
                    defaults={"is_active": True},
                )

                reactivated = False

                if not created and not subscriber.is_active:
                    subscriber.is_active = True
                    subscriber.save(
                        update_fields=["is_active", "updated_at"]
                    )
                    reactivated = True

        except IntegrityError:
            return Response(
                {"message": "Unable to process subscription. Please try again."},
                status=status.HTTP_409_CONFLICT,
            )

        if created or reactivated:
            return Response(
                {"message": "Successfully subscribed to the Mind2i newsletter!"},
                status=status.HTTP_201_CREATED,
            )

        return Response(
            {"message": "You are already subscribed to our newsletter."},
            status=status.HTTP_200_OK,
        )
