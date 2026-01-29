document.addEventListener("keyup",(e)=>{
    console.log(e.key)
});
let form=document.querySelector("#form");
form.addEventListener("enter",(e)=>{
    e.preventDefault();
    let parol=document.querySelector("#parol").value;
    if(parol.length>5){
        console.log("Icaze verildi");
    }else{
        console.log("Giris qadagandir!")
    }

});
let myform=document.querySelector("#myform");
myform.addEventListener("comment",(e)=>{
    e.preventDefault();
    let name=document.querySelector("#name").value;
    let comment=document.querySelector("#comment").value;
    console.log("Ad:" ,name)
    console.log("Şerh:",comment)
    

});
