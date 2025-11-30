window.onresize = screen;
window.onload = screen;

// function screen(){
//     myWidth = window.innerWidth;
    
//     document.getElementById('size').innerHTML
//     = "Width : " + myWidth + "px";

//     myHeight = window.innerHeight;
//     document.getElementById('sizee').innerHTML
//     = "Height : " + myHeight + "px";
// } 

// var parts= document.getElementById("btn_Con01");
// parts.addEventListener("click", function () {
//     window.location.href = "container01-abakada.html";
// });


function changeContent(pageId) {
    const content = document.getElementById('content');
   content.innerHTML = '';
   
   // Define the content for different "pages" within the containerz
   if (pageId === 'pageOne') {//MATA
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
      .rightArrow{
        position: relative;
        left: 250px;
        margin-top: 10px;
        width: 300px;
        height: 130px;
         background-color: #fff;
        border-radius: 30px;
        background-image: url("./pictures/arrow/arrowBtn2.png");
            background-size: contain;
            background-repeat: no-repeat;
            background-size: cover;
            background-position: center; 
            object-fit: cover;
      }
      .btn4 {
       
      } 
      .btn4:hover {
        background-color: green;     
      } 
      #exit{
        width: 150px;
        height: 150px;
        position: relative;
        right: 90px;
        bottom: 60px;
        /* background-color: red;  */
        background-image: url("./pictures/arrow/arrowBtn1.png");
        background-size: contain;
        background-repeat: no-repeat;
        background-size: cover;
        background-position: center; 
        object-fit: cover;
      }
    
       </style>
       
       <div class="mainText1">
      
       <div class="boxBtnUp">  
       <div id = "exit">
               
       </div>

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
    


      
            <!-- con1 -->
            
            <div class="mainq">
            
            <div class="mainImage_con">
           
            <div class="box1">
                <div id="btn_Con01"><!-- con1 -->
                <button  id="con1B1">a</button>
                <button  id="con1B2">e</button>
                <button  id="con1B3">i</button>
                <button  id="con1B4">o</button>
                <button  id="con1B5">u</button>
            </div>
            <div id="btn_Con02">
                <button  id="con2B1">ba</button>
                <button  id="con2B2">be</button>
                <button  id="con2B3">bi</button>
                <button  id="con2B4">bo</button>
                <button  id="con2B5">bu</button>
            </div>
            <div id="btn_Con03">
                <button  id="con3B1">ka</button>
                <button  id="con3B2">ke</button>
                <button  id="con3B3">ki</button>
                <button  id="con3B4">ko</button>
                <button  id="con3B5">ku</button>
            </div>
            <div id="btn_Con04">
                <button  id="con4B1">da</button>
                <button  id="con4B2">de</button>
                <button  id="con4B3">di</button>
                <button  id="con4B4">do</button>
                <button  id="con4B5">du</button>
            </div>
            <div id="btn_Con05">
                <button  id="con5B1">ga</button>
                <button  id="con5B2">ge</button>
                <button  id="con5B3">gi</button>
                <button  id="con5B4">go</button>
                <button  id="con5B5">gu</button>
                
            </div>
          
            <div class="rightArrow" id= "nextBtn">
                
            </div>
             
          
            </div>
            </div>
          
            
            
            </div><!-- endMain -->
           
            
            </div>
            <!--     
            <div class="container">
                <div class="text">Hello Screen!</div>
            </div> -->
            
            <div id="size"></div>
            <div id="sizee"></div>
   
       `;


      
     
    document.getElementById('btn_Con01', ).addEventListener('click', () => {
        window.location.href = "container01-abakada.html";
    });
    document.getElementById('btn_Con02').addEventListener('click', () => {
        window.location.href = "container02-abakada.html";
    });
    document.getElementById('btn_Con03').addEventListener('click', () => {
        window.location.href = "container03-abakada.html";
    });
    document.getElementById('btn_Con04').addEventListener('click', () => {
        window.location.href = "container04-abakada.html";
    });
    document.getElementById('btn_Con05').addEventListener('click', () => {
        window.location.href = "container05-abakada.html";
    });
    
    var numbers = document.getElementById("exit"); //btn4
    numbers.addEventListener("click", function () {
        window.location.href = "optionsButtons.html";
    });
         
       document.getElementById('nextBtn').addEventListener('click', () => {
           changeContent('pageTwo');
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
    else if (pageId === 'pageTwo') { 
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
      .rightArrow{
        position: relative;
        left: 500px;
        bottom: 140px;
        margin-top: 10px;
        width: 300px;
        height: 130px;
         background-color: #fff;
        border-radius: 30px;
        background-image: url("./pictures/arrow/arrowBtn2.png");
            background-size: contain;
            background-repeat: no-repeat;
            background-size: cover;
            background-position: center; 
            object-fit: cover;
      }
      #exit{
        width: 150px;
        height: 150px;
        position: relative;
        right: 90px;
        bottom: 60px;
        /* background-color: red;  */
        background-image: url("./pictures/arrow/arrowBtn1.png");
        background-size: contain;
        background-repeat: no-repeat;
        background-size: cover;
        background-position: center; 
        object-fit: cover;
      }
    
       </style>
       
       <div class="mainText1">
       <div class="boxBtnUp">  
       <div id = "exit">
               
       </div>
                 
       
     
      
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
       <!-- con1 -->
       
       
       <div class="mainq">
       
       <div class="mainImage_con">
       <div class="box1">
           <div id="btn_Con01"><!-- con1 -->
           <button  id="con1B1">ha</button>
           <button  id="con1B2">he</button>
           <button  id="con1B3">hi</button>
           <button  id="con1B4">ho</button>
           <button  id="con1B5">hu</button>
       </div>
       <div id="btn_Con02">
           <button  id="con2B1">la</button>
           <button  id="con2B2">le</button>
           <button  id="con2B3">li</button>
           <button  id="con2B4">lo</button>
           <button  id="con2B5">lu</button>
       </div>
       <div id="btn_Con03">
           <button  id="con3B1">ma</button>
           <button  id="con3B2">me</button>
           <button  id="con3B3">mi</button>
           <button  id="con3B4">mo</button>
           <button  id="con3B5">mu</button>
       </div>
       <div id="btn_Con04">
           <button  id="con4B1">na</button>
           <button  id="con4B2">ne</button>
           <button  id="con4B3">ni</button>
           <button  id="con4B4">no</button>
           <button  id="con4B5">nu</button>
       </div>
       <div id="btn_Con05">
           <button  id="con5B1">nga</button>
           <button  id="con5B2">nge</button>
           <button  id="con5B3">ngi</button>
           <button  id="con5B4">ngo</button>
           <button  id="con5B5">ngu</button>
       </div>
       

       <div class="leftArrow" id= "backBtn">
                
       </div>

       <div class="rightArrow" id= "nextBtn">
                
            </div>

       </div>
       </div>
       
       
       </div><!-- endMain -->
       
       </div>
       <!--     
       <div class="container">
           <div class="text">Hello Screen!</div>
       </div> -->
       
       <div id="size"></div>
       <div id="sizee"></div>
       
      
       `;
       var numbers = document.getElementById("exit"); //btn4
       numbers.addEventListener("click", function () {
           window.location.href = "optionsButtons.html";
       });
       
       var abcd = document.getElementById("abcd");// btn1
       abcd.addEventListener("click", function () {
       window.location.href = "abcd.html";
       });

       var flashcards = document.getElementById("flashcards"); //btn4
       flashcards.addEventListener("click", function () {
           window.location.href = "flashcardChoices.html";
       });

        var numbers = document.getElementById("numbers"); //btn4
        numbers.addEventListener("click", function () {
            window.location.href = "numbers.html";
        });

       document.getElementById('btn_Con01').addEventListener('click', () => {
        window.location.href = "container06-abakada.html";
    });
    document.getElementById('btn_Con02').addEventListener('click', () => {
        window.location.href = "container07-abakada.html";
    });
    document.getElementById('btn_Con03').addEventListener('click', () => {
        window.location.href = "container08-abakada.html";
    });
    document.getElementById('btn_Con04').addEventListener('click', () => {
        window.location.href = "container09-abakada.html";
    });
    document.getElementById('btn_Con05').addEventListener('click', () => {
        window.location.href = "container010-abakada.html";
    });

       document.getElementById('nextBtn').addEventListener('click', () => {
           changeContent('pageThree');
       });
       document.getElementById('backBtn').addEventListener('click', () => {
           changeContent('pageOne');
       });
    //    document.getElementById('exitBtn').addEventListener('click', () => {
    //        window.location.href = "flashcardChoices.html";
    //        // changeContent('cat');
    //    });
    } 

    else if (pageId === 'pageThree') { //U-LO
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
          .rightArrow{
            position: relative;
            left: 500px;
            bottom: 140px;
            margin-top: 10px;
            width: 300px;
            height: 130px;
             background-color: #fff;
            border-radius: 30px;
            background-image: url("./pictures/arrow/arrowBtn2.png");
                background-size: contain;
                background-repeat: no-repeat;
                background-size: cover;
                background-position: center; 
                object-fit: cover;
          }
          #exit{
            width: 150px;
            height: 150px;
            position: relative;
            right: 90px;
            bottom: 60px;
            /* background-color: red;  */
            background-image: url("./pictures/arrow/arrowBtn1.png");
            background-size: contain;
            background-repeat: no-repeat;
            background-size: cover;
            background-position: center; 
            object-fit: cover;
          }
       </style>
       
       <div class="mainText1">
       <div id="logoPage" class="boxBtnUp">       
       <div id = "exit">
               
            </div>       
        
      
       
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
       <!-- con1 -->
        <div class="mainq">
        
        <div class="mainImage_con">
        <div class="box1">
            <div id="btn_Con01"><!-- con1 -->
            <button  id="con1B1">pa</button>
            <button  id="con1B2">pe</button>
            <button  id="con1B3">pi</button>
            <button  id="con1B4">po</button>
            <button  id="con1B5">pu</button>
        </div>
        <div id="btn_Con02">
            <button  id="con2B1">ra</button>
            <button  id="con2B2">re</button>
            <button  id="con2B3">ri</button>
            <button  id="con2B4">ro</button>
            <button  id="con2B5">ru</button>
        </div>
        <div id="btn_Con03">
            <button  id="con3B1">sa</button>
            <button  id="con3B2">se</button>
            <button  id="con3B3">si</button>
            <button  id="con3B4">so</button>
            <button  id="con3B5">su</button>
        </div>
        <div id="btn_Con04">
            <button  id="con4B1">ta</button>
            <button  id="con4B2">te</button>
            <button  id="con4B3">ti</button>
            <button  id="con4B4">to</button>
            <button  id="con4B5">tu</button>
        </div>
        <div id="btn_Con05">
            <button  id="con5B1">wa</button>
            <button  id="con5B2">we</button>
            <button  id="con5B3">wi</button>
            <button  id="con5B4">wo</button>
            <button  id="con5B5">wu</button>
        </div>

        <div class="leftArrow" id= "backBtn">
                
        </div>
 
        <div class="rightArrow" id= "nextBtn">
                 
             </div>

        </div>
        </div>
        
        
        </div><!-- endMain -->
      
        
        </div>
        <!--     
        <div class="container">
            <div class="text">Hello Screen!</div>
        </div> -->
        
        <div id="size"></div>
        <div id="sizee"></div>
        
        
        `;
        var numbers = document.getElementById("exit"); //btn4
        numbers.addEventListener("click", function () {
            window.location.href = "optionsButtons.html";
        });

       var abcd = document.getElementById("abcd");// btn1
       abcd.addEventListener("click", function () {
       window.location.href = "abcd.html";
       });

       var flashcards = document.getElementById("flashcards"); //btn4
       flashcards.addEventListener("click", function () {
           window.location.href = "flashcardChoices.html";
       });

        var numbers = document.getElementById("numbers"); //btn4
        numbers.addEventListener("click", function () {
            window.location.href = "numbers.html";
        });

        document.getElementById('btn_Con01').addEventListener('click', () => {
            window.location.href = "container011-abakada.html";
        });
        document.getElementById('btn_Con02').addEventListener('click', () => {
            window.location.href = "container012-abakada.html";
        });
        document.getElementById('btn_Con03').addEventListener('click', () => {
            window.location.href = "container013-abakada.html";
        });
        document.getElementById('btn_Con04').addEventListener('click', () => {
            window.location.href = "container014-abakada.html";
        });
        document.getElementById('btn_Con05').addEventListener('click', () => {
            window.location.href = "container015-abakada.html";
        });
        document.getElementById('nextBtn').addEventListener('click', () => {
            changeContent('pageFour');
        });
        document.getElementById('backBtn').addEventListener('click', () => {
            changeContent('pageTwo');
        });
        document.getElementById('exitBtn').addEventListener('click', () => {
            window.location.href = "flashcardChoices.html";
            // changeContent('cat');
        });
    }
    else if (pageId === 'pageFour') { //ILONG
        content.innerHTML = `
        <style>
        #btn_Con005{
            background-color: #e47eb6;
            align-items: center;
            padding-bottom: 20px;
            padding-right: 20px ;
            padding-top: 20px;
            border-bottom-right-radius: 10px ;
            border-bottom-left-radius: 10px ;
            border-top-right-radius: 10px ;
            border-top-left-radius: 10px ;
            margin-top: 10px;
          }
          .leftArrow{
            margin-left: 180px;
            margin-top: 25px;
          }
          #exit{
            width: 150px;
            height: 150px;
            position: relative;
            right: 90px;
            bottom: 60px;
            /* background-color: red;  */
            background-image: url("./pictures/arrow/arrowBtn1.png");
            background-size: contain;
            background-repeat: no-repeat;
            background-size: cover;
            background-position: center; 
            object-fit: cover;
          }
      
    </style>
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
      .rightArrow{
        position: relative;
        left: 230px;
        margin-top: 10px;
        width: 300px;
        height: 130px;
         background-color: #fff;
        border-radius: 30px;
        background-image: url("./pictures/arrow/arrowBtn1.png");
            background-size: contain;
            background-repeat: no-repeat;
            background-size: cover;
            background-position: center; 
            object-fit: cover;
      }
      #btn_Con005{
        margin-top: 8px;
        padding-top: 10px;
        background-color: #e47eb6;
        padding-right: 20px ;
        /* align-items: center; */
        padding-bottom: 20px;
        border-top-right-radius: 10px ;
        border-top-left-radius: 10px ;
        padding-top: 10px;
      }
      #btn_Con005:hover {
        background-color: green;     
      }  
      

  </style>
  
  <div class="mainText1">
  <div class="boxBtnUp">  
  <div id = "exit">
               
            </div>      
  

 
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
        <!-- con1 -->
        <div class="mainq">
        
        <div class="mainImage_con">
        <div class="box1">
            <div id="btn_Con005"><!-- con1 -->
            <button  id="con1B1">ya</button>
            <button  id="con1B2">ye</button>
            <button  id="con1B3">yi</button>
            <button  id="con1B4">yo</button>
            <button  id="con1B5">yu</button>
        </div>
        <div class="rightArrow" id= "backBtn">
                
        </div>
     
        </div>
        </div>
        
        
        </div><!-- endMain -->
        
       
        
        </div>
        <!--     
        <div class="container">
            <div class="text">Hello Screen!</div>
        </div> -->
        
        <div id="size"></div>
        <div id="sizee"></div>
        
        
        `;
         var numbers = document.getElementById("exit"); //btn4
    numbers.addEventListener("click", function () {
        window.location.href = "optionsButtons.html";
    });

       var abcd = document.getElementById("abcd");// btn1
       abcd.addEventListener("click", function () {
       window.location.href = "abcd.html";
       });

       var flashcards = document.getElementById("flashcards"); //btn4
       flashcards.addEventListener("click", function () {
           window.location.href = "flashcardChoices.html";
       });

        var numbers = document.getElementById("numbers"); //btn4
        numbers.addEventListener("click", function () {
            window.location.href = "numbers.html";
        });

        document.getElementById('backBtn').addEventListener('click', () => {
            changeContent('pageThree');
        });
        document.getElementById('btn_Con005').addEventListener('click', () => {
            window.location.href = "container016-abakada.html";
        });
        // document.getElementById('exitBtn').addEventListener('click', () => {
        //     window.location.href = "flashcardChoices.html";
        //     // changeContent('cat');
        // });
    }


    // else if (pageId === 'pageFive') { //DILA
    //     content.innerHTML = `
    //     <style>
    //     body{
    
    //    }
    //  .box1{
    //      background-image: url("./pictures/bodyParts/DI-LA.png");
    //  }
 
    //   </style>
    //     <div id="content">
    //     <div class="container">
        
    //     <div class="header">
    //     <div class="headerLogo"></div>
    //     <div class="headerMenu">
    //     <button class="exit" id="exitBtn">UMALIS</button>
    //     </div>
    //     </div> <!-- endHeader -->
        
    //     <div class="main">
        
    //     <div class="mainImage_con">
    //     <div class="box1"></div>
    //     </div>
        
    //     <div class="mainLine_con">
    //     <div class="box2"></div>
    //     </div>
        
    //     <div class="mainText_con">
    //     <div class="box3">DI-LA</div>
    //     </div>
        
    //     </div><!-- endMain -->
        
    //     <div class="footer">
    //     <button class="footerBtn1"  id="backBtn">BUMALIK</button>
    //     <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
    //     <button class="footerBtn3"  id="sound">TUNOG</button>
    //     </div> <!-- endFooter -->
        
    //     </div><!-- endContainer -->
    //     </div><!-- endContentId -->
    //     `;
    //     document.getElementById('nextBtn').addEventListener('click', () => {
    //         changeContent('pageSix');
    //     });
    //     document.getElementById('backBtn').addEventListener('click', () => {
    //         changeContent('pageFour');
    //     });
    //     document.getElementById('exitBtn').addEventListener('click', () => {
    //         window.location.href = "flashcardChoices.html";
    //         // changeContent('cat');
    //     });
    // }
    // else if (pageId === 'pageSix') { //BRASO
    //     content.innerHTML = `
    //     <style>
    //     body{
    
    //    }
    //  .box1{
    //      background-image: url("./pictures/bodyParts/BRA-SO.png");
    //  }
 
    //   </style>
    //     <div id="content">
    //     <div class="container">
        
    //     <div class="header">
    //     <div class="headerLogo"></div>
    //     <div class="headerMenu">
    //     <button class="exit" id="exitBtn">UMALIS</button>
    //     </div>
    //     </div> <!-- endHeader -->
        
    //     <div class="main">
        
    //     <div class="mainImage_con">
    //     <div class="box1"></div>
    //     </div>
        
    //     <div class="mainLine_con">
    //     <div class="box2"></div>
    //     </div>
        
    //     <div class="mainText_con">
    //     <div class="box3">BRA-SO</div>
    //     </div>
        
    //     </div><!-- endMain -->
        
    //     <div class="footer">
    //     <button class="footerBtn1"  id="backBtn">BUMALIK</button>
    //     <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
    //     <button class="footerBtn3"  id="sound">TUNOG</button>
    //     </div> <!-- endFooter -->
        
    //     </div><!-- endContainer -->
    //     </div><!-- endContentId -->
    //     `;
    //     document.getElementById('nextBtn').addEventListener('click', () => {
    //         changeContent('pageSeven');
    //     });
    //     document.getElementById('backBtn').addEventListener('click', () => {
    //         changeContent('pageFive');
    //     });
    //     document.getElementById('exitBtn').addEventListener('click', () => {
    //         window.location.href = "flashcardChoices.html";
    //         // changeContent('cat');
    //     });  
    // }
    // else if (pageId === 'pageSeven') { //BALIKAT
    //     content.innerHTML = `
    //     <style>
    //     body{
    
    //    }
    //  .box1{
    //      background-image: url("./pictures/bodyParts/BALI-KAT.png");
    //  }
 
    //   </style>
    //     <div id="content">
    //     <div class="container">
        
    //     <div class="header">
    //     <div class="headerLogo"></div>
    //     <div class="headerMenu">
    //     <button class="exit" id="exitBtn">UMALIS</button>
    //     </div>
    //     </div> <!-- endHeader -->
        
    //     <div class="main">
        
    //     <div class="mainImage_con">
    //     <div class="box1"></div>
    //     </div>
        
    //     <div class="mainLine_con">
    //     <div class="box2"></div>
    //     </div>
        
    //     <div class="mainText_con">
    //     <div class="box3">BALI-KAT</div>
    //     </div>
        
    //     </div><!-- endMain -->
        
    //     <div class="footer">
    //     <button class="footerBtn1"  id="backBtn">BUMALIK</button>
    //     <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
    //     <button class="footerBtn3"  id="sound">TUNOG</button>
    //     </div> <!-- endFooter -->
        
    //     </div><!-- endContainer -->
    //     </div><!-- endContentId -->
    //     `;
    //     document.getElementById('nextBtn').addEventListener('click', () => {
    //         changeContent('pageEight');
    //     });
    //     document.getElementById('backBtn').addEventListener('click', () => {
    //         changeContent('pageSix');
    //     });
    //     document.getElementById('exitBtn').addEventListener('click', () => {
    //         window.location.href = "flashcardChoices.html";
    //         // changeContent('cat');
    //     });  
    // }
    // else if (pageId === 'pageEight') { //PANGA
    //     content.innerHTML = `
    //     <style>
    //     body{
    
    //    }
    //  .box1{
    //      background-image: url("./pictures/bodyParts/PA-NGA.png");
    //  }
 
    //   </style>
    //     <div id="content">
    //     <div class="container">
        
    //     <div class="header">
    //     <div class="headerLogo"></div>
    //     <div class="headerMenu">
    //     <button class="exit" id="exitBtn">UMALIS</button>
    //     </div>
    //     </div> <!-- endHeader -->
        
    //     <div class="main">
        
    //     <div class="mainImage_con">
    //     <div class="box1"></div>
    //     </div>
        
    //     <div class="mainLine_con">
    //     <div class="box2"></div>
    //     </div>
        
    //     <div class="mainText_con">
    //     <div class="box3">PA-NGA</div>
    //     </div>
        
    //     </div><!-- endMain -->
        
    //     <div class="footer">
    //     <button class="footerBtn1"  id="backBtn">BUMALIK</button>
    //     <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
    //     <button class="footerBtn3"  id="sound">TUNOG</button>
    //     </div> <!-- endFooter -->
        
    //     </div><!-- endContainer -->
    //     </div><!-- endContentId -->
    //     `;
    //     document.getElementById('nextBtn').addEventListener('click', () => {
    //         changeContent('pageNine');
    //     });
    //     document.getElementById('backBtn').addEventListener('click', () => {
    //         changeContent('pageSeven');
    //     });
    //     document.getElementById('exitBtn').addEventListener('click', () => {
    //         window.location.href = "flashcardChoices.html";
    //         // changeContent('cat');
    //     });  
    // }
    // else if (pageId === 'pageNine') { //LEEG
    //     content.innerHTML = `
    //     <style>
    //     body{
    
    //    }
    //  .box1{
    //      background-image: url("./pictures/bodyParts/LE-EG.png");
    //  }
 
    //   </style>
    //     <div id="content">
    //     <div class="container">
        
    //     <div class="header">
    //     <div class="headerLogo"></div>
    //     <div class="headerMenu">
    //     <button class="exit" id="exitBtn">UMALIS</button>
    //     </div>
    //     </div> <!-- endHeader -->
        
    //     <div class="main">
        
    //     <div class="mainImage_con">
    //     <div class="box1"></div>
    //     </div>
        
    //     <div class="mainLine_con">
    //     <div class="box2"></div>
    //     </div>
        
    //     <div class="mainText_con">
    //     <div class="box3">LE-EG</div>
    //     </div>
        
    //     </div><!-- endMain -->
        
    //     <div class="footer">
    //     <button class="footerBtn1"  id="backBtn">BUMALIK</button>
    //     <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
    //     <button class="footerBtn3"  id="sound">TUNOG</button>
    //     </div> <!-- endFooter -->
        
    //     </div><!-- endContainer -->
    //     </div><!-- endContentId -->
    //     `;
    //     document.getElementById('nextBtn').addEventListener('click', () => {
    //         changeContent('pageTen');
    //     });
    //     document.getElementById('backBtn').addEventListener('click', () => {
    //         changeContent('pageEight');
    //     });
    //     document.getElementById('exitBtn').addEventListener('click', () => {
    //         window.location.href = "flashcardChoices.html";
    //         // changeContent('cat');
    //     });  
    // }
    // else if (pageId === 'pageTen') { //LABI
    //     content.innerHTML = `
    //     <style>
    //     body{
    
    //    }
    //  .box1{
    //      background-image: url("./pictures/bodyParts/LA-BI.png");
    //  }
 
    //   </style>
    //     <div id="content">
    //     <div class="container">
        
    //     <div class="header">
    //     <div class="headerLogo"></div>
    //     <div class="headerMenu">
    //     <button class="exit" id="exitBtn">UMALIS</button>
    //     </div>
    //     </div> <!-- endHeader -->
        
    //     <div class="main">
        
    //     <div class="mainImage_con">
    //     <div class="box1"></div>
    //     </div>
        
    //     <div class="mainLine_con">
    //     <div class="box2"></div>
    //     </div>
        
    //     <div class="mainText_con">
    //     <div class="box3">LA-BI</div>
    //     </div>
        
    //     </div><!-- endMain -->
        
    //     <div class="footer">
    //     <button class="footerBtn1"  id="backBtn">BUMALIK</button>
    //     <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
    //     <button class="footerBtn3"  id="sound">TUNOG</button>
    //     </div> <!-- endFooter -->
        
    //     </div><!-- endContainer -->
    //     </div><!-- endContentId -->
    //     `;
    //     document.getElementById('nextBtn').addEventListener('click', () => {
    //         changeContent('pageEleven');
    //     });
    //     document.getElementById('backBtn').addEventListener('click', () => {
    //         changeContent('pageNine');
    //     });
    //     document.getElementById('exitBtn').addEventListener('click', () => {
    //         window.location.href = "flashcardChoices.html";
    //         // changeContent('cat');
    //     });  
    // }
    // else if (pageId === 'pageEleven') { //PAA
    //     content.innerHTML = `
    //     <style>
    //     body{
    
    //    }
    //  .box1{
    //      background-image: url("./pictures/bodyParts/PA-A.png");
    //  }
 
    //   </style>
    //     <div id="content">
    //     <div class="container">
        
    //     <div class="header">
    //     <div class="headerLogo"></div>
    //     <div class="headerMenu">
    //     <button class="exit" id="exitBtn">UMALIS</button>
    //     </div>
    //     </div> <!-- endHeader -->
        
    //     <div class="main">
        
    //     <div class="mainImage_con">
    //     <div class="box1"></div>
    //     </div>
        
    //     <div class="mainLine_con">
    //     <div class="box2"></div>
    //     </div>
        
    //     <div class="mainText_con">
    //     <div class="box3">PA-A</div>
    //     </div>
        
    //     </div><!-- endMain -->
        
    //     <div class="footer">
    //     <button class="footerBtn1"  id="backBtn">BUMALIK</button>
    //     <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
    //     <button class="footerBtn3"  id="sound">TUNOG</button>
    //     </div> <!-- endFooter -->
        
    //     </div><!-- endContainer -->
    //     </div><!-- endContentId -->
    //     `;
    //     document.getElementById('nextBtn').addEventListener('click', () => {
    //         changeContent('pageTwelve');
    //     });
    //     document.getElementById('backBtn').addEventListener('click', () => {
    //         changeContent('pageTen');
    //     });
    //     document.getElementById('exitBtn').addEventListener('click', () => {
    //         window.location.href = "flashcardChoices.html";
    //         // changeContent('cat');
    //     });  
    // }
    // else if (pageId === 'pageTwelve') { //TENGA
    //     content.innerHTML = `
    //     <style>
    //     body{
    
    //    }
    //  .box1{
    //      background-image: url("./pictures/bodyParts/TE-NGA.png");
    //  }
 
    //   </style>
    //     <div id="content">
    //     <div class="container">
        
    //     <div class="header">
    //     <div class="headerLogo"></div>
    //     <div class="headerMenu">
    //     <button class="exit" id="exitBtn">UMALIS</button>
    //     </div>
    //     </div> <!-- endHeader -->
        
    //     <div class="main">
        
    //     <div class="mainImage_con">
    //     <div class="box1"></div>
    //     </div>
        
    //     <div class="mainLine_con">
    //     <div class="box2"></div>
    //     </div>
        
    //     <div class="mainText_con">
    //     <div class="box3">TE-NGA</div>
    //     </div>
        
    //     </div><!-- endMain -->
        
    //     <div class="footer">
    //     <button class="footerBtn1"  id="backBtn">BUMALIK</button>
    //     <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
    //     <button class="footerBtn3"  id="sound">TUNOG</button>
    //     </div> <!-- endFooter -->
        
    //     </div><!-- endContainer -->
    //     </div><!-- endContentId -->
    //     `;
    //     document.getElementById('nextBtn').addEventListener('click', () => {
    //         changeContent('pageThirteen');
    //     });
    //     document.getElementById('backBtn').addEventListener('click', () => {
    //         changeContent('pageEleven');
    //     });
    //     document.getElementById('exitBtn').addEventListener('click', () => {
    //         window.location.href = "flashcardChoices.html";
    //         // changeContent('cat');
    //     });  
    // }
    // else if (pageId === 'pageThirteen') { //SIKO
    //     content.innerHTML = `
    //     <style>
    //     body{
    
    //    }
    //  .box1{
    //      background-image: url("./pictures/bodyParts/SI-KO.png");
    //  }
 
    //   </style>
    //     <div id="content">
    //     <div class="container">
        
    //     <div class="header">
    //     <div class="headerLogo"></div>
    //     <div class="headerMenu">
    //     <button class="exit" id="exitBtn">UMALIS</button>
    //     </div>
    //     </div> <!-- endHeader -->
        
    //     <div class="main">
        
    //     <div class="mainImage_con">
    //     <div class="box1"></div>
    //     </div>
        
    //     <div class="mainLine_con">
    //     <div class="box2"></div>
    //     </div>
        
    //     <div class="mainText_con">
    //     <div class="box3">SI-KO</div>
    //     </div>
        
    //     </div><!-- endMain -->
        
    //     <div class="footer">
    //     <button class="footerBtn1"  id="backBtn">BUMALIK</button>
    //     <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
    //     <button class="footerBtn3"  id="sound">TUNOG</button>
    //     </div> <!-- endFooter -->
        
    //     </div><!-- endContainer -->
    //     </div><!-- endContentId -->
    //     `;
    //     document.getElementById('nextBtn').addEventListener('click', () => {
    //         changeContent('pageFourteen');
    //     });
    //     document.getElementById('backBtn').addEventListener('click', () => {
    //         changeContent('pageTwelve');
    //     });
    //     document.getElementById('exitBtn').addEventListener('click', () => {
    //         window.location.href = "flashcardChoices.html";
    //         // changeContent('cat');
    //     });  
    // }
    // else if (pageId === 'pageFourteen') { //NGIPIN
    //     content.innerHTML = `
    //     <style>
    //     body{
    
    //    }
    //  .box1{
    //      background-image: url("./pictures/bodyParts/NGI-PIN.png");
    //  }
 
    //   </style>
    //     <div id="content">
    //     <div class="container">
        
    //     <div class="header">
    //     <div class="headerLogo"></div>
    //     <div class="headerMenu">
    //     <button class="exit" id="exitBtn">UMALIS</button>
    //     </div>
    //     </div> <!-- endHeader -->
        
    //     <div class="main">
        
    //     <div class="mainImage_con">
    //     <div class="box1"></div>
    //     </div>
        
    //     <div class="mainLine_con">
    //     <div class="box2"></div>
    //     </div>
        
    //     <div class="mainText_con">
    //     <div class="box3">NGI-PIN</div>
    //     </div>
        
    //     </div><!-- endMain -->
        
    //     <div class="footer">
    //     <button class="footerBtn1"  id="backBtn">BUMALIK</button>
    //     <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
    //     <button class="footerBtn3"  id="sound">TUNOG</button>
    //     </div> <!-- endFooter -->
        
    //     </div><!-- endContainer -->
    //     </div><!-- endContentId -->
    //     `;
    //     document.getElementById('nextBtn').addEventListener('click', () => {
    //         changeContent('pageFifteen');
    //     });
    //     document.getElementById('backBtn').addEventListener('click', () => {
    //         changeContent('pageThirteen');
    //     });
    //     document.getElementById('exitBtn').addEventListener('click', () => {
    //         window.location.href = "flashcardChoices.html";
    //         // changeContent('cat');
    //     });  
    // }
    // else if (pageId === 'pageFifteen') { //DIBDIB
    //     content.innerHTML = `
    //     <style>
    //     body{
    
    //    }
    //  .box1{
    //      background-image: url("./pictures/bodyParts/DIB-DIB.png");
    //  }
 
    //   </style>
    //     <div id="content">
    //     <div class="container">
        
    //     <div class="header">
    //     <div class="headerLogo"></div>
    //     <div class="headerMenu">
    //     <button class="exit" id="exitBtn">UMALIS</button>
    //     </div>
    //     </div> <!-- endHeader -->
        
    //     <div class="main">
        
    //     <div class="mainImage_con">
    //     <div class="box1"></div>
    //     </div>
        
    //     <div class="mainLine_con">
    //     <div class="box2"></div>
    //     </div>
        
    //     <div class="mainText_con">
    //     <div class="box3">DIB-DIB</div>
    //     </div>
        
    //     </div><!-- endMain -->
        
    //     <div class="footer">
    //     <button class="footerBtn1"  id="backBtn">BUMALIK</button>
    //     <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
    //     <button class="footerBtn3"  id="sound">TUNOG</button>
    //     </div> <!-- endFooter -->
        
    //     </div><!-- endContainer -->
    //     </div><!-- endContentId -->
    //     `;
    //     document.getElementById('nextBtn').addEventListener('click', () => {
    //         changeContent('pageSixteen');
    //     });
    //     document.getElementById('backBtn').addEventListener('click', () => {
    //         changeContent('pageFourteen');
    //     });
    //     document.getElementById('exitBtn').addEventListener('click', () => {
    //         window.location.href = "flashcardChoices.html";
    //         // changeContent('cat');
    //     });  
    // }
    // else if (pageId === 'pageSixteen') { //TIYAN
    //     content.innerHTML = `
    //     <style>
    //     body{
    
    //    }
    //  .box1{
    //      background-image: url("./pictures/bodyParts/TI-YAN.png");
    //  }
 
    //   </style>
    //     <div id="content">
    //     <div class="container">
        
    //     <div class="header">
    //     <div class="headerLogo"></div>
    //     <div class="headerMenu">
    //     <button class="exit" id="exitBtn">UMALIS</button>
    //     </div>
    //     </div> <!-- endHeader -->
        
    //     <div class="main">
        
    //     <div class="mainImage_con">
    //     <div class="box1"></div>
    //     </div>
        
    //     <div class="mainLine_con">
    //     <div class="box2"></div>
    //     </div>
        
    //     <div class="mainText_con">
    //     <div class="box3">TI-YAN</div>
    //     </div>
        
    //     </div><!-- endMain -->
        
    //     <div class="footer">
    //     <button class="footerBtn1"  id="backBtn">BUMALIK</button>
    //     <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
    //     <button class="footerBtn3"  id="sound">TUNOG</button>
    //     </div> <!-- endFooter -->
        
    //     </div><!-- endContainer -->
    //     </div><!-- endContentId -->
    //     `;
    //     document.getElementById('nextBtn').addEventListener('click', () => {
    //         changeContent('pageSeventeen');
    //     });
    //     document.getElementById('backBtn').addEventListener('click', () => {
    //         changeContent('pageFifteen');
    //     });
    //     document.getElementById('exitBtn').addEventListener('click', () => {
    //         window.location.href = "flashcardChoices.html";
    //         // changeContent('cat');
    //     });  
    // }
    // else if (pageId === 'pageSeventeen') { //eyes
    //     content.innerHTML = `
    //     <div id="content">
    //     <div class="container">
        
    //     <div class="header">
    //     <div class="headerLogo"></div>
    //     <div class="headerMenu">
    //     <button class="exit" id="exitBtn">UMALIS</button>
    //     </div>
    //     </div> <!-- endHeader -->
        
    //     <div class="main">
        
    //     <div class="mainImage_con">
    //     <div class="box1"></div>
    //     </div>
        
    //     <div class="mainLine_con">
    //     <div class="box2"></div>
    //     </div>
        
    //     <div class="mainText_con">
    //     <div class="box3">I-BON</div>
    //     </div>
        
    //     </div><!-- endMain -->
        
    //     <div class="footer">
    //     <button class="footerBtn1"  id="backBtn">BUMALIK</button>
    //     <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
    //     <button class="footerBtn3"  id="sound">TUNOG</button>
    //     </div> <!-- endFooter -->
        
    //     </div><!-- endContainer -->
    //     </div><!-- endContentId -->
    //     `;
    //     document.getElementById('nextBtn').addEventListener('click', () => {
    //         changeContent('pageEighteen');
    //     });
    //     document.getElementById('backBtn').addEventListener('click', () => {
    //         changeContent('pageSixteen');
    //     });
    //     document.getElementById('exitBtn').addEventListener('click', () => {
    //         window.location.href = "flashcardChoices.html";
    //         // changeContent('cat');
    //     });  
    // }
    // else if (pageId === 'pageEighteen') { //eyes
    //     content.innerHTML = `
    //     <div id="content">
    //     <div class="container">
        
    //     <div class="header">
    //     <div class="headerLogo"></div>
    //     <div class="headerMenu">
    //     <button class="exit" id="exitBtn">UMALIS</button>
    //     </div>
    //     </div> <!-- endHeader -->
        
    //     <div class="main">
        
    //     <div class="mainImage_con">
    //     <div class="box1"></div>
    //     </div>
        
    //     <div class="mainLine_con">
    //     <div class="box2"></div>
    //     </div>
        
    //     <div class="mainText_con">
    //     <div class="box3">I-BON</div>
    //     </div>
        
    //     </div><!-- endMain -->
        
    //     <div class="footer">
    //     <button class="footerBtn1"  id="backBtn">BUMALIK</button>
    //     <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
    //     <button class="footerBtn3"  id="sound">TUNOG</button>
    //     </div> <!-- endFooter -->
        
    //     </div><!-- endContainer -->
    //     </div><!-- endContentId -->
    //     `;
    //     document.getElementById('nextBtn').addEventListener('click', () => {
    //         changeContent('pageNineteen');
    //     });
    //     document.getElementById('backBtn').addEventListener('click', () => {
    //         changeContent('pageSeventeen');
    //     });
    //     document.getElementById('exitBtn').addEventListener('click', () => {
    //         window.location.href = "flashcardChoices.html";
    //         // changeContent('cat');
    //     });  
    // }
    // else if (pageId === 'pageNineteen') { //eyes
    //     content.innerHTML = `
    //     <div id="content">
    //     <div class="container">
        
    //     <div class="header">
    //     <div class="headerLogo"></div>
    //     <div class="headerMenu">
    //     <button class="exit" id="exitBtn">UMALIS</button>
    //     </div>
    //     </div> <!-- endHeader -->
        
    //     <div class="main">
        
    //     <div class="mainImage_con">
    //     <div class="box1"></div>
    //     </div>
        
    //     <div class="mainLine_con">
    //     <div class="box2"></div>
    //     </div>
        
    //     <div class="mainText_con">
    //     <div class="box3">I-BON</div>
    //     </div>
        
    //     </div><!-- endMain -->
        
    //     <div class="footer">
    //     <button class="footerBtn1"  id="backBtn">BUMALIK</button>
    //     <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
    //     <button class="footerBtn3"  id="sound">TUNOG</button>
    //     </div> <!-- endFooter -->
        
    //     </div><!-- endContainer -->
    //     </div><!-- endContentId -->
    //     `;
    //     document.getElementById('nextBtn').addEventListener('click', () => {
    //         changeContent('pageTwenty');
    //     });
    //     document.getElementById('backBtn').addEventListener('click', () => {
    //         changeContent('pageEighteen');
    //     });
    //     document.getElementById('exitBtn').addEventListener('click', () => {
    //         window.location.href = "flashcardChoices.html";
    //         // changeContent('cat');
    //     });  
    // }
    // else if (pageId === 'pageTwenty') { //eyes
    //     content.innerHTML = `
    //     <div id="content">
    //     <div class="container">
        
    //     <div class="header">
    //     <div class="headerLogo"></div>
    //     <div class="headerMenu">
    //     <button class="exit" id="exitBtn">UMALIS</button>
    //     </div>
    //     </div> <!-- endHeader -->
        
    //     <div class="main">
        
    //     <div class="mainImage_con">
    //     <div class="box1"></div>
    //     </div>
        
    //     <div class="mainLine_con">
    //     <div class="box2"></div>
    //     </div>
        
    //     <div class="mainText_con">
    //     <div class="box3">I-BON</div>
    //     </div>
        
    //     </div><!-- endMain -->
        
    //     <div class="footer">
    //     <button class="footerBtn1"  id="backBtn">BUMALIK</button>
    //     <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
    //     <button class="footerBtn3"  id="sound">TUNOG</button>
    //     </div> <!-- endFooter -->
        
    //     </div><!-- endContainer -->
    //     </div><!-- endContentId -->
    //     `;
    //     document.getElementById('nextBtn').addEventListener('click', () => {
    //         changeContent('pageTwentyone');
    //     });
    //     document.getElementById('backBtn').addEventListener('click', () => {
    //         changeContent('pageNineteen');
    //     });
    //     document.getElementById('exitBtn').addEventListener('click', () => {
    //         window.location.href = "flashcardChoices.html";
    //         // changeContent('cat');
    //     });  
    // }
    // else if (pageId === 'pageTwentyone') { //eyes
    //     content.innerHTML = `
    //     <div id="content">
    //     <div class="container">
        
    //     <div class="header">
    //     <div class="headerLogo"></div>
    //     <div class="headerMenu">
    //     <button class="exit" id="exitBtn">UMALIS</button>
    //     </div>
    //     </div> <!-- endHeader -->
        
    //     <div class="main">
        
    //     <div class="mainImage_con">
    //     <div class="box1"></div>
    //     </div>
        
    //     <div class="mainLine_con">
    //     <div class="box2"></div>
    //     </div>
        
    //     <div class="mainText_con">
    //     <div class="box3">I-BON</div>
    //     </div>
        
    //     </div><!-- endMain -->
        
    //     <div class="footer">
    //     <button class="footerBtn1"  id="backBtn">BUMALIK</button>
    //     <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
    //     <button class="footerBtn3"  id="sound">TUNOG</button>
    //     </div> <!-- endFooter -->
        
    //     </div><!-- endContainer -->
    //     </div><!-- endContentId -->
    //     `;
    //     document.getElementById('nextBtn').addEventListener('click', () => {
    //         changeContent('pageTwentytwo');
    //     });
    //     document.getElementById('backBtn').addEventListener('click', () => {
    //         changeContent('pageTwenty');
    //     });
    //     document.getElementById('exitBtn').addEventListener('click', () => {
    //         window.location.href = "flashcardChoices.html";
    //         // changeContent('cat');
    //     });  
    // }
    // else if (pageId === 'pageTwentytwo') { //eyes
    //     content.innerHTML = `
    //     <div id="content">
    //     <div class="container">
        
    //     <div class="header">
    //     <div class="headerLogo"></div>
    //     <div class="headerMenu">
    //     <button class="exit" id="exitBtn">UMALIS</button>
    //     </div>
    //     </div> <!-- endHeader -->
        
    //     <div class="main">
        
    //     <div class="mainImage_con">
    //     <div class="box1"></div>
    //     </div>
        
    //     <div class="mainLine_con">
    //     <div class="box2"></div>
    //     </div>
        
    //     <div class="mainText_con">
    //     <div class="box3">I-BON</div>
    //     </div>
        
    //     </div><!-- endMain -->
        
    //     <div class="footer">
    //     <button class="footerBtn1"  id="backBtn">BUMALIK</button>
    //     <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
    //     <button class="footerBtn3"  id="sound">TUNOG</button>
    //     </div> <!-- endFooter -->
        
    //     </div><!-- endContainer -->
    //     </div><!-- endContentId -->
    //     `;
    //     document.getElementById('nextBtn').addEventListener('click', () => {
    //         changeContent('pageTwentythree');
    //     });
    //     document.getElementById('backBtn').addEventListener('click', () => {
    //         changeContent('pageTwentyOne');
    //     });
    //     document.getElementById('exitBtn').addEventListener('click', () => {
    //         window.location.href = "flashcardChoices.html";
    //         // changeContent('cat');
    //     });  
    // }
    // else if (pageId === 'pageTwentythree') { //eyes
    //     content.innerHTML = `
    //     <div id="content">
    //     <div class="container">
        
    //     <div class="header">
    //     <div class="headerLogo"></div>
    //     <div class="headerMenu">
    //     <button class="exit" id="exitBtn">UMALIS</button>
    //     </div>
    //     </div> <!-- endHeader -->
        
    //     <div class="main">
        
    //     <div class="mainImage_con">
    //     <div class="box1"></div>
    //     </div>
        
    //     <div class="mainLine_con">
    //     <div class="box2"></div>
    //     </div>
        
    //     <div class="mainText_con">
    //     <div class="box3">I-BON</div>
    //     </div>
        
    //     </div><!-- endMain -->
        
    //     <div class="footer">
    //     <button class="footerBtn1"  id="backBtn">BUMALIK</button>
    //     <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
    //     <button class="footerBtn3"  id="sound">TUNOG</button>
    //     </div> <!-- endFooter -->
        
    //     </div><!-- endContainer -->
    //     </div><!-- endContentId -->
    //     `;
    //     document.getElementById('nextBtn').addEventListener('click', () => {
    //         changeContent('pageTwentyfour');
    //     });
    //     document.getElementById('backBtn').addEventListener('click', () => {
    //         changeContent('pageTwentytwo');
    //     });
    //     document.getElementById('exitBtn').addEventListener('click', () => {
    //         window.location.href = "flashcardChoices.html";
    //         // changeContent('cat');
    //     });  
    // }
    // else if (pageId === 'pageTwentyfour') { //eyes
    //     content.innerHTML = `
    //     <div id="content">
    //     <div class="container">
        
    //     <div class="header">
    //     <div class="headerLogo"></div>
    //     <div class="headerMenu">
    //     <button class="exit" id="exitBtn">UMALIS</button>
    //     </div>
    //     </div> <!-- endHeader -->
        
    //     <div class="main">
        
    //     <div class="mainImage_con">
    //     <div class="box1"></div>
    //     </div>
        
    //     <div class="mainLine_con">
    //     <div class="box2"></div>
    //     </div>
        
    //     <div class="mainText_con">
    //     <div class="box3">I-BON</div>
    //     </div>
        
    //     </div><!-- endMain -->
        
    //     <div class="footer">
    //     <button class="footerBtn1"  id="backBtn">BUMALIK</button>
    //     <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
    //     <button class="footerBtn3"  id="sound">TUNOG</button>
    //     </div> <!-- endFooter -->
        
    //     </div><!-- endContainer -->
    //     </div><!-- endContentId -->
    //     `;
    //     document.getElementById('nextBtn').addEventListener('click', () => {
    //         changeContent('pageTwentyfive');
    //     });
    //     document.getElementById('backBtn').addEventListener('click', () => {
    //         changeContent('pageTwentythree');
    //     });
    //     document.getElementById('exitBtn').addEventListener('click', () => {
    //         window.location.href = "flashcardChoices.html";
    //         // changeContent('cat');
    //     });  
    // }
    // else if (pageId === 'pageTwentyfive') { //eyes
    //     content.innerHTML = `
    //     <div id="content">
    //     <div class="container">
        
    //     <div class="header">
    //     <div class="headerLogo"></div>
    //     <div class="headerMenu">
    //     <button class="exit" id="exitBtn">UMALIS</button>
    //     </div>
    //     </div> <!-- endHeader -->
        
    //     <div class="main">
        
    //     <div class="mainImage_con">
    //     <div class="box1"></div>
    //     </div>
        
    //     <div class="mainLine_con">
    //     <div class="box2"></div>
    //     </div>
        
    //     <div class="mainText_con">
    //     <div class="box3">I-BON</div>
    //     </div>
        
    //     </div><!-- endMain -->
        
    //     <div class="footer">
    //     <button class="footerBtn1"  id="backBtn">BUMALIK</button>
    //     <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
    //     <button class="footerBtn3"  id="sound">TUNOG</button>
    //     </div> <!-- endFooter -->
        
    //     </div><!-- endContainer -->
    //     </div><!-- endContentId -->
    //     `;
    //     document.getElementById('nextBtn').addEventListener('click', () => {
    //         changeContent('pageTwentysix');
    //     });
    //     document.getElementById('backBtn').addEventListener('click', () => {
    //         changeContent('pageTwentyfour');
    //     });
    //     document.getElementById('exitBtn').addEventListener('click', () => {
    //         window.location.href = "flashcar dChoices.html";
    //         // changeContent('cat');
    //     });  
    // }
    // else if (pageId === 'pageTwentysix') { //eyes
    //     content.innerHTML = `
    //     <div id="content">
    //     <div class="container">
        
    //     <div class="header">
    //     <div class="headerLogo"></div>
    //     <div class="headerMenu">
    //     <button class="exit" id="exitBtn">UMALIS</button>
    //     </div>
    //     </div> <!-- endHeader -->
        
    //     <div class="main">
        
    //     <div class="mainImage_con">
    //     <div class="box1"></div>
    //     </div>
        
    //     <div class="mainLine_con">
    //     <div class="box2"></div>
    //     </div>
        
    //     <div class="mainText_con">
    //     <div class="box3">I-BON</div>
    //     </div>
        
    //     </div><!-- endMain -->
        
    //     <div class="footer">
    //     <button class="footerBtn1"  id="backBtn">BUMALIK</button>
    //     <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
    //     <button class="footerBtn3"  id="sound">TUNOG</button>
    //     </div> <!-- endFooter -->
        
    //     </div><!-- endContainer -->
    //     </div><!-- endContentId -->
    //     `;
    //     document.getElementById('nextBtn').addEventListener('click', () => {
    //         changeContent('pageTwentyseven');
    //     });
    //     document.getElementById('backBtn').addEventListener('click', () => {
    //         changeContent('pageTwentyfive');
    //     });
    //     document.getElementById('exitBtn').addEventListener('click', () => {
    //         window.location.href = "flashcardChoices.html";
    //         // changeContent('cat');
    //     });  
    // }


   }

changeContent('pageOne');







