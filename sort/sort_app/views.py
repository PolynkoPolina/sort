from django.shortcuts import render
from django.http import HttpRequest

# Create your views here.
def render_sort(request: HttpRequest):
    return render(request=request, template_name= 'sort_app/sort.html')