
from django.urls import path

from .views import (
    PublishedArticleListView,
    FeaturedArticleView,
    ArticleDetailView,
    CategoryListView,
    NewsletterSubscribeView,
)

urlpatterns = [
    # All published newsletter articles
    path(
        "articles/",
        PublishedArticleListView.as_view(),
        name="newsletter-articles",
    ),

    # Featured article
    path(
        "articles/featured/",
        FeaturedArticleView.as_view(),
        name="newsletter-featured",
    ),

    # Individual article details
    path(
        "articles/<slug:slug>/",
        ArticleDetailView.as_view(),
        name="newsletter-article-detail",
    ),

    # Active newsletter categories
    path(
        "categories/",
        CategoryListView.as_view(),
        name="newsletter-categories",
    ),

    # Newsletter email subscriptions
    path(
        "subscribe/",
        NewsletterSubscribeView.as_view(),
        name="newsletter-subscribe",
    ),
]
