

  let FormValid=()=>{

       let Name=  document.querySelector("#name").value.trim() // ""
       let Num=  document.querySelector("#num").value.trim()
       let Email=  document.querySelector("#email").value.trim()
       let Pass=  document.querySelector("#pass").value.trim()
       let Cpass=  document.querySelector("#cpass").value.trim()


       let Errname= document.querySelector("#errname")
       let Errnum= document.querySelector("#errnum")
       let Erremail= document.querySelector("#erremail")
       let Errpass= document.querySelector("#errpass")
       let Errcpass= document.querySelector("#errcpass")


       if(Name==""){

        Errname.innerHTML=" Please Enter your name"

        return false

       }

       if( Num.length!=10 ){

          Errnum.innerHTML=" Please enter 10 digits only "
          return false

       }
 
       // isNaN() // alphabtes=> true
       else if( isNaN(Num)  ) {
   
           Errnum.innerHTML="Please enter Valid number"
           return false

       }

       // includes()

       if( !( Email.includes('@') && Email.includes(".com") ) ){
 
           Erremail.innerHTML="Please enter valid email"
           return false
                     

       }

       if(!( Pass.match(/[!@#$%^&*]/) &&
           Pass.match(/[1234567890]/) &&
           Pass.match(/[A-Z]/)  &&
           Pass.match(/[a-z]/) )
     ){

          Errpass.innerHTML="Please enter Strong Password"
          return false

     }


     if(Pass!=Cpass){
          Errcpass.innerHTML="Please enter same pass"
          return false
     }

         

  }