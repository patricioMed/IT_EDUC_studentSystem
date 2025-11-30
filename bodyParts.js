function changeContent(pageId) {
    const content = document.getElementById('content');
   content.innerHTML = '';
   // Define the content for different "pages" within the container
   if (pageId === 'pageOne') {//MATA
       content.innerHTML = `
       <style>
       body{
   
      }
    .box1{
        background-image: url("./pictures/bodyParts/MA-TA.png");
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
<div class="box3">Ma-ta</div>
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
    else if (pageId === 'pageTwo') { //KAMAY
       content.innerHTML = `
       <style>
       body{
   
      }
    .box1{
        background-image: url("./pictures/bodyParts/KA-MAY.png");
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
       <div class="box3">Ka-may</div>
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
    else if (pageId === 'pageThree') { //U-LO
        content.innerHTML = `
        <style>
       body{
   
      }
    .box1{
        background-image: url("./pictures/bodyParts/U-LO.png");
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
        <div class="box3">U-lo</div>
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
    else if (pageId === 'pageFour') { //ILONG
        content.innerHTML = `
        <style>
        body{
    
       }
     .box1{
         background-image: url("./pictures/bodyParts/I-LONG.png");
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
        <div class="box3">Ɪ-long</div>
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

    else if (pageId === 'pageFive') { //DILA
        content.innerHTML = `
        <style>
        body{
    
       }
     .box1{
         background-image: url("./pictures/bodyParts/DI-LA.png");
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
        <div class="box3">Di-la</div>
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
    else if (pageId === 'pageSix') { //BRASO
        content.innerHTML = `
        <style>
        body{
    
       }
     .box1{
         background-image: url("./pictures/bodyParts/BRA-SO.png");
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
        <div class="box3">Bra-so</div>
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
    else if (pageId === 'pageSeven') { //BALIKAT
        content.innerHTML = `
        <style>
        body{
    
       }
     .box1{
         background-image: url("./pictures/bodyParts/BALI-KAT.png");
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
        <div class="box3">Bali-kat</div>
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
    else if (pageId === 'pageEight') { //PANGA
        content.innerHTML = `
        <style>
        body{
    
       }
     .box1{
         background-image: url("./pictures/bodyParts/PA-NGA.png");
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
        <div class="box3">Pa-nga</div>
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
    else if (pageId === 'pageNine') { //LEEG
        content.innerHTML = `
        <style>
        body{
    
       }
     .box1{
         background-image: url("./pictures/bodyParts/LE-EG.png");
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
        <div class="box3">Le-eg</div>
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
    else if (pageId === 'pageTen') { //LABI
        content.innerHTML = `
        <style>
        body{
    
       }
     .box1{
         background-image: url("./pictures/bodyParts/LA-BI.png");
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
        <div class="box3">La-bi</div>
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
    else if (pageId === 'pageEleven') { //PAA
        content.innerHTML = `
        <style>
        body{
    
       }
     .box1{
         background-image: url("./pictures/bodyParts/PA-A.png");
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
        <div class="box3">Pa-a</div>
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
    else if (pageId === 'pageTwelve') { //TENGA
        content.innerHTML = `
        <style>
        body{
    
       }
     .box1{
         background-image: url("./pictures/bodyParts/TE-NGA.png");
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
        <div class="box3">Te-nga</div>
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
    else if (pageId === 'pageThirteen') { //SIKO
        content.innerHTML = `
        <style>
        body{
    
       }
     .box1{
         background-image: url("./pictures/bodyParts/SI-KO.png");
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
        <div class="box3">Si-ko</div>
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
    else if (pageId === 'pageFourteen') { //NGIPIN
        content.innerHTML = `
        <style>
        body{
    
       }
     .box1{
         background-image: url("./pictures/bodyParts/NGI-PIN.png");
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
        <div class="box3">Ngi-pin</div>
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
    else if (pageId === 'pageFifteen') { //DIBDIB
        content.innerHTML = `
        <style>
        body{
    
       }
     .box1{
         background-image: url("./pictures/bodyParts/DIB-DIB.png");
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
        <div class="box3">Dib-dib</div>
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
    else if (pageId === 'pageSixteen') { //TIYAN
        content.innerHTML = `
        <style>
        body{
    
       }
     .box1{
         background-image: url("./pictures/bodyParts/TI-YAN.png");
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
        <div class="box3">Ti-yan</div>
        </div>
        
        </div><!-- endMain -->
        
        <div class="footer">
        <button class="footerBtn1"  id="backBtn">BUMALIK</button>
        <!--  <button class="footerBtn3"  id="sound">TUNOG</button> -->
        </div> <!-- endFooter -->
        
        </div><!-- endContainer -->
        </div><!-- endContentId -->
        `;
        // document.getElementById('nextBtn').addEventListener('click', () => {
        //     // changeContent('pageSeventeen');
        // });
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
            window.location.href = "flashcar dChoices.html";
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