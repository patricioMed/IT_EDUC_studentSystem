function changeContent(pageId) {
    const content = document.getElementById('content');
   content.innerHTML = '';
if (pageId === 'pageZero') { //MATA
    content.innerHTML = ` 
    <style>
    .boxBtnUp{
     height: 170px;
     width: 170px;
     /* background-color: red; */
     background-image: url("./pictures/webLogo/test7.png");            
     background-size: contain;
     background-repeat: no-repeat;
     background-position:  center;
     border-radius: 80px;
     position: relative;
     margin-top: 20px;
     left: 50px;
   }
    </style> 
    <div id="content">
    
    <div class="container">
      

     <div class="mainText1">
        <div class="boxBtnUp">
            
         </div>
     </div>

     <div class="mainText1">
     <div class="boxBtn">
     <button class="submitButton4" type="button" id="abakada" name="name" value="Submit"></button>
     <button class="submitButton1" type="button" id="abcd" name="name" value="Submit"></button>
     <button class="submitButton2" type="button" id="flashcards" name="name" value="Submit"></button>
  <button class="submitButton5" type="button" id="numbers" name="name" value="Submit"></button>
      </div>
  </div>
       
        <div class="mainq">

        
        <div class="mainImage_con">
        <div class="patinig">
        <button  id="patinig">Patinig</button>  
        </div>

     <div class="katinig">
     <button  id="katinig">Katinig</button>  
     </div> 

     </div><!-- endImage -->
        </div><!-- endMain -->
       
        
        </div><!-- endCotainer -->
        <!--     
        <div class="container">
            <div class="text">Hello Screen!</div>
        </div> -->
        
        <div id="size"></div>
        <div id="sizee"></div>
       
        </div> <!-- endContent -->
        </div> 

    `;
  
//  document.getElementById('btn_Con01', ).addEventListener('click', () => {
//      window.location.href = "container01-abakada.html";
//  });
//  document.getElementById('btn_Con02').addEventListener('click', () => {
//      window.location.href = "container02-abakada.html";
//  });
//  document.getElementById('btn_Con03').addEventListener('click', () => {
//      window.location.href = "container03-abakada.html";
//  });
//  document.getElementById('btn_Con04').addEventListener('click', () => {
//      window.location.href = "container04-abakada.html";
//  });
//  document.getElementById('btn_Con05').addEventListener('click', () => {
//      window.location.href = "container05-abakada.html";
//  });
 
 
    // document.getElementById('patinig').addEventListener('click', () => {
    //     changeContent('pageTwo');
    // });
    var patinig = document.getElementById("patinig"); //btn4
    patinig.addEventListener("click", function () {
        window.location.href = "container01-abakada.html";
    });



    var numbers = document.getElementById("numbers"); //btn4
    numbers.addEventListener("click", function () {
        window.location.href = "numbers.html";
    });
    
  

   var flashcards = document.getElementById("flashcards"); //btn4
   flashcards.addEventListener("click", function () {
       window.location.href = "flashcardChoices.html";
   });


   var abcd = document.getElementById("abcd");// btn1
   abcd.addEventListener("click", function () {
   window.location.href = "abcd.html";
   });
    
 
 //    document.getElementById('backBtn').addEventListener('click', () => {
 //        window.location.href = "flashcardChoices.html";
 //        // changeContent('cat');
 //    });
 //    document.getElementById('exitBtn').addEventListener('click', () => {
 //        window.location.href = "optionsButtons.html";
 //        // changeContent('cat');
 //    });
   

}
}
changeContent('pageZero');