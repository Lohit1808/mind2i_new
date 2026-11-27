from django.contrib import admin
from django.urls import include, path
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),

    # Courses APIs
    path('api/courses/', include('courses.urls')),

    # Alumni APIs
    path('api/', include('alumni.urls')),

    # Programs APIs
    path('api/programs/', include('programs.urls')),

    # Contact APIs
    path('api/contact/', include('contact.urls')),

    # Placements APIs
    path('api/', include('placements.urls')),

    # Blogs APIs
    path("api/blogs/", include("blogs.urls")),

    # Newsletter APIs
    path('api/newsletter/', include('newsletter.urls')),
]

if settings.DEBUG:
    urlpatterns += static(
        settings.MEDIA_URL,
        document_root=settings.MEDIA_ROOT
    )