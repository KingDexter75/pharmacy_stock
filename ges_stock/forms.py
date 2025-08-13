from django import forms
from .models import *

# Product
class AddProduct(forms.ModelForm):
    class Meta:
        model = Product
        fields = ['name', 'description', 'price', 'quantity', 'expiration_date', 'category']
        widgets = {
            'name': forms.TextInput(attrs={
                'class': 'input w-full',
                'placeholder': 'Product Name',
            }),
            'description': forms.TextInput(attrs={
                'class': 'input w-full',
                'placeholder': 'Enter your email',
            }),
            'price': forms.TextInput(attrs={
                'class': 'input w-full',
                'placeholder': 'Enter your post',
            }),
            'quantity': forms.TextInput(attrs={
                'class': 'input w-full',
                'placeholder': 'Enter your salary',
            }),
            'expiration_date': forms.DateInput(attrs={
                'class': 'input w-full',
                'placeholder': 'Enter your expiration date',
            }),
            'category': forms.Select(attrs={
                'class': 'input w-full',
                'placeholder': 'Enter your category',
            })
        }