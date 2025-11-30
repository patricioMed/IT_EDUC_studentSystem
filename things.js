function changeContent(pageId) {
    const content = document.getElementById('content');
   content.innerHTML = '';
   // Define the content for different "pages" within the container
   if (pageId === 'pageOne') {//CELLPHONE
       content.innerHTML = `
       <style>
       body{
   
      }
    .box1{
        background-image: url("./pictures/Thing/CELLPHONE.png");
    }

     </style>

       <div id="content">
<div class="container">

<div class="header">
<div class="headerLogo"></div>
<div class="headerMenu">
<button class="exit" id="exitBtn">UMALIS</button>
</div>
</div> <!-- endHeader -->

<div class="main">

<div class="mainImage_con">
<div class="box1"></div>
</div>

<div class="mainLine_con">
<div class="box2"></div>
</div>

<div class="mainText_con">
<div class="box3">Sel-pon</div>
</div>

</div><!-- endMain -->

<div class="footer">
<button class="footerBtn1"  id="backBtn">BUMALIK</button>
<button class="footerBtn2"  id="nextBtn">TUMULOY</button>
<!-- <button class="footerBtn3"  id="sound">TUNOG</button> -->
</div> <!-- endFooter -->

</div><!-- endContainer -->
</div><!-- endContentId -->
       `;
       //  content.style.backgroundColor = 'green';
       document.getElementById('nextBtn').addEventListener('click', () => {
           changeContent('pageTwo');
       });
       document.getElementById('backBtn').addEventListener('click', () => {
           window.location.href = "flashcardChoices.html";
           // changeContent('cat');
       });
       document.getElementById('exitBtn').addEventListener('click', () => {
           window.location.href = "flashcardChoices.html";
           // changeContent('cat');
       });

   }
    else if (pageId === 'pageTwo') { //CHAIR
       content.innerHTML = `
       <style>
       body{
   
      }
    .box1{
        background-image: url("./pictures/Thing/CHAIR.png");
    }

     </style>

       <div id="content">
       <div class="container">
       
       <div class="header">
       <div class="headerLogo"></div>
       <div class="headerMenu">
       <button class="exit" id="exitBtn">UMALIS</button>
       </div>
       </div> <!-- endHeader -->
       
       <div class="main">
       
       <div class="mainImage_con">
       <div class="box1"></div>
       </div>
       
       <div class="mainLine_con">
       <div class="box2"></div>
       </div>
       
       <div class="mainText_con">
       <div class="box3">U-pu-an</div>
       </div>
       
       </div><!-- endMain -->
       
       <div class="footer">
       <button class="footerBtn1"  id="backBtn">BUMALIK</button>
       <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
       <!-- <button class="footerBtn3"  id="sound">TUNOG</button> -->
       </div> <!-- endFooter -->
       
       </div><!-- endContainer -->
       </div><!-- endContentId -->
       `;
       // if (content) {
       //     // Modify CSS properties
       //     // content.style.width = "200px";
       //     // content.style.height = "200px";
       //     content.style.paddingLeft = "200px";
       //     content.style.backgroundColor = "lightgreen";
       // }
       // content.style.paddingRight = "900px";
       // content.style.backgroundColor = 'blue';
       
       document.getElementById('nextBtn').addEventListener('click', () => {
           changeContent('pageThree');
       });
       document.getElementById('backBtn').addEventListener('click', () => {
           changeContent('pageOne');
       });
       document.getElementById('exitBtn').addEventListener('click', () => {
           window.location.href = "flashcardChoices.html";
           // changeContent('cat');
       });
    } 
    else if (pageId === 'pageThree') { //COMPUTER
        content.innerHTML = `
        <style>
        .box3{
            
            width: 800px;
  
               }
    .box1{
        background-image: url("./pictures/Thing/COMPUTER.png");
    }

     </style>
        <div id="content">
        <div class="container">
        
        <div class="header">
        <div class="headerLogo"></div>
        <div class="headerMenu">
        <button class="exit" id="exitBtn">UMALIS</button>
        </div>
        </div> <!-- endHeader -->
        
        <div class="main">
        
        <div class="mainImage_con">
        <div class="box1"></div>
        </div>
        
        <div class="mainLine_con">
        <div class="box2"></div>
        </div>
        
        <div class="mainText_con">
        <div class="box3">Kom-pyu-ter</div>
        </div>
        
        </div><!-- endMain -->
        
        <div class="footer">
        <button class="footerBtn1"  id="backBtn">BUMALIK</button>
        <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
        <!-- <button class="footerBtn3"  id="sound">TUNOG</button> -->
        </div> <!-- endFooter -->
        
        </div><!-- endContainer -->
        </div><!-- endContentId -->
        `;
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
    else if (pageId === 'pageFour') { //HOUSE
        content.innerHTML = `
        <style>
        body{
    
       }
     .box1{
         background-image: url("./pictures/Thing/HOUSE.png");
     }
 
      </style>
        <div id="content">
        <div class="container">
        
        <div class="header">
        <div class="headerLogo"></div>
        <div class="headerMenu">
        <button class="exit" id="exitBtn">UMALIS</button>
        </div>
        </div> <!-- endHeader -->
        
        <div class="main">
        
        <div class="mainImage_con">
        <div class="box1"></div>
        </div>
        
        <div class="mainLine_con">
        <div class="box2"></div>
        </div>
        
        <div class="mainText_con">
        <div class="box3">Ba-hay</div>
        </div>
        
        </div><!-- endMain -->
        
        <div class="footer">
        <button class="footerBtn1"  id="backBtn">BUMALIK</button>
        <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
        <!-- <button class="footerBtn3"  id="sound">TUNOG</button> -->
        </div> <!-- endFooter -->
        
        </div><!-- endContainer -->
        </div><!-- endContentId -->
        `;
        document.getElementById('nextBtn').addEventListener('click', () => {
            changeContent('pageFive');
        });
        document.getElementById('backBtn').addEventListener('click', () => {
            changeContent('pageThree');
        });
        document.getElementById('exitBtn').addEventListener('click', () => {
            window.location.href = "flashcardChoices.html";
            // changeContent('cat');
        });
    }

    else if (pageId === 'pageFive') { //KNIFE
        content.innerHTML = `
        <style>
        body{
    
       }
     .box1{
         background-image: url("./pictures/Thing/KNIFE.png");
     }
 
      </style>
        <div id="content">
        <div class="container">
        
        <div class="header">
        <div class="headerLogo"></div>
        <div class="headerMenu">
        <button class="exit" id="exitBtn">UMALIS</button>
        </div>
        </div> <!-- endHeader -->
        
        <div class="main">
        
        <div class="mainImage_con">
        <div class="box1"></div>
        </div>
        
        <div class="mainLine_con">
        <div class="box2"></div>
        </div>
        
        <div class="mainText_con">
        <div class="box3">Kut-sil-yo</div>
        </div>
        
        </div><!-- endMain -->
        
        <div class="footer">
        <button class="footerBtn1"  id="backBtn">BUMALIK</button>
        <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
        <!-- <button class="footerBtn3"  id="sound">TUNOG</button> -->
        </div> <!-- endFooter -->
        
        </div><!-- endContainer -->
        </div><!-- endContentId -->
        `;
        document.getElementById('nextBtn').addEventListener('click', () => {
            changeContent('pageSix');
        });
        document.getElementById('backBtn').addEventListener('click', () => {
            changeContent('pageFour');
        });
        document.getElementById('exitBtn').addEventListener('click', () => {
            window.location.href = "flashcardChoices.html";
            // changeContent('cat');
        });
    }
    else if (pageId === 'pageSix') { //MOON
        content.innerHTML = `
        <style>
        body{
    
       }
     .box1{
         background-image: url("./pictures/Thing/MOON.png");
     }
 
      </style>
        <div id="content">
        <div class="container">
        
        <div class="header">
        <div class="headerLogo"></div>
        <div class="headerMenu">
        <button class="exit" id="exitBtn">UMALIS</button>
        </div>
        </div> <!-- endHeader -->
        
        <div class="main">
        
        <div class="mainImage_con">
        <div class="box1"></div>
        </div>
        
        <div class="mainLine_con">
        <div class="box2"></div>
        </div>
        
        <div class="mainText_con">
        <div class="box3">Bu-wan</div>
        </div>
        
        </div><!-- endMain -->
        
        <div class="footer">
        <button class="footerBtn1"  id="backBtn">BUMALIK</button>
        <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
        <!-- <button class="footerBtn3"  id="sound">TUNOG</button> -->
        </div> <!-- endFooter -->
        
        </div><!-- endContainer -->
        </div><!-- endContentId -->
        `;
        document.getElementById('nextBtn').addEventListener('click', () => {
            changeContent('pageSeven');
        });
        document.getElementById('backBtn').addEventListener('click', () => {
            changeContent('pageFive');
        });
        document.getElementById('exitBtn').addEventListener('click', () => {
            window.location.href = "flashcardChoices.html";
            // changeContent('cat');
        });  
    }
    else if (pageId === 'pageSeven') { //PENCIL
        content.innerHTML = `
        <style>
        body{
    
       }
     .box1{
         background-image: url("./pictures/Thing/PENCIL.png");
     }
 
      </style>
        <div id="content">
        <div class="container">
        
        <div class="header">
        <div class="headerLogo"></div>
        <div class="headerMenu">
        <button class="exit" id="exitBtn">UMALIS</button>
        </div>
        </div> <!-- endHeader -->
        
        <div class="main">
        
        <div class="mainImage_con">
        <div class="box1"></div>
        </div>
        
        <div class="mainLine_con">
        <div class="box2"></div>
        </div>
        
        <div class="mainText_con">
        <div class="box3">La-pis</div>
        </div>
        
        </div><!-- endMain -->
        
        <div class="footer">
        <button class="footerBtn1"  id="backBtn">BUMALIK</button>
        <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
        <!-- <button class="footerBtn3"  id="sound">TUNOG</button> -->
        </div> <!-- endFooter -->
        
        </div><!-- endContainer -->
        </div><!-- endContentId -->
        `;
        document.getElementById('nextBtn').addEventListener('click', () => {
            changeContent('pageEight');
        });
        document.getElementById('backBtn').addEventListener('click', () => {
            changeContent('pageSix');
        });
        document.getElementById('exitBtn').addEventListener('click', () => {
            window.location.href = "flashcardChoices.html";
            // changeContent('cat');
        });  
    }
    else if (pageId === 'pageEight') { //DOOR
        content.innerHTML = `
        <style>
        body{
    
       }
     .box1{
         background-image: url("./pictures/Thing/PINTO.png");
     }
 
      </style>
        <div id="content">
        <div class="container">
        
        <div class="header">
        <div class="headerLogo"></div>
        <div class="headerMenu">
        <button class="exit" id="exitBtn">UMALIS</button>
        </div>
        </div> <!-- endHeader -->
        
        <div class="main">
        
        <div class="mainImage_con">
        <div class="box1"></div>
        </div>
        
        <div class="mainLine_con">
        <div class="box2"></div>
        </div>
        
        <div class="mainText_con">
        <div class="box3">Pin-to</div>
        </div>
        
        </div><!-- endMain -->
        
        <div class="footer">
        <button class="footerBtn1"  id="backBtn">BUMALIK</button>
        <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
        <!-- <button class="footerBtn3"  id="sound">TUNOG</button> -->
        </div> <!-- endFooter -->
        
        </div><!-- endContainer -->
        </div><!-- endContentId -->
        `;
        document.getElementById('nextBtn').addEventListener('click', () => {
            changeContent('pageNine');
        });
        document.getElementById('backBtn').addEventListener('click', () => {
            changeContent('pageSeven');
        });
        document.getElementById('exitBtn').addEventListener('click', () => {
            window.location.href = "flashcardChoices.html";
            // changeContent('cat');
        });  
    }
    else if (pageId === 'pageNine') { //PLATE
        content.innerHTML = `
        <style>
        body{
    
       }
     .box1{
         background-image: url("./pictures/Thing/PLATE.png");
     }
 
      </style>
        <div id="content">
        <div class="container">
        
        <div class="header">
        <div class="headerLogo"></div>
        <div class="headerMenu">
        <button class="exit" id="exitBtn">UMALIS</button>
        </div>
        </div> <!-- endHeader -->
        
        <div class="main">
        
        <div class="mainImage_con">
        <div class="box1"></div>
        </div>
        
        <div class="mainLine_con">
        <div class="box2"></div>
        </div>
        
        <div class="mainText_con">
        <div class="box3">Pla-to</div>
        </div>
        
        </div><!-- endMain -->
        
        <div class="footer">
        <button class="footerBtn1"  id="backBtn">BUMALIK</button>
        <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
        <!-- <button class="footerBtn3"  id="sound">TUNOG</button> -->
        </div> <!-- endFooter -->
        
        </div><!-- endContainer -->
        </div><!-- endContentId -->
        `;
        document.getElementById('nextBtn').addEventListener('click', () => {
            changeContent('pageTen');
        });
        document.getElementById('backBtn').addEventListener('click', () => {
            changeContent('pageEight');
        });
        document.getElementById('exitBtn').addEventListener('click', () => {
            window.location.href = "flashcardChoices.html";
            // changeContent('cat');
        });  
    }
    else if (pageId === 'pageTen') { //SHOES
        content.innerHTML = `
        <style>
        body{
    
       }
     .box1{
         background-image: url("./pictures/Thing/SHOES.png");
     }
 
      </style>
        <div id="content">
        <div class="container">
        
        <div class="header">
        <div class="headerLogo"></div>
        <div class="headerMenu">
        <button class="exit" id="exitBtn">UMALIS</button>
        </div>
        </div> <!-- endHeader -->
        
        <div class="main">
        
        <div class="mainImage_con">
        <div class="box1"></div>
        </div>
        
        <div class="mainLine_con">
        <div class="box2"></div>
        </div>
        
        <div class="mainText_con">
        <div class="box3">Sa-pa-tos</div>
        </div>
        
        </div><!-- endMain -->
        
        <div class="footer">
        <button class="footerBtn1"  id="backBtn">BUMALIK</button>
        <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
        <!-- <button class="footerBtn3"  id="sound">TUNOG</button> -->
        </div> <!-- endFooter -->
        
        </div><!-- endContainer -->
        </div><!-- endContentId -->
        `;
        document.getElementById('nextBtn').addEventListener('click', () => {
            changeContent('pageEleven');
        });
        document.getElementById('backBtn').addEventListener('click', () => {
            changeContent('pageNine');
        });
        document.getElementById('exitBtn').addEventListener('click', () => {
            window.location.href = "flashcardChoices.html";
            // changeContent('cat');
        });  
    }
    else if (pageId === 'pageEleven') { //SPOON
        content.innerHTML = `
        <style>
        body{
    
       }
     .box1{
         background-image: url("./pictures/Thing/SPOON.png");
     }
 
      </style>
        <div id="content">
        <div class="container">
        
        <div class="header">
        <div class="headerLogo"></div>
        <div class="headerMenu">
        <button class="exit" id="exitBtn">UMALIS</button>
        </div>
        </div> <!-- endHeader -->
        
        <div class="main">
        
        <div class="mainImage_con">
        <div class="box1"></div>
        </div>
        
        <div class="mainLine_con">
        <div class="box2"></div>
        </div>
        
        <div class="mainText_con">
        <div class="box3">Kut-sa-ra</div>
        </div>
        
        </div><!-- endMain -->
        
        <div class="footer">
        <button class="footerBtn1"  id="backBtn">BUMALIK</button>
        <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
        <!-- <button class="footerBtn3"  id="sound">TUNOG</button> -->
        </div> <!-- endFooter -->
        
        </div><!-- endContainer -->
        </div><!-- endContentId -->
        `;
        document.getElementById('nextBtn').addEventListener('click', () => {
            changeContent('pageTwelve');
        });
        document.getElementById('backBtn').addEventListener('click', () => {
            changeContent('pageTen');
        });
        document.getElementById('exitBtn').addEventListener('click', () => {
            window.location.href = "flashcardChoices.html";
            // changeContent('cat');
        });  
    }
    else if (pageId === 'pageTwelve') { //STAR
        content.innerHTML = `
        <style>
        body{
    
       }
     .box1{
         background-image: url("./pictures/Thing/STAR.png");
     }
 
      </style>
        <div id="content">
        <div class="container">
        
        <div class="header">
        <div class="headerLogo"></div>
        <div class="headerMenu">
        <button class="exit" id="exitBtn">UMALIS</button>
        </div>
        </div> <!-- endHeader -->
        
        <div class="main">
        
        <div class="mainImage_con">
        <div class="box1"></div>
        </div>
        
        <div class="mainLine_con">
        <div class="box2"></div>
        </div>
        
        <div class="mainText_con">
        <div class="box3">Bit-uin</div>
        </div>
        
        </div><!-- endMain -->
        
        <div class="footer">
        <button class="footerBtn1"  id="backBtn">BUMALIK</button>
        <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
        <!-- <button class="footerBtn3"  id="sound">TUNOG</button> -->
        </div> <!-- endFooter -->
        
        </div><!-- endContainer -->
        </div><!-- endContentId -->
        `;
        document.getElementById('nextBtn').addEventListener('click', () => {
            changeContent('pageThirteen');
        });
        document.getElementById('backBtn').addEventListener('click', () => {
            changeContent('pageEleven');
        });
        document.getElementById('exitBtn').addEventListener('click', () => {
            window.location.href = "flashcardChoices.html";
            // changeContent('cat');
        });  
    }
    else if (pageId === 'pageThirteen') { //SUN
        content.innerHTML = `
        <style>
        body{
    
       }
     .box1{
         background-image: url("./pictures/Thing/SUN.png");
     }
 
      </style>
        <div id="content">
        <div class="container">
        
        <div class="header">
        <div class="headerLogo"></div>
        <div class="headerMenu">
        <button class="exit" id="exitBtn">UMALIS</button>
        </div>
        </div> <!-- endHeader -->
        
        <div class="main">
        
        <div class="mainImage_con">
        <div class="box1"></div>
        </div>
        
        <div class="mainLine_con">
        <div class="box2"></div>
        </div>
        
        <div class="mainText_con">
        <div class="box3">A-raw</div>
        </div>
        
        </div><!-- endMain -->
        
        <div class="footer">
        <button class="footerBtn1"  id="backBtn">BUMALIK</button>
        <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
        <!-- <button class="footerBtn3"  id="sound">TUNOG</button> -->
        </div> <!-- endFooter -->
        
        </div><!-- endContainer -->
        </div><!-- endContentId -->
        `;
        document.getElementById('nextBtn').addEventListener('click', () => {
            changeContent('pageFourteen');
        });
        document.getElementById('backBtn').addEventListener('click', () => {
            changeContent('pageTwelve');
        });
        document.getElementById('exitBtn').addEventListener('click', () => {
            window.location.href = "flashcardChoices.html";
            // changeContent('cat');
        });  
    }
    else if (pageId === 'pageFourteen') { //TABLE
        content.innerHTML = `
        <style>
        body{
    
       }
     .box1{
         background-image: url("./pictures/Thing/TABLE.png");
     }
 
      </style>
        <div id="content">
        <div class="container">
        
        <div class="header">
        <div class="headerLogo"></div>
        <div class="headerMenu">
        <button class="exit" id="exitBtn">UMALIS</button>
        </div>
        </div> <!-- endHeader -->
        
        <div class="main">
        
        <div class="mainImage_con">
        <div class="box1"></div>
        </div>
        
        <div class="mainLine_con">
        <div class="box2"></div>
        </div>
        
        <div class="mainText_con">
        <div class="box3">La-me-sa</div>
        </div>
        
        </div><!-- endMain -->
        
        <div class="footer">
        <button class="footerBtn1"  id="backBtn">BUMALIK</button>
        <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
        <!-- <button class="footerBtn3"  id="sound">TUNOG</button> -->
        </div> <!-- endFooter -->
        
        </div><!-- endContainer -->
        </div><!-- endContentId -->
        `;
        document.getElementById('nextBtn').addEventListener('click', () => {
            changeContent('pageFifteen');
        });
        document.getElementById('backBtn').addEventListener('click', () => {
            changeContent('pageThirteen');
        });
        document.getElementById('exitBtn').addEventListener('click', () => {
            window.location.href = "flashcardChoices.html";
            // changeContent('cat');
        });  
    }
    else if (pageId === 'pageFifteen') { //TREE
        content.innerHTML = `
        <style>
        body{
    
       }
     .box1{
         background-image: url("./pictures/Thing/TREE.png");
     }
 
      </style>
        <div id="content">
        <div class="container">
        
        <div class="header">
        <div class="headerLogo"></div>
        <div class="headerMenu">
        <button class="exit" id="exitBtn">UMALIS</button>
        </div>
        </div> <!-- endHeader -->
        
        <div class="main">
        
        <div class="mainImage_con">
        <div class="box1"></div>
        </div>
        
        <div class="mainLine_con">
        <div class="box2"></div>
        </div>
        
        <div class="mainText_con">
        <div class="box3">Pu-no</div>
        </div>
        
        </div><!-- endMain -->
        
        <div class="footer">
        <button class="footerBtn1"  id="backBtn">BUMALIK</button>
        <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
        <!-- <button class="footerBtn3"  id="sound">TUNOG</button> -->
        </div> <!-- endFooter -->
        
        </div><!-- endContainer -->
        </div><!-- endContentId -->
        `;
        document.getElementById('nextBtn').addEventListener('click', () => {
            changeContent('pageSixteen');
        });
        document.getElementById('backBtn').addEventListener('click', () => {
            changeContent('pageFourteen');
        });
        document.getElementById('exitBtn').addEventListener('click', () => {
            window.location.href = "flashcardChoices.html";
            // changeContent('cat');
        });  
    }
    else if (pageId === 'pageSixteen') { //WINDOW
        content.innerHTML = `
        <style>
        body{
    
       }
     .box1{
         background-image: url("./pictures/Thing/WINDOW.png");
     }
 
      </style>
        <div id="content">
        <div class="container">
        
        <div class="header">
        <div class="headerLogo"></div>
        <div class="headerMenu">
        <button class="exit" id="exitBtn">UMALIS</button>
        </div>
        </div> <!-- endHeader -->
        
        <div class="main">
        
        <div class="mainImage_con">
        <div class="box1"></div>
        </div>
        
        <div class="mainLine_con">
        <div class="box2"></div>
        </div>
        
        <div class="mainText_con">
        <div class="box3">Bin-ta-na</div>
        </div>
        
        </div><!-- endMain -->
        
        <div class="footer">
        <button class="footerBtn1"  id="backBtn">BUMALIK</button>
        <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
        <!-- <button class="footerBtn3"  id="sound">TUNOG</button> -->
        </div> <!-- endFooter -->
        
        </div><!-- endContainer -->
        </div><!-- endContentId -->
        `;
        document.getElementById('nextBtn').addEventListener('click', () => {
            changeContent('pageSeventeen');
        });
        document.getElementById('backBtn').addEventListener('click', () => {
            changeContent('pageFifteen');
        });
        document.getElementById('exitBtn').addEventListener('click', () => {
            window.location.href = "flashcardChoices.html";
            // changeContent('cat');
        });  
    }
    else if (pageId === 'pageSeventeen') { //BALL
        content.innerHTML = `
        <style>
        body{
    
       }
     .box1{
         background-image: url("./pictures/Thing/BALL.png");
     }
 
      </style>
        <div id="content">
        <div class="container">
        
        <div class="header">
        <div class="headerLogo"></div>
        <div class="headerMenu">
        <button class="exit" id="exitBtn">UMALIS</button>
        </div>
        </div> <!-- endHeader -->
        
        <div class="main">
        
        <div class="mainImage_con">
        <div class="box1"></div>
        </div>
        
        <div class="mainLine_con">
        <div class="box2"></div>
        </div>
        
        <div class="mainText_con">
        <div class="box3">Bo-la</div>
        </div>
        
        </div><!-- endMain -->
        
        <div class="footer">
        <button class="footerBtn1"  id="backBtn">BUMALIK</button>
        <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
        <!-- <button class="footerBtn3"  id="sound">TUNOG</button> -->
        </div> <!-- endFooter -->
        
        </div><!-- endContainer -->
        </div><!-- endContentId -->
        `;
        document.getElementById('nextBtn').addEventListener('click', () => {
            changeContent('pageEighteen');
        });
        document.getElementById('backBtn').addEventListener('click', () => {
            changeContent('pageSixteen');
        });
        document.getElementById('exitBtn').addEventListener('click', () => {
            window.location.href = "flashcardChoices.html";
            // changeContent('cat');
        });  
    }
    else if (pageId === 'pageEighteen') { //BED
        content.innerHTML = `
        <style>
        body{
    
       }
     .box1{
         background-image: url("./pictures/Thing/BED.png");
     }
 
      </style>
        <div id="content">
        <div class="container">
        
        <div class="header">
        <div class="headerLogo"></div>
        <div class="headerMenu">
        <button class="exit" id="exitBtn">UMALIS</button>
        </div>
        </div> <!-- endHeader -->
        
        <div class="main">
        
        <div class="mainImage_con">
        <div class="box1"></div>
        </div>
        
        <div class="mainLine_con">
        <div class="box2"></div>
        </div>
        
        <div class="mainText_con">
        <div class="box3">Ka-ma</div>
        </div>
        
        </div><!-- endMain -->
        
        <div class="footer">
        <button class="footerBtn1"  id="backBtn">BUMALIK</button>
        <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
        <!-- <button class="footerBtn3"  id="sound">TUNOG</button> -->
        </div> <!-- endFooter -->
        
        </div><!-- endContainer -->
        </div><!-- endContentId -->
        `;
        document.getElementById('nextBtn').addEventListener('click', () => {
            changeContent('pageNineteen');
        });
        document.getElementById('backBtn').addEventListener('click', () => {
            changeContent('pageSeventeen');
        });
        document.getElementById('exitBtn').addEventListener('click', () => {
            window.location.href = "flashcardChoices.html";
            // changeContent('cat');
        });  
    }
    else if (pageId === 'pageNineteen') { //BOOK
        content.innerHTML = `
        <style>
        body{
    
       }
     .box1{
         background-image: url("./pictures/Thing/BOOK.png");
     }
 
      </style>
        <div id="content">
        <div class="container">
        
        <div class="header">
        <div class="headerLogo"></div>
        <div class="headerMenu">
        <button class="exit" id="exitBtn">UMALIS</button>
        </div>
        </div> <!-- endHeader -->
        
        <div class="main">
        
        <div class="mainImage_con">
        <div class="box1"></div>
        </div>
        
        <div class="mainLine_con">
        <div class="box2"></div>
        </div>
        
        <div class="mainText_con">
        <div class="box3">Ak-lat</div>
        </div>
        
        </div><!-- endMain -->
        
        <div class="footer">
        <button class="footerBtn1"  id="backBtn">BUMALIK</button>
        <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
        <!-- <button class="footerBtn3"  id="sound">TUNOG</button> -->
        </div> <!-- endFooter -->
        
        </div><!-- endContainer -->
        </div><!-- endContentId -->
        `;
        document.getElementById('nextBtn').addEventListener('click', () => {
            changeContent('pageTwenty');
        });
        document.getElementById('backBtn').addEventListener('click', () => {
            changeContent('pageEighteen');
        });
        document.getElementById('exitBtn').addEventListener('click', () => {
            window.location.href = "flashcardChoices.html";
            // changeContent('cat');
        });  
    }
    else if (pageId === 'pageTwenty') { //CAR
        content.innerHTML = `
        <style>
        body{
       }
     .box1{
         background-image: url("./pictures/Thing/CAR.png");
     }
 
      </style>
        <div id="content">
        <div class="container">
        
        <div class="header">
        <div class="headerLogo"></div>
        <div class="headerMenu">
        <button class="exit" id="exitBtn">UMALIS</button>
        </div>
        </div> <!-- endHeader -->
        
        <div class="main">
        
        <div class="mainImage_con">
        <div class="box1"></div>
        </div>
        
        <div class="mainLine_con">
        <div class="box2"></div>
        </div>
        
        <div class="mainText_con">
        <div class="box3">Kot-se</div>
        </div>
        
        </div><!-- endMain -->
        
        <div class="footer">
        <button class="footerBtn1"  id="backBtn">BUMALIK</button>
        <!-- <button class="footerBtn3"  id="sound">TUNOG</button> -->
        </div> <!-- endFooter -->
        
        </div><!-- endContainer -->
        </div><!-- endContentId -->
        `;
        // document.getElementById('nextBtn').addEventListener('click', () => {
        //     changeContent('pageTwentyone');
        // });
        document.getElementById('backBtn').addEventListener('click', () => {
            changeContent('pageNineteen');
        });
        document.getElementById('exitBtn').addEventListener('click', () => {
            window.location.href = "flashcardChoices.html";
            // changeContent('cat');
        });  
    }
    else if (pageId === 'pageTwentyone') { //eyes
        content.innerHTML = `
        <div id="content">
        <div class="container">
        
        <div class="header">
        <div class="headerLogo"></div>
        <div class="headerMenu">
        <button class="exit" id="exitBtn">UMALIS</button>
        </div>
        </div> <!-- endHeader -->
        
        <div class="main">
        
        <div class="mainImage_con">
        <div class="box1"></div>
        </div>
        
        <div class="mainLine_con">
        <div class="box2"></div>
        </div>
        
        <div class="mainText_con">
        <div class="box3">I-BON</div>
        </div>
        
        </div><!-- endMain -->
        
        <div class="footer">
        <button class="footerBtn1"  id="backBtn">BUMALIK</button>
        <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
        <!-- <button class="footerBtn3"  id="sound">TUNOG</button> -->
        </div> <!-- endFooter -->
        
        </div><!-- endContainer -->
        </div><!-- endContentId -->
        `;
        document.getElementById('nextBtn').addEventListener('click', () => {
            changeContent('pageTwentytwo');
        });
        document.getElementById('backBtn').addEventListener('click', () => {
            changeContent('pageTwenty');
        });
        document.getElementById('exitBtn').addEventListener('click', () => {
            window.location.href = "flashcardChoices.html";
            // changeContent('cat');
        });  
    }
    else if (pageId === 'pageTwentytwo') { //eyes
        content.innerHTML = `
        <div id="content">
        <div class="container">
        
        <div class="header">
        <div class="headerLogo"></div>
        <div class="headerMenu">
        <button class="exit" id="exitBtn">UMALIS</button>
        </div>
        </div> <!-- endHeader -->
        
        <div class="main">
        
        <div class="mainImage_con">
        <div class="box1"></div>
        </div>
        
        <div class="mainLine_con">
        <div class="box2"></div>
        </div>
        
        <div class="mainText_con">
        <div class="box3">I-BON</div>
        </div>
        
        </div><!-- endMain -->
        
        <div class="footer">
        <button class="footerBtn1"  id="backBtn">BUMALIK</button>
        <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
        <!-- <button class="footerBtn3"  id="sound">TUNOG</button> -->
        </div> <!-- endFooter -->
        
        </div><!-- endContainer -->
        </div><!-- endContentId -->
        `;
        document.getElementById('nextBtn').addEventListener('click', () => {
            changeContent('pageTwentythree');
        });
        document.getElementById('backBtn').addEventListener('click', () => {
            changeContent('pageTwentyOne');
        });
        document.getElementById('exitBtn').addEventListener('click', () => {
            window.location.href = "flashcardChoices.html";
            // changeContent('cat');
        });  
    }
    else if (pageId === 'pageTwentythree') { //eyes
        content.innerHTML = `
        <div id="content">
        <div class="container">
        
        <div class="header">
        <div class="headerLogo"></div>
        <div class="headerMenu">
        <button class="exit" id="exitBtn">UMALIS</button>
        </div>
        </div> <!-- endHeader -->
        
        <div class="main">
        
        <div class="mainImage_con">
        <div class="box1"></div>
        </div>
        
        <div class="mainLine_con">
        <div class="box2"></div>
        </div>
        
        <div class="mainText_con">
        <div class="box3">I-BON</div>
        </div>
        
        </div><!-- endMain -->
        
        <div class="footer">
        <button class="footerBtn1"  id="backBtn">BUMALIK</button>
        <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
        <!-- <button class="footerBtn3"  id="sound">TUNOG</button> -->
        </div> <!-- endFooter -->
        
        </div><!-- endContainer -->
        </div><!-- endContentId -->
        `;
        document.getElementById('nextBtn').addEventListener('click', () => {
            changeContent('pageTwentyfour');
        });
        document.getElementById('backBtn').addEventListener('click', () => {
            changeContent('pageTwentytwo');
        });
        document.getElementById('exitBtn').addEventListener('click', () => {
            window.location.href = "flashcardChoices.html";
            // changeContent('cat');
        });  
    }
    else if (pageId === 'pageTwentyfour') { //eyes
        content.innerHTML = `
        <div id="content">
        <div class="container">
        
        <div class="header">
        <div class="headerLogo"></div>
        <div class="headerMenu">
        <button class="exit" id="exitBtn">UMALIS</button>
        </div>
        </div> <!-- endHeader -->
        
        <div class="main">
        
        <div class="mainImage_con">
        <div class="box1"></div>
        </div>
        
        <div class="mainLine_con">
        <div class="box2"></div>
        </div>
        
        <div class="mainText_con">
        <div class="box3">I-BON</div>
        </div>
        
        </div><!-- endMain -->
        
        <div class="footer">
        <button class="footerBtn1"  id="backBtn">BUMALIK</button>
        <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
        <button class="footerBtn3"  id="sound">TUNOG</button>
        </div> <!-- endFooter -->
        
        </div><!-- endContainer -->
        </div><!-- endContentId -->
        `;
        document.getElementById('nextBtn').addEventListener('click', () => {
            changeContent('pageTwentyfive');
        });
        document.getElementById('backBtn').addEventListener('click', () => {
            changeContent('pageTwentythree');
        });
        document.getElementById('exitBtn').addEventListener('click', () => {
            window.location.href = "flashcardChoices.html";
            // changeContent('cat');
        });  
    }
    else if (pageId === 'pageTwentyfive') { //eyes
        content.innerHTML = `
        <div id="content">
        <div class="container">
        
        <div class="header">
        <div class="headerLogo"></div>
        <div class="headerMenu">
        <button class="exit" id="exitBtn">UMALIS</button>
        </div>
        </div> <!-- endHeader -->
        
        <div class="main">
        
        <div class="mainImage_con">
        <div class="box1"></div>
        </div>
        
        <div class="mainLine_con">
        <div class="box2"></div>
        </div>
        
        <div class="mainText_con">
        <div class="box3">I-BON</div>
        </div>
        
        </div><!-- endMain -->
        
        <div class="footer">
        <button class="footerBtn1"  id="backBtn">BUMALIK</button>
        <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
        <button class="footerBtn3"  id="sound">TUNOG</button>
        </div> <!-- endFooter -->
        
        </div><!-- endContainer -->
        </div><!-- endContentId -->
        `;
        document.getElementById('nextBtn').addEventListener('click', () => {
            changeContent('pageTwentysix');
        });
        document.getElementById('backBtn').addEventListener('click', () => {
            changeContent('pageTwentyfour');
        });
        document.getElementById('exitBtn').addEventListener('click', () => {
            window.location.href = "flashcardChoices.html";
            // changeContent('cat');
        });  
    }
    else if (pageId === 'pageTwentysix') { //eyes
        content.innerHTML = `
        <div id="content">
        <div class="container">
        
        <div class="header">
        <div class="headerLogo"></div>
        <div class="headerMenu">
        <button class="exit" id="exitBtn">UMALIS</button>
        </div>
        </div> <!-- endHeader -->
        
        <div class="main">
        
        <div class="mainImage_con">
        <div class="box1"></div>
        </div>
        
        <div class="mainLine_con">
        <div class="box2"></div>
        </div>
        
        <div class="mainText_con">
        <div class="box3">I-BON</div>
        </div>
        
        </div><!-- endMain -->
        
        <div class="footer">
        <button class="footerBtn1"  id="backBtn">BUMALIK</button>
        <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
        <button class="footerBtn3"  id="sound">TUNOG</button>
        </div> <!-- endFooter -->
        
        </div><!-- endContainer -->
        </div><!-- endContentId -->
        `;
        document.getElementById('nextBtn').addEventListener('click', () => {
            changeContent('pageTwentyseven');
        });
        document.getElementById('backBtn').addEventListener('click', () => {
            changeContent('pageTwentyfive');
        });
        document.getElementById('exitBtn').addEventListener('click', () => {
            window.location.href = "flashcardChoices.html";
            // changeContent('cat');
        });  
    }


   }

changeContent('pageOne');