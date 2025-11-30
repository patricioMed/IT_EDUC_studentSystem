function changeContent(pageId) {
    const content = document.getElementById('content');
   content.innerHTML = '';
   // Define the content for different "pages" within the container
   if (pageId === 'pageOne') {//MANSANAS
       content.innerHTML = `
       <style>
       body{
   
      }
    .box3{
        font-size: 95px;
    }
    .box1{
        background-image: url("./pictures/foods/apple.png"); 
        background-size: contain;
        background-repeat: no-repeat;
        background-size: cover;
        background-position: center;
        object-fit: cover;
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
<div class="box3">Man-sa-nas</div>
</div>

</div><!-- endMain -->

<div class="footer">
<button class="footerBtn1"  id="backBtn">BUMALIK</button>
<button class="footerBtn2"  id="nextBtn">TUMULOY</button>
 <!-- <button class="footerBtn3"  id="sound">TUNOG</button>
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
    else if (pageId === 'pageTwo') { //SAGING
       content.innerHTML = `
       <style>
       body{
   
      }
    .box3{
        padding-left: 25px;
    }
    .box1{
        background-image: url("./pictures/foods/banana.png"); 
        background-size: contain;
        background-repeat: no-repeat;
        background-size: cover;
        background-position: center;
        object-fit: cover;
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
       <div class="box3">Sa-ging</div>
       </div>
       
       </div><!-- endMain -->
       
       <div class="footer">
       <button class="footerBtn1"  id="backBtn">BUMALIK</button>
       <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
        <!-- <button class="footerBtn3"  id="sound">TUNOG</button>
       </div> <!-- endFooter -->
       
       </div><!-- endContainer -->
       </div><!-- endContentId -->
       `;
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
    else if (pageId === 'pageThree') { //DAGA
        content.innerHTML = `
        <style>
       body{
   
      }
    .box3{
        font-size: 90px;
    }
    .box1{
        background-image: url("./pictures/foods/watermelon.png"); 
        background-size: contain;
        background-repeat: no-repeat;
        background-size: cover;
        background-position: center;
        object-fit: cover;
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
        <div class="box3">Pak-wan</div>
        </div>
        
        </div><!-- endMain -->
        
        <div class="footer">
        <button class="footerBtn1"  id="backBtn">BUMALIK</button>
        <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
         <!-- <button class="footerBtn3"  id="sound">TUNOG</button>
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
    else if (pageId === 'pageFour') { //KUNEHO
        content.innerHTML = `
        <style>
        body{
    
       }
     .box3{
         font-size: 90px;
     }
     .box1{
         background-image: url("./pictures/foods/pineapple.png"); 
         background-size: contain;
         background-repeat: no-repeat;
         background-size: cover;
         background-position: center;
         object-fit: cover;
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
        <div class="box3">Pin-ya</div>
        </div>
        
        </div><!-- endMain -->
        
        <div class="footer">
        <button class="footerBtn1"  id="backBtn">BUMALIK</button>
        <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
         <!-- <button class="footerBtn3"  id="sound">TUNOG</button>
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

    else if (pageId === 'pageFive') { //CHICKEN
        content.innerHTML = `
        <style>
        body{
    
       }
     .box3{
         font-size: 90px;
     }
     .box1{
         background-image: url("./pictures/foods/mango.png"); 
         background-size: contain;
         background-repeat: no-repeat;
         background-size: cover;
         background-position: center;
         object-fit: cover;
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
        <div class="box3">Mang-ga</div>
        </div>
        
        </div><!-- endMain -->
        
        <div class="footer">
        <button class="footerBtn1"  id="backBtn">BUMALIK</button>
        <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
         <!-- <button class="footerBtn3"  id="sound">TUNOG</button>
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
    else if (pageId === 'pageSix') { //KABAYO
        content.innerHTML = `
        <style>
        body{
    
       }
     .box3{
         font-size: 90px;
     }
     .box1{
         background-image: url("./pictures/foods/papaya.png"); 
         background-size: contain;
         background-repeat: no-repeat;
         background-size: cover;
         background-position: center;
         object-fit: cover;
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
        <div class="box3">Pa-pa-ya</div>
        </div>
        
        </div><!-- endMain -->
        
        <div class="footer">
        <button class="footerBtn1"  id="backBtn">BUMALIK</button>
        <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
         <!-- <button class="footerBtn3"  id="sound">TUNOG</button>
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
    else if (pageId === 'pageSeven') { //PAGONG
        content.innerHTML = `
        <style>
        body{
    
       }
     .box3{
         font-size: 90px;
     }
     .box1{
         background-image: url("./pictures/foods/ponkan.png"); 
         background-size: contain;
         background-repeat: no-repeat;
         background-size: cover;
         background-position: center;
         object-fit: cover;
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
        <div class="box3">Pon-kan</div>
        </div>
        
        </div><!-- endMain -->
        
        <div class="footer">
        <button class="footerBtn1"  id="backBtn">BUMALIK</button>
        <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
         <!-- <button class="footerBtn3"  id="sound">TUNOG</button>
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
    else if (pageId === 'pageEight') { 
        content.innerHTML = `
        <style>
        body{
    
       }
     .box3{
         font-size: 90px;
     }
     .box1{
         background-image: url("./pictures/foods/rambutan.png"); 
         background-size: contain;
         background-repeat: no-repeat;
         background-size: cover;
         background-position: center;
         object-fit: cover;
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
        <div class="box3">Ram-bu-tan</div>
        </div>
        
        </div><!-- endMain -->
        
        <div class="footer">
        <button class="footerBtn1"  id="backBtn">BUMALIK</button>
        <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
         <!-- <button class="footerBtn3"  id="sound">TUNOG</button>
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
    else if (pageId === 'pageNine') { //eyes
        content.innerHTML = `
        <style>
        body{
    
       }
     .box3{
         font-size: 90px;
     }
     .box1{
         background-image: url("./pictures/foods/bayabas.png"); 
         background-size: contain;
         background-repeat: no-repeat;
         background-size: cover;
         background-position: center;
         object-fit: cover;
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
        <div class="box3">Ba-ya-bas</div>
        </div>
        
        </div><!-- endMain -->
        
        <div class="footer">
        <button class="footerBtn1"  id="backBtn">BUMALIK</button>
        <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
        <!-- <button class="footerBtn3"  id="sound">TUNOG</button>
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
    
    else if (pageId === 'pageTen') { //eyes
        content.innerHTML = `
        <style>
        body{
    
       }
     .box3{
         font-size: 90px;
     }
     .box1{
         background-image: url("./pictures/foods/atis.png"); 
         background-size: contain;
         background-repeat: no-repeat;
         background-size: cover;
         background-position: center;
         object-fit: cover;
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
        <div class="box3">A-tis</div>
        </div>
        
        </div><!-- endMain -->
        
        <div class="footer">
        <button class="footerBtn1"  id="backBtn">BUMALIK</button>
        <!-- <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
        </div> <!-- endFooter -->
        
        </div><!-- endContainer -->
        </div><!-- endContentId -->
        `;
        // document.getElementById('nextBtn').addEventListener('click', () => {
        //     changeContent('pageEleven');
        // });
        document.getElementById('backBtn').addEventListener('click', () => {
            changeContent('pageNine');
        });
        document.getElementById('exitBtn').addEventListener('click', () => {
            window.location.href = "flashcardChoices.html";
            // changeContent('cat');
        });  
    }
    else if (pageId === 'pageEleven') { //eyes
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
    else if (pageId === 'pageTweleve') { //eyes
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
    else if (pageId === 'pageThirteen') { //eyes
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
            changeContent('pageFourteen');
        });
        document.getElementById('backBtn').addEventListener('click', () => {
            changeContent('pageTweleve');
        });
        document.getElementById('exitBtn').addEventListener('click', () => {
            window.location.href = "flashcardChoices.html";
            // changeContent('cat');
        });  
    }
    else if (pageId === 'pageFourteen') { //eyes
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
    else if (pageId === 'pageFifteen') { //eyes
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
    else if (pageId === 'pageSixteen') { //eyes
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
    else if (pageId === 'pageSeventeen') { //eyes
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
    else if (pageId === 'pageEighteen') { //eyes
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
    else if (pageId === 'pageNineteen') { //eyes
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
    else if (pageId === 'pageTwenty') { //eyes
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
            changeContent('pageTwentyone');
        });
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
        <button class="footerBtn3"  id="sound">TUNOG</button>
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
        <button class="footerBtn3"  id="sound">TUNOG</button>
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
        <button class="footerBtn3"  id="sound">TUNOG</button>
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