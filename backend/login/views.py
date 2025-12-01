from django.shortcuts import render
from django.http import HttpResponse,JsonResponse
import json 
from .models import loginform,fileupload
from django.views.decorators.csrf import csrf_exempt

def message(request):
    return HttpResponse("<h1>Welcome to Our Page</h1>")
@csrf_exempt
def logindata(request):
    if request.method=='POST':
        data=json.loads(request.body.decode("Utf-8"))
        firstname=data.get("firstname")
        lastname=data.get("lastname")
        registernumber=data.get("registernumber")
        email=data.get("email")
        password=data.get("password")
        confirmpassword=data.get("confirmpassword")
        phone=data.get("phone")
        address=data.get("address")
        loginform.objects.create(
            firstname=firstname,
            lastname=lastname,
            registernumber=registernumber,
            email=email,
            password=password,
            confirmpassword=confirmpassword,
            phone=phone,
            address=address
        )
        return JsonResponse({"Message":"Registered Successfylly"})
    return JsonResponse({"error":"Only Post method is allowed"})

@csrf_exempt
def loginpage(request):
    if request.method=='POST':
        data=json.loads(request.body.decode("Utf-8"))
        email=data.get("email")
        password=data.get("password")
        user=loginform.objects.filter(email=email,password=password)
        if user:
            return JsonResponse({"Message":"Login Successful"})
        else:
            return JsonResponse({"Message":"Invalid Email/Password"})

    return JsonResponse({"error":"Only Post method is allowed"})    

@csrf_exempt
def file(request):
    if request.method=='POST':
        email=request.POST.get("email")
        queries=request.POST.get("queries")
        documentation=request.FILES.get("documentation")
        images=request.FILES.get("images")
        medialink=request.POST.get("medialink")
        fileupload.objects.create(
            email=email,
            queries=queries,
            documentation=documentation,
            images=images,
            medialink=medialink
        )
        return JsonResponse({"Message":"Uploaded Successfylly"})
    return JsonResponse({"error":"Only Post method is allowed"})

@csrf_exempt
def getalldata(request):
    if request.method=="GET": 
        users=loginform.objects.all()
        data=[]
        for user in users:
            data.append({
                "firstname":user.firstname,
                "lastname":user.lastname,
                "registernumber":user.registernumber,
                "email":user.email,
                "password":user.password,
                "confirmpassword":user.confirmpassword,
                "phone":user.phone,
                "address":user.address
            })
            return JsonResponse({"data":data})
    return JsonResponse({"error":"Only Get method is allowed"})

@csrf_exempt
def deletedata(request):
    if request.method=="DELETE":
        data=json.loads(request.body.decode("utf-8"))
        email=data.get("email")
        users=loginform.objects.filter(email=email)
        if users.exists():
            users.delete()
            return JsonResponse({"Message":"Data Deleted Successfully"})
        else:
             return JsonResponse({"error":"not found"})
    return JsonResponse({"error":"Only Delete method is allowed"})

@csrf_exempt
def updateuser(request):
    if request.method=="PUT":
        data=json.loads(request.body.decode("utf-8"))
        email=data.get("email")
        loginform.objects.filter(email=email).update(
            firstname=data.get("firstname"),
            lastname=data.get("lastname"),
            registernumber=data.get("registernumber"),
            password=data.get("password"),
            confirmpassword=data.get("confirmpassword"),
            phone=data.get("phone"),
            address=data.get("address")
        )
        return JsonResponse({"Message":"Data Updated Successfully"})
    return JsonResponse({"error":"Only Put method is allowed"})