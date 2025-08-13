from django.shortcuts import render, redirect
from django.contrib.auth import authenticate, login

from .forms import AddProduct
from .models import *

def home(request):
    return render(request, "stock/index.html")


def login_view(request):
    if request.method == "POST":
        name = request.POST.get("name")
        password = request.POST.get("password")

        user = authenticate(request, name=name, password=password)

        if user is not None:
            login(request, user)
            return redirect("dashboard")  # après connexion
        else:
            return render(request, "stock/login.html", {"error": "Connexion error"})

    return render(request, "stock/login.html")


# Category CRUD
def category_list(request):
    categories = Category.objects.all()
    return render(request, "stock/category.html", {"categories": categories})


# Product CRUD
def product_list(request):
    products = Product.objects.all()
    return render(request, "stock/product.html", {"products": products})


def add_product(request):
    form = AddProduct(request.POST or None)
    if form.is_valid():
        form.save()
        return redirect('product')
    return render(request, 'stock/add_product.html', {'form': form})
