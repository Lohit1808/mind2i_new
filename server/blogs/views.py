from rest_framework import generics
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from rest_framework import status
from django.core.mail import send_mail
from django.conf import settings

from .models import Blog, BlogCategory, CareerGoal, NewsletterSubscriber
from .serializers import (
    BlogSerializer,
    BlogCategorySerializer,
    CareerGoalSerializer,
    NewsletterSubscriberSerializer,
)


class BlogListView(generics.ListAPIView):
    serializer_class = BlogSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        queryset = Blog.objects.filter(
            status=Blog.Status.PUBLISHED
        ).select_related("category")

        search = self.request.query_params.get(
            "search"
        )

        category = self.request.query_params.get(
            "category"
        )

        if search:
            queryset = queryset.filter(
                title__icontains=search
            ) | queryset.filter(
                description__icontains=search
            ) | queryset.filter(
                content__icontains=search
            ) | queryset.filter(
                category__name__icontains=search
            )

        if category:
            queryset = queryset.filter(
                category__slug=category
            )

        return queryset


class BlogDetailView(generics.RetrieveAPIView):
    serializer_class = BlogSerializer
    permission_classes = [AllowAny]

    queryset = Blog.objects.filter(
        status=Blog.Status.PUBLISHED
    ).select_related("category")

    lookup_field = "slug"


class BlogCategoryListView(generics.ListAPIView):
    serializer_class = BlogCategorySerializer
    permission_classes = [AllowAny]

    queryset = BlogCategory.objects.all()

class CareerGoalListView(generics.ListAPIView):
    serializer_class = CareerGoalSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        return CareerGoal.objects.filter(
            is_active=True
        ).order_by("order")

class NewsletterSubscribeView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = NewsletterSubscriberSerializer(data=request.data)

        if serializer.is_valid():
            email = serializer.validated_data["email"]

            subscriber, created = NewsletterSubscriber.objects.get_or_create(
                email=email
            )

            if not created and subscriber.is_active:
                return Response(
                    {
                        "message": "This email is already subscribed."
                    },
                    status=status.HTTP_200_OK,
                )

            subscriber.is_active = True
            subscriber.save()

            return Response(
                {
                    "message": "Successfully subscribed to the newsletter."
                },
                status=status.HTTP_201_CREATED,
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST,
        )    

class NewsletterSubscribeView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = NewsletterSubscriberSerializer(data=request.data)

        if serializer.is_valid():
            email = serializer.validated_data["email"]

            subscriber, created = NewsletterSubscriber.objects.get_or_create(
                email=email
            )

            if not created and subscriber.is_active:
                return Response(
                    {
                        "message": "This email is already subscribed."
                    },
                    status=status.HTTP_200_OK,
                )

            subscriber.is_active = True
            subscriber.save()

            # Send confirmation email to subscriber
            send_mail(
                subject="Welcome to Mind2i Newsletter",
                message=(
                    "Hi,\n\n"
                    "Thank you for subscribing to the Mind2i newsletter!\n\n"
                    "You will now receive our latest articles, "
                    "career tips and learning resources.\n\n"
                    "No spam. You can unsubscribe anytime.\n\n"
                    "Regards,\n"
                    "Mind2i Team"
                ),
                from_email=settings.DEFAULT_FROM_EMAIL,
                recipient_list=[email],
                fail_silently=False,
            )

            return Response(
                {
                    "message": "Successfully subscribed! "
                               "A confirmation email has been sent to you."
                },
                status=status.HTTP_201_CREATED,
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST,
        )