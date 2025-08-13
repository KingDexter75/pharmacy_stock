from django.contrib import admin
from django.urls import path
from . import views

urlpatterns = [
    path("", views.home, name="home"),
    path("category/", views.category_list, name="category"),
    path("product/", views.product_list, name="product"),
    path("add_product/", views.add_product, name="add_product"),
]
