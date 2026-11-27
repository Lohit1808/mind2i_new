from django.shortcuts import render

# Create your views here.
from rest_framework import generics
from rest_framework.permissions import AllowAny

from .models import ProgramEnquiry
from .serializers import ProgramEnquirySerializer


class ProgramEnquiryCreateView(generics.CreateAPIView):

    queryset = ProgramEnquiry.objects.all()
    serializer_class = ProgramEnquirySerializer
    permission_classes = [AllowAny]