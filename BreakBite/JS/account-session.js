// Shows the signed-in student in the navigation and provides a simple logout action.
document.addEventListener("DOMContentLoaded",function(){
 const link=document.querySelector('nav a[href="login.html"]');
 const current=JSON.parse(localStorage.getItem("breakbiteCurrentUser")||"null");
 if(link&&current){
  link.textContent="Hi, "+current.name+" · Logout";
  link.href="#logout";
  link.addEventListener("click",function(e){
   e.preventDefault();
   localStorage.removeItem("breakbiteCurrentUser");
   alert("You have been logged out.");
   location.reload();
  });
 }
});