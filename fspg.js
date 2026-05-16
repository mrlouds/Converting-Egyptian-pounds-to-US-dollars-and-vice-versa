//التعريف
let el=document.getElementById("el");
let ind=document.getElementById("ind");
let ine=document.getElementById("ine");
let img = document.getElementById("myImage");
let h1 = document.getElementById("h1");
let hn = document.getElementById("hn");
let body =document.body;
let name=prompt("Your name ?");
//الخصائص
//العنوان 
function myheed()
{
h1.style.textShadow="0px 10px 30px #0d0531" ;
h1.style.color="#6e5eff";
hn.innerText=`Hi , ${name}`;

}
/// الجسم
function mybody() {
    body.style.display = "flex";
body.style.flexDirection = "column"; 
body.style.alignItems = "center";    
body.style.justifyContent = "center"; 
body.style.minHeight = "100vh";      
body.style.margin = "0";
document.body.style.backgroundImage = "linear-gradient(180deg, #210068 , #190231 )";
body.style.color = "#4c00ff9b";

}

////الاليمينت
function myel()
{el.style.textAlign=("center");
el.style.background=("#02216aba");
el.style.padding=("70px");
el.style.borderRadius = "50px";
el.style.boxShadow = "0 10px 25px "; 

}

///شكل الادخال
function inputstyle(){

ind.style.textAlign = "center";
ine.style.textAlign = "center"; 
ind  .style.padding = "10px";
ine  .style.padding = "10px";
ind .style.borderRadius = "20px " ;
ine .style.borderRadius = "20px"; 
ind.style.border = "3px solid #002fff7f";
ine.style.border = "3px solid #002fff7f";
ind.style.boxShadow = "0px 3px 30px #430382 "; 
ine.style.boxShadow = "0px 3px 30px #401197";  
}
///شكل الصورة 

function myimg(){
img.style.marginTop = "30px";  
img.style.borderRadius = "15px";   
img.style.boxShadow = "0 10px 25px  #24045e";

}

//الاوامر 
ind.onkeyup=function() {
ine.value=((ind.value)*(53));
if(ine.value==0){
ine.value=null;
}
}
ine.onkeyup=function() {
ind.value=((ine.value)/(53));
if(ind.value==0){
ind.value=null;
}
}
ind.onclick =function(){
ind.value=((ine.value)/(53));
if(ind.value==0){
ind.value=null;
}
}
ine.onclick =function(){
ine.value=((ind.value)*(53));
if(ine.value==0){
ine.value=null;
}
}
//الاستدعاء
mybody();myel();inputstyle();myimg();myheed();
