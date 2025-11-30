// var logoPage = document.getElementById("logoPage");
// logoPage.addEventListener("click", function () {
//     window.location.href = "optionsButtons.html";
// });
var numbers = document.getElementById("exit"); //btn4
numbers.addEventListener("click", function () {
    window.location.href = "optionsButtons.html";
});

var abcd = document.getElementById("abcd");
abcd.addEventListener("click", function () {
    window.location.href = "abcd.html";
});
var abakada = document.getElementById("abakada");
abakada.addEventListener("click", function () {
    window.location.href = "abakada.html";
});
var numbers = document.getElementById("numbers");
numbers.addEventListener("click", function () {
    window.location.href = "numbers.html";
});
// var abcd_con = document.getElementById("abcd");
// abcd_con.addEventListener("click", function () {
//     window.location.href = "abcd.html";
// });

var parts= document.getElementById("parts");
parts.addEventListener("click", function () {
    window.location.href = "bodyParts.html";
});
var parts_con= document.getElementById("conOne");
parts_con.addEventListener("click", function () {
    window.location.href = "bodyParts.html";
});

var animals = document.getElementById("animals");
animals.addEventListener("click", function () {
    window.location.href = "animals.html";
});
var animals_con = document.getElementById("conTwo");
animals_con.addEventListener("click", function () {
    window.location.href = "animals.html";
});

var food = document.getElementById("food");
food.addEventListener("click", function () {
    window.location.href = "food.html";
});
var food_con = document.getElementById("conThree");
food_con.addEventListener("click", function () {
    window.location.href = "food.html";
});

var thing = document.getElementById("thing");
thing.addEventListener("click", function () {
    window.location.href = "things.html";
});
var thing_con = document.getElementById("conFour");
thing_con.addEventListener("click", function () {
    window.location.href = "things.html";
});

var shape = document.getElementById("shapes");
shape.addEventListener("click", function () {
    window.location.href = "shapes.html";
});
var shape_con = document.getElementById("conFive");
shape_con.addEventListener("click", function () {
    window.location.href = "shapes.html";
});

var roles = document.getElementById("roles");
roles.addEventListener("click", function () {
    window.location.href = "roles.html";
});
var role_con = document.getElementById("conSix");
role_con.addEventListener("click", function () {
    window.location.href = "roles.html";
});




// // Function to change the content of the container
// function changeContent(pageId) {
//     function innerFunction() {
//        // console.log("This is the inner function.");

//       }
    
//       // Call the inner function
//       innerFunction();



//      const content = document.getElementById('content');
//      const content1 = document.getElementById('animal');
//     // element = document.getElementById("animal");
//     // Clear the existing content
//     content.innerHTML = '';

//     // Define the content for different "pages" within the container
//     if (pageId === 'lion') {//head
//         content.innerHTML = `
//         <div id="content"> <!--start-->

//         <div class="topBox">
//         <div class="conOne">
        
//         </div>
        
//         <div class="conTwo">
            
//         </div>
        
//         <div class="conThree">
            
//         </div>
//         </div>
        
//         <div class="bottomBox">
//         <div class="conFour">
            
//         </div>
        
//         <div class="conFive">
            
//         </div>
        
//         <div class="conSix">
            
//         </div>
//         </div>
        
            
//             </div> <!--end-->
            
    
//     <!-- Add more content for other "pages" within the same container -->
//         `;
//         content.style.backgroundColor = 'orange';
//         document.getElementById('nextBtn').addEventListener('click', () => {
//             changeContent('dragon');
//         });
    
//     }
// }
// changeContent('lion');