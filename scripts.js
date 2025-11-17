const uname = document.getElementById("username");
const pwd = document.getElementById("security");


function getInfo(){
    if(uname.value === "" || uname.value === null){
        alert("Username can't be empty");
        return;
    }
    if(pwd.value === "" || pwd.value === null){
        alert("Password section can't be left empty")
    }else{
        alert("Logged In successfully !!")
    }
    
}


uname.addEventListener("keypress", function(event){
    if(event.key === "Enter"){
        getInfo();
    }
})

pwd.addEventListener("keypress",function(event){
    if(event.key==="Enter"){
        getInfo();
    }
})

submitBtn.addEventListener("click",getInfo);