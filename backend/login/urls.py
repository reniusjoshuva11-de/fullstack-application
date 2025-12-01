from django.urls import path 
from . import views 
urlpatterns=[
    path("login/",views.message),
    path("data/",views.logindata),
    path("loginpage/",views.loginpage),
    path("file/",views.file),
    path("get/",views.getalldata),
    path("del/",views.deletedata),
    path("update/",views.updateuser),
]
