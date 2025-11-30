function changeContent(pageId) {
    const content = document.getElementById('content');
   content.innerHTML = '';
   // Define the content for different "pages" within the container
   if (pageId === 'pageOne') {//SQUARE
       content.innerHTML = `
    
       <style>
       body{
      }
    .box1{
        background-image: url("./pictures/Shapes/SQUARE.png");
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
<div class="box3">Pa-ri-su-kat</div>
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
    else if (pageId === 'pageTwo') { //CIRCLE
       content.innerHTML = `
       <style>
       body{
      }
    .box1{
        background-image: url("./pictures/Shapes/CIRCLE.png");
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
       <div class="box3">Bi-log</div>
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
           changeContent('pageFour');
       });
       document.getElementById('backBtn').addEventListener('click', () => {
           changeContent('pageOne');
       });
       document.getElementById('exitBtn').addEventListener('click', () => {
           window.location.href = "flashcardChoices.html";
           // changeContent('cat');
       });
    } 
    else if (pageId === 'pageThree') { //ARROW
        content.innerHTML = `
        <style>
        body{
       }
     .box1{
         background-image: url("./pictures/Shapes/ARROW.png");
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
        <div class="box3">ARROW</div>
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
    else if (pageId === 'pageFour') { //HEART
        content.innerHTML = `
        <style>
        body{
       }
     .box1{
         background-image: url("./pictures/Shapes/HEART.png");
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
        <div class="box3">Pu-so</div>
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
            changeContent('pageTwo');
        });
        document.getElementById('exitBtn').addEventListener('click', () => {
            window.location.href = "flashcardChoices.html";
            // changeContent('cat');
        });
    }

    else if (pageId === 'pageFive') { //CRESCENT
        content.innerHTML = `
        <style>
        body{
       }
     .box1{
         background-image: url("./pictures/Shapes/CRESCENT.png");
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
        <div class="box3">CRESCENT</div>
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
    else if (pageId === 'pageSix') { //STAR
        content.innerHTML = `
        <style>
        body{
       }
     .box1{
         background-image: url("./pictures/Shapes/STAR.png");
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
            changeContent('pageNine');
        });
        document.getElementById('backBtn').addEventListener('click', () => {
            changeContent('pageFour');
        });
        document.getElementById('exitBtn').addEventListener('click', () => {
            window.location.href = "flashcardChoices.html";
            // changeContent('cat');
        });  
    }
    else if (pageId === 'pageSeven') { //TRAPEZOID
        content.innerHTML = `
        <style>
        body{
       }
     .box1{
         background-image: url("./pictures/Shapes/TRAPEZOID.png");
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
        <div class="box3">TRAPEZOID</div>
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
    else if (pageId === 'pageEight') { //HEXAGON
        content.innerHTML = `
        <style>
        body{
       }
     .box1{
         background-image: url("./pictures/Shapes/HEXAGON.png");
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
        <div class="box3">HEXAGON</div>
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
    else if (pageId === 'pageNine') { //TRIANGLE
        content.innerHTML = `
        <style>
        body{
       }
     .box1{
         background-image: url("./pictures/Shapes/TRIANGLE.png");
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
        <div class="box3">Tat-su-lok</div>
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
            changeContent('pageSix');
        });
        document.getElementById('exitBtn').addEventListener('click', () => {
            window.location.href = "flashcardChoices.html";
            // changeContent('cat');
        });  
    }
    else if (pageId === 'pageTen') { //RHOMBUS
        content.innerHTML = `
        <style>
        body{
       }
     .box1{
         background-image: url("./pictures/Shapes/RHOMBUS.png");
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
        <div class="box3">RHOMBUS</div>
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
    else if (pageId === 'pageEleven') { //OVAL
        content.innerHTML = `
        <style>
        body{
       }
     .box1{
         background-image: url("./pictures/Shapes/OVAL.png");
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
        <div class="box3">OVAL</div>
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
    else if (pageId === 'pageTwelve') { //RECTANGLE
        content.innerHTML = `
        <style>
        body{
       }
     .box1{
         background-image: url("./pictures/Shapes/RECTANGLE.png");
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
        <div class="box3">Pa-ri-ha-ba</div>
        </div>
        
        </div><!-- endMain -->
        
        <div class="footer">
        <button class="footerBtn1"  id="backBtn">BUMALIK</button>
        <!--   <button class="footerBtn2"  id="nextBtn">TUMULOY</button> -->
        <!-- <button class="footerBtn3"  id="sound">TUNOG</button> -->
        </div> <!-- endFooter -->
        
        </div><!-- endContainer -->
        </div><!-- endContentId -->
        `;
        // document.getElementById('nextBtn').addEventListener('click', () => {
        //     changeContent('pageThirteen');
        // });
        document.getElementById('backBtn').addEventListener('click', () => {
            changeContent('pageNine');
        });
        document.getElementById('exitBtn').addEventListener('click', () => {
            window.location.href = "flashcardChoices.html";
            // changeContent('cat');
        });  
    }
    else if (pageId === 'pageThirteen') { //PENTAGON
        content.innerHTML = `
        <style>
        body{
       }
     .box1{
         background-image: url("./pictures/Shapes/PENTAGON.png");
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
        <div class="box3">PENTAGON</div>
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
    else if (pageId === 'pageFourteen') { //PARALLELOGRAM
        content.innerHTML = `
        <style>
        .box3{
            font-size: 90px;
            padding-right:780px;
          }
        body{
       }
     .box1{
         background-image: url("./pictures/Shapes/PARALLELOGRAM.png");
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
        <div class="box3">PARALLELOGRAM</div>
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
        //     changeContent('pageFifteen');
        // });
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
        <!--  <button class="footerBtn2"  id="nextBtn">TUMULOY</button> -->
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