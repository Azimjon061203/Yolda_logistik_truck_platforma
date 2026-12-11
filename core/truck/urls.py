from django.urls import path

from truck.views import index

urlpatterns = [
    path('', index, name='home'),
]