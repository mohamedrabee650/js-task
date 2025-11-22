
// var i =0 ;
// while (i<=10){
//     document.writeln(i + "<br>");
//     i++
// }


// for(var i=0; i<=10; i++){
//     document.writeln(i + "<br>")
// }




//  var names = ["ali","mohamed","rabee","eman","ghada"];
//  var mytext = "";

//  for(i=0; i<names.length; i++){
//     mytext = mytext + names[i ] + "  ";

// }

// document.getElementById("demo").innerHTML=mytext;



// var person = {
//     fname : "mohmaed",
//     lname : "rabee" ,
//     color : "red"
// }


// for (var x in person){
//     console.log(x + "" + person[x])
// }

// var i = 4;
// do {
//     console.log(i);
//     i--;
// }while(i>10){
//     console.log(i);
//     i--;
// }


// for(i=0; i<=10; i++){
//     if(i==2){
//         break;
//     }document.writeln(i);
// }


function getdata(){
    var user = document.getElementById("user").value;
    var email = document.getElementById("email").value;
    var pass = document.getElementById("pass").value;
    var confirm = document.getElementById("confirm").value;
    var result = document.getElementById("result");

  result.setAttribute("class","modify");

    if(user=="" && email=="" &&  pass=="" && confirm==""){
        result.innerHTML= "enter your data";
        return false;
    }else if(user.length <5 || user.length >15){
        result.innerHTML = "enter username between 5-15 character";
        return false ;
    }else if (email.indexOf("@" ,3) == -1 || email.indexOf(".com")==-1) {

        result.innerHTML = "enter avalid email";
        return false ;
    }else if(pass.length <8) {
        result.innerHTML = "enter 8 character";
        return false ;
    }else if (pass != confirm) {
        result.innerHTML = "enter matched password";
        return false ;
    }
}








