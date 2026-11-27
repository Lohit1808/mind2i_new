from django.urls import path

from .views import (
    BlogListView,
    BlogDetailView,
    BlogCategoryListView,
    CareerGoalListView,
    NewsletterSubscribeView,
)


urlpatterns = [
    path(
        "",
        BlogListView.as_view(),
        name="blog-list",
    ),

    path(
        "categories/",
        BlogCategoryListView.as_view(),
        name="blog-categories",
    ),

    path(
    "career-goals/",
    CareerGoalListView.as_view(),
    name="career-goal-list"
  ),

  path(
    "newsletter/subscribe/",
    NewsletterSubscribeView.as_view(),
    name="newsletter-subscribe",
),

    path(
        "<slug:slug>/",
        BlogDetailView.as_view(),
        name="blog-detail",
    ),


]