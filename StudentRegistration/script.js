document.getElementById("registrationForm").addEventListener("submit",function(event){

    event.preventDefault();

    let name=document.getElementById("name").value;
    let email=document.getElementById("email").value;
    let mobile=document.getElementById("mobile").value;
    let dob=document.getElementById("dob").value;
    let gender=document.getElementById("gender").value;
    let course=document.getElementById("course").value;
    let address=document.getElementById("address").value;

    console.log("----Student Registraion Details----");

    console.log("Student Name:",name);
    console.log("Email:",email);
    console.log("Mobile Number:",mobile);
    console.log("Date of Birth:",dob);
    console.log("Gender:",gender);
    console.log("Course:",course);
    console.log("Address:",address);

    alert("Registration Successful!")
});