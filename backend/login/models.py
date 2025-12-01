from django.db import models

class loginform(models.Model):
    firstname = models.CharField(max_length=100)
    lastname = models.CharField(max_length=100)
    registernumber = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    password = models.CharField(max_length=100)
    confirmpassword = models.CharField(max_length=100)
    phone = models.CharField(max_length=100)
    address = models.TextField(max_length=100)

class fileupload(models.Model):
    email=models.EmailField(unique=True)
    queries=models.TextField()  
    documentation=models.FileField(upload_to="doc/",blank=True,null=True)
    images=models.ImageField(upload_to="img/",blank=True,null=True)
    medialink=models.URLField(blank=True,null=True)

