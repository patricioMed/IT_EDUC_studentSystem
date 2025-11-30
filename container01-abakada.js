window.onresize = screen;
window.onload = screen;

function screen(){
    myWidth = window.innerWidth;
    
    document.getElementById('size').innerHTML
    = "Width : " + myWidth + "px";

    myHeight = window.innerHeight;
    document.getElementById('sizee').innerHTML
    = "Height : " + myHeight + "px";
}

function changeContent(pageId) {
    const content = document.getElementById('content');
   content.innerHTML = '';
   // Define the content for different "pages" within the container
   if (pageId === 'pageOne') { //pageOne,con1B1
       content.innerHTML = ` 
       <style>
       #h_Con01a{
        background-color: black;
        height: 300px;
        width: 1000px;
        margin-top: 10px;
        margin-left:25px;
        border-radius: 20px;
        position: relative;
        right: 120px;
       }
  
       #hcon1B1{
        
        display: inline-block;
        height: 80px;
        width: 400px;
        padding-top:10px;
        margin-top: 15px;
       }
              
       #hcon1B2{
        
        display: inline-block;
        height: 80px;
        width: 120px;
        padding-top:10px;
        margin-left:10px;
       }
       
       #hcon1B3{
        
        display: inline-block;
        height: 80px;
        width: 400px;
        padding-top:10px;
        margin-left:10px;
       }

     </style>
    <div id="content">

    <div class="container">
    
    <div class="header">
    <div class="headerLogo"></div>
    <div class="headerMenu">
    <button class="exit" id="exitBtn">UMALIS</button>
        <!-- <div class="headerMenu-1">Home</div>
        <div class="headerMenu-2">Portfolio</div>
        <div class="headerMenu-3">Contacts</div> -->
    </div>
    </div> <!-- endHeader -->
    <!-- con1 -->
    <div class="main">
    <div class="mainImage_con">
    <div class="box1">
        <div id="btn_Con01">
        <button  id="con1B1">a</button>
        <button  id="con1B2">e</button>
        <button  id="con1B3">i</button>
        <button  id="con1B4">o</button>
        <button  id="con1B5">u</button>
    </div><!-- endbtn_Con05 -->

    <div id="h_Con01a">
        <h1  id="hcon1B1">a + ko</h1>
        <h1  id="hcon1B2">=</h1>
        <h1  id="hcon1B3">ako</h1>

        <h1  id="hcon1B1">a + te</h1>
        <h1  id="hcon1B2">=</h1>
        <h1  id="hcon1B3">ate</h1>

        <h1  id="hcon1B1">a + so</h1>
        <h1  id="hcon1B2">=</h1>
        <h1  id="hcon1B3">aso</h1>
    </div><!-- endbtn_Con05 -->
    </div><!-- endbox1 -->
    </div><!-- endmainImage_con -->
    </div><!-- endMain -->
    <div class="footer">
    
    <button id="backBtn" >BUMALIK</button>
    <button id="nextBtn" >TUMULOY</button>
    </div> <!-- endFooter -->
    
    </div>
    <!--     
    <div class="container">
        <div class="text">Hello Screen!</div>
    </div> -->
    <!-- 
    <div id="size"></div>
    <div id="sizee"></div> -->
    </div><!-- endContent -->
       `;
       document.getElementById('nextBtn').addEventListener('click', () => {
           changeContent('nextBtnpage_A2');
       });
       document.getElementById('backBtn').addEventListener('click', () => {
           window.location.href = "abakada.html";
           // changeContent('cat');
       });
       document.getElementById('exitBtn').addEventListener('click', () => {
           window.location.href = "abakada.html";
           // changeContent('cat');
       });

      //  document.getElementById('con1B1').addEventListener('click', () => {
      //   changeContent('pageOne');//btnTop_Be
      //  });
      //  document.getElementById('con1B2').addEventListener('click', () => {
      //   changeContent('pageTwo');//btnTop_Be
      //  });
      //  document.getElementById('con1B3').addEventListener('click', () => {
      //   changeContent('pageThree');//btnTop_Be
      //  });
      //  document.getElementById('con1B4').addEventListener('click', () => {
      //   changeContent('pageFour');//btnTop_Be
      //  });
      //  document.getElementById('con1B5').addEventListener('click', () => {
      //   changeContent('pageFive');//btnTop_Be
      //  });
       






   }
   else if (pageId === 'nextBtnpage_A2') { //nextBtnpage_A2
    content.innerHTML = ` 
    <style>
    #h_Con01a{
     background-color: black;
     height: 300px;
     width: 1000px;
     margin-top: 10px;
     margin-left:25px;
     border-radius: 20px;
     position: relative;
     right: 120px;
    }

    #hcon1B1{
     
     display: inline-block;
     height: 80px;
     width: 400px;
     padding-top:10px;
     margin-top: 15px;
    }
           
    #hcon1B2{
     
     display: inline-block;
     height: 80px;
     width: 120px;
     padding-top:10px;
     margin-left:10px;
    }
    
    #hcon1B3{
     
     display: inline-block;
     height: 80px;
     width: 400px;
     padding-top:10px;
     margin-left:10px;
    }

  </style>
 <div id="content">

 <div class="container">
 
 <div class="header">
 <div class="headerLogo"></div>
 <div class="headerMenu">
 <button class="exit" id="exitBtn">UMALIS</button>
     <!-- <div class="headerMenu-1">Home</div>
     <div class="headerMenu-2">Portfolio</div>
     <div class="headerMenu-3">Contacts</div> -->
 </div>
 </div> <!-- endHeader -->
 <!-- con1 -->
 <div class="main">
 <div class="mainImage_con">
 <div class="box1">
     <div id="btn_Con01">
        <button  id="con1B1">a</button>
        <button  id="con1B2">e</button>
        <button  id="con1B3">i</button>
        <button  id="con1B4">o</button>
        <button  id="con1B5">u</button>
 </div><!-- endbtn_Con05 -->

 <div id="h_Con01a">
     <h1  id="hcon1B1">a + po</h1>
     <h1  id="hcon1B2">=</h1>
     <h1  id="hcon1B3">apo</h1>

     <h1  id="hcon1B1">a + nim</h1>
     <h1  id="hcon1B2">=</h1>
     <h1  id="hcon1B3">anim</h1>

     <h1  id="hcon1B1">a + bogado</h1>
     <h1  id="hcon1B2">=</h1>
     <h1  id="hcon1B3">abogado</h1> 
 </div><!-- endbtn_Con05 -->
 </div><!-- endbox1 -->
 </div><!-- endmainImage_con -->
 </div><!-- endMain -->
 <div class="footer">

 <button id="backBtn" >BUMALIK</button>

 </div> <!-- endFooter -->
 
 </div>
 <!--     
 <div class="container">
     <div class="text">Hello Screen!</div>
 </div> -->
 
 <div id="size"></div>
 <div id="sizee"></div>
 </div><!-- endContent -->
    `;
    // document.getElementById('nextBtn').addEventListener('click', () => {
    //     changeContent('nextBtnpage_A3');
    // });
    document.getElementById('backBtn').addEventListener('click', () => {
        changeContent('pageOne');
        // changeContent('cat');
    });
    document.getElementById('exitBtn').addEventListener('click', () => {
      window.location.href = "abakada.html";
      // changeContent('cat');
  });



    
      //  document.getElementById('con1B1').addEventListener('click', () => {
      //   changeContent('pageOne');//btnTop_Be
      //  });
      //  document.getElementById('con1B2').addEventListener('click', () => {
      //   changeContent('pageTwo');//btnTop_Be
      //  });
      //  document.getElementById('con1B3').addEventListener('click', () => {
      //   changeContent('pageThree');//btnTop_Be
      //  });
      //  document.getElementById('con1B4').addEventListener('click', () => {
      //   changeContent('pageFour');//btnTop_Be
      //  });
      //  document.getElementById('con1B5').addEventListener('click', () => {
      //   changeContent('pageFive');//btnTop_Be
      //  });
}
else if (pageId === 'nextBtnpage_A3') { //nextBtnpage_A3
    content.innerHTML = ` 
    <style>
    #h_Con01a{
     height: 300px;
     width: 750px;
     margin-top: 10px;
     margin-left:25px;
     border-radius: 20px;
    }
    
    #hcon1B1{
     
     display: inline-block;
     height: 80px;
     width: 220px;
     padding-top:10px;
     margin-top: 15px;
    }

    #hcon1B2{
     
     display: inline-block;
     height: 80px;
     width: 120px;
     padding-top:10px;
     margin-left:10px;
    }

    #hcon1B3{
     
     display: inline-block;
     height: 80px;
     width: 220px;
     padding-top:10px;
     margin-left:10px;
    }

  </style>
 <div id="content">

 <div class="container">
 
 <div class="header">
 <div class="headerLogo"></div>
 <div class="headerMenu">
 <button class="exit" id="exitBtn">UMALIS</button>
     <!-- <div class="headerMenu-1">Home</div>
     <div class="headerMenu-2">Portfolio</div>
     <div class="headerMenu-3">Contacts</div> -->
 </div>
 </div> <!-- endHeader -->
 <!-- con1 -->
 <div class="main">
 <div class="mainImage_con">
 <div class="box1">
     <div id="btn_Con01">
        <button  id="con1B1">a</button>
        <button  id="con1B2">e</button>
        <button  id="con1B3">i</button>
        <button  id="con1B4">o</button>
        <button  id="con1B5">u</button>
 </div><!-- endbtn_Con05 -->

 <div id="h_Con01a">
     <h1  id="hcon1B1">a + gila</h1>
     <h1  id="hcon1B2">=</h1>
     <h1  id="hcon1B3">agila</h1>

     <h1  id="hcon1B1">a + klat</h1>
     <h1  id="hcon1B2">=</h1>
     <h1  id="hcon1B3">aklat</h1>

     <h1  id="hcon1B1">a + mo</h1>
     <h1  id="hcon1B2">=</h1>
     <h1  id="hcon1B3">amo</h1>
 </div><!-- endbtn_Con05 -->
 </div><!-- endbox1 -->
 </div><!-- endmainImage_con -->
 </div><!-- endMain -->
 <div class="footer">
 <button id="backBtn" >BUMALIK</button>
 <button id="nextBtn" >TUMULOY</button>

 </div> <!-- endFooter -->
 
 </div>
 <!--     
 <div class="container">
     <div class="text">Hello Screen!</div>
 </div> -->
 
 <div id="size"></div>
 <div id="sizee"></div>
 </div><!-- endContent -->
    `;
    document.getElementById('nextBtn').addEventListener('click', () => {
        changeContent('nextBtnpage_A4');
    });
    document.getElementById('backBtn').addEventListener('click', () => {
        changeContent('nextBtnpage_A2');
        // changeContent('cat');
    });
    document.getElementById('exitBtn').addEventListener('click', () => {
        window.location.href = "flashcardChoices.html";
        // changeContent('cat');
    });
       document.getElementById('con1B1').addEventListener('click', () => {
        changeContent('pageOne');//btnTop_Be
       });
       document.getElementById('con1B2').addEventListener('click', () => {
        changeContent('pageTwo');//btnTop_Be
       });
       document.getElementById('con1B3').addEventListener('click', () => {
        changeContent('pageThree');//btnTop_Be
       });
       document.getElementById('con1B4').addEventListener('click', () => {
        changeContent('pageFour');//btnTop_Be
       });
       document.getElementById('con1B5').addEventListener('click', () => {
        changeContent('pageFive');//btnTop_Be
       });
}
else if (pageId === 'nextBtnpage_A4') { //nextBtnpage_A4
    content.innerHTML = ` 
    <style>
    #h_Con01a{
     height: 300px;
     width: 750px;
     margin-top: 10px;
     margin-left:25px;
     border-radius: 20px;
    }
    #hcon1B1{
     
     display: inline-block;
     height: 80px;
     width: 220px;
     padding-top:10px;
     margin-top: 15px;
    }

    #hcon1B2{
     
     display: inline-block;
     height: 80px;
     width: 120px;
     padding-top:10px;
     margin-left:10px;
    }

    #hcon1B3{
     
     display: inline-block;
     height: 80px;
     width: 220px;
     padding-top:10px;
     margin-left:10px;
    }

  </style>
 <div id="content">

 <div class="container">
 
 <div class="header">
 <div class="headerLogo"></div>
 <div class="headerMenu">
 <button class="exit" id="exitBtn">UMALIS</button>
     <!-- <div class="headerMenu-1">Home</div>
     <div class="headerMenu-2">Portfolio</div>
     <div class="headerMenu-3">Contacts</div> -->
 </div>
 </div> <!-- endHeader -->
 <!-- con1 -->
 <div class="main">
 <div class="mainImage_con">
 <div class="box1">
 <div id="btn_Con01">
 <button  id="con1B1">a</button>
 <button  id="con1B2">e</button>
 <button  id="con1B3">i</button>
 <button  id="con1B4">o</button>
 <button  id="con1B5">u</button>
</div><!-- endbtn_Con05 -->

 <div id="h_Con01a">
 <h1  id="hcon1B1">a + has</h1>
     <h1  id="hcon1B2">=</h1>
     <h1  id="hcon1B3">ahas</h1>

     <h1  id="hcon1B1">a + nghel</h1>
     <h1  id="hcon1B2">=</h1>
     <h1  id="hcon1B3">anghel</h1>

     <h1  id="hcon1B1">a + sul</h1>
     <h1  id="hcon1B2">=</h1>
     <h1  id="hcon1B3">asul</h1>
 </div><!-- endbtn_Con05 -->
 </div><!-- endbox1 -->
 </div><!-- endmainImage_con -->
 </div><!-- endMain -->
 <div class="footer">
 <button id="backBtn" >BUMALIK</button>
 <button id="nextBtn" >TUMULOY</button>

 </div> <!-- endFooter -->
 </div>
 <!--     
 <div class="container">
     <div class="text">Hello Screen!</div>
 </div> -->
 
 <div id="size"></div>
 <div id="sizee"></div>
 </div><!-- endContent -->
    `;
    document.getElementById('nextBtn').addEventListener('click', () => {
        changeContent('nextBtnpage_A5');
    });
    document.getElementById('backBtn').addEventListener('click', () => {
        changeContent('nextBtnpage_A3');
        // changeContent('cat');
    });
    document.getElementById('exitBtn').addEventListener('click', () => {
        window.location.href = "flashcardChoices.html";
        // changeContent('cat');
    });
       document.getElementById('con1B1').addEventListener('click', () => {
        changeContent('pageOne');//btnTop_Be
       });
       document.getElementById('con1B2').addEventListener('click', () => {
        changeContent('pageTwo');//btnTop_Be
       });
       document.getElementById('con1B3').addEventListener('click', () => {
        changeContent('pageThree');//btnTop_Be
       });
       document.getElementById('con1B4').addEventListener('click', () => {
        changeContent('pageFour');//btnTop_Be
       });
       document.getElementById('con1B5').addEventListener('click', () => {
        changeContent('pageFive');//btnTop_Be
       });
}
else if (pageId === 'nextBtnpage_A5') { //nextBtnpage_A5
    content.innerHTML = ` 
    <style>
    #h_Con01a{
     height: 300px;
     width: 750px;
     margin-top: 10px;
     margin-left:25px;
     border-radius: 20px;
    }
    #hcon1B1{
     
     display: inline-block;
     height: 80px;
     width: 220px;
     padding-top:10px;
     margin-top: 15px;
    }

    #hcon1B2{
     
     display: inline-block;
     height: 80px;
     width: 120px;
     padding-top:10px;
     margin-left:10px;
    }

    #hcon1B3{
     
     display: inline-block;
     height: 80px;
     width: 220px;
     padding-top:10px;
     margin-left:10px;
    }

  </style>
 <div id="content">

 <div class="container">
 
 <div class="header">
 <div class="headerLogo"></div>
 <div class="headerMenu">
 <button class="exit" id="exitBtn">UMALIS</button>
     <!-- <div class="headerMenu-1">Home</div>
     <div class="headerMenu-2">Portfolio</div>
     <div class="headerMenu-3">Contacts</div> -->
 </div>
 </div> <!-- endHeader -->
 <!-- con1 -->
 <div class="main">
 <div class="mainImage_con">
 <div class="box1">
 <div id="btn_Con01">
 <button  id="con1B1">a</button>
 <button  id="con1B2">e</button>
 <button  id="con1B3">i</button>
 <button  id="con1B4">o</button>
 <button  id="con1B5">u</button>
</div><!-- endbtn_Con05 -->

 <div id="h_Con01a">
 <h1  id="hcon1B1">a + bo</h1>
     <h1  id="hcon1B2">=</h1>
     <h1  id="hcon1B3">abo</h1>

     <h1  id="hcon1B1">a + gos</h1>
     <h1  id="hcon1B2">=</h1>
     <h1  id="hcon1B3">agos</h1>

     <h1  id="hcon1B1">a + te</h1>
     <h1  id="hcon1B2">=</h1>
     <h1  id="hcon1B3">ate</h1>
 </div><!-- endbtn_Con05 -->
 </div><!-- endbox1 -->
 </div><!-- endmainImage_con -->
 </div><!-- endMain -->
 <div class="footer">
 <button id="backBtn" >BUMALIK</button>
 <button id="nextBtn" >TUMULOY</button>

 </div> <!-- endFooter -->
 </div>
 <!--     
 <div class="container">
     <div class="text">Hello Screen!</div>
 </div> -->
 
 <div id="size"></div>
 <div id="sizee"></div>
 </div><!-- endContent -->
    `;
    document.getElementById('nextBtn').addEventListener('click', () => {
        changeContent('nextBtnpage_A6');
    });
    document.getElementById('backBtn').addEventListener('click', () => {
        changeContent('nextBtnpage_A4');
        // changeContent('cat');
    });
    document.getElementById('exitBtn').addEventListener('click', () => {
        window.location.href = "flashcardChoices.html";
        // changeContent('cat');
    });
       document.getElementById('con1B1').addEventListener('click', () => {
        changeContent('pageOne');//btnTop_Be
       });
       document.getElementById('con1B2').addEventListener('click', () => {
        changeContent('pageTwo');//btnTop_Be
       });
       document.getElementById('con1B3').addEventListener('click', () => {
        changeContent('pageThree');//btnTop_Be
       });
       document.getElementById('con1B4').addEventListener('click', () => {
        changeContent('pageFour');//btnTop_Be
       });
       document.getElementById('con1B5').addEventListener('click', () => {
        changeContent('pageFive');//btnTop_Be
       });
}
else if (pageId === 'nextBtnpage_A6') { //nextBtnpage_A6
    content.innerHTML = ` 
    <style>
    #h_Con01a{
     height: 300px;
     width: 750px;
     margin-top: 10px;
     margin-left:25px;
     border-radius: 20px;
    }
    #hcon1B1{
     
     display: inline-block;
     height: 80px;
     width: 220px;
     padding-top:10px;
     margin-top: 15px;
    }

    #hcon1B2{
     
     display: inline-block;
     height: 80px;
     width: 120px;
     padding-top:10px;
     margin-left:10px;
    }

    #hcon1B3{
     
     display: inline-block;
     height: 80px;
     width: 220px;
     padding-top:10px;
     margin-left:10px;
    }

  </style>
 <div id="content">

 <div class="container">
 
 <div class="header">
 <div class="headerLogo"></div>
 <div class="headerMenu">
 <button class="exit" id="exitBtn">UMALIS</button>
     <!-- <div class="headerMenu-1">Home</div>
     <div class="headerMenu-2">Portfolio</div>
     <div class="headerMenu-3">Contacts</div> -->
 </div>
 </div> <!-- endHeader -->
 <!-- con1 -->
 <div class="main">
 <div class="mainImage_con">
 <div class="box1">
 <div id="btn_Con01">
 <button  id="con1B1">a</button>
 <button  id="con1B2">e</button>
 <button  id="con1B3">i</button>
 <button  id="con1B4">o</button>
 <button  id="con1B5">u</button>
</div><!-- endbtn_Con05 -->

 <div id="h_Con01a">
 <h1  id="hcon1B1">a + lon</h1>
     <h1  id="hcon1B2">=</h1>
     <h1  id="hcon1B3">alon</h1>

     <h1  id="hcon1B1">a + pat</h1>
     <h1  id="hcon1B2">=</h1>
     <h1  id="hcon1B3">apat</h1>

     <h1  id="hcon1B1">a + moy</h1>
     <h1  id="hcon1B2">=</h1>
     <h1  id="hcon1B3">amoy</h1>
 </div><!-- endbtn_Con05 -->
 </div><!-- endbox1 -->
 </div><!-- endmainImage_con -->
 </div><!-- endMain -->
 <div class="footer">
 <button id="backBtn" >BUMALIK</button>
 <button id="nextBtn" >TUMULOY</button>

 </div> <!-- endFooter -->
 </div>
 <!--     
 <div class="container">
     <div class="text">Hello Screen!</div>
 </div> -->
 
 <div id="size"></div>
 <div id="sizee"></div>
 </div><!-- endContent -->
    `;
    document.getElementById('nextBtn').addEventListener('click', () => {
        changeContent('nextBtnpage_A7');
    });
    document.getElementById('backBtn').addEventListener('click', () => {
        changeContent('nextBtnpage_A5');
        // changeContent('cat');
    });
    document.getElementById('exitBtn').addEventListener('click', () => {
        window.location.href = "flashcardChoices.html";
        // changeContent('cat');
    });
       document.getElementById('con1B1').addEventListener('click', () => {
        changeContent('pageOne');//btnTop_Be
       });
       document.getElementById('con1B2').addEventListener('click', () => {
        changeContent('pageTwo');//btnTop_Be
       });
       document.getElementById('con1B3').addEventListener('click', () => {
        changeContent('pageThree');//btnTop_Be
       });
       document.getElementById('con1B4').addEventListener('click', () => {
        changeContent('pageFour');//btnTop_Be
       });
       document.getElementById('con1B5').addEventListener('click', () => {
        changeContent('pageFive');//btnTop_Be
       });
}
else if (pageId === 'nextBtnpage_A7') { //nextBtnpage_A7
    content.innerHTML = ` 
    <style>
    #h_Con01a{
     height: 300px;
     width: 750px;
     margin-top: 10px;
     margin-left:25px;
     border-radius: 20px;
    }
    #hcon1B1{
     
     display: inline-block;
     height: 80px;
     width: 220px;
     padding-top:10px;
     margin-top: 15px;
    }

    #hcon1B2{
     
     display: inline-block;
     height: 80px;
     width: 120px;
     padding-top:10px;
     margin-left:10px;
    }

    #hcon1B3{
     
     display: inline-block;
     height: 80px;
     width: 220px;
     padding-top:10px;
     margin-left:10px;
    }

  </style>
 <div id="content">

 <div class="container">
 
 <div class="header">
 <div class="headerLogo"></div>
 <div class="headerMenu">
 <button class="exit" id="exitBtn">UMALIS</button>
     <!-- <div class="headerMenu-1">Home</div>
     <div class="headerMenu-2">Portfolio</div>
     <div class="headerMenu-3">Contacts</div> -->
 </div>
 </div> <!-- endHeader -->
 <!-- con1 -->
 <div class="main">
 <div class="mainImage_con">
 <div class="box1">
 <div id="btn_Con01">
 <button  id="con1B1">a</button>
 <button  id="con1B2">e</button>
 <button  id="con1B3">i</button>
 <button  id="con1B4">o</button>
 <button  id="con1B5">u</button>
</div><!-- endbtn_Con05 -->

 <div id="h_Con01a">
 <h1  id="hcon1B1">a + kbay</h1>
     <h1  id="hcon1B2">=</h1>
     <h1  id="hcon1B3">akbay</h1>

     <h1  id="hcon1B1">a + nak</h1>
     <h1  id="hcon1B2">=</h1>
     <h1  id="hcon1B3">anak</h1>

     <h1  id="hcon1B1">a + nino</h1>
     <h1  id="hcon1B2">=</h1>
     <h1  id="hcon1B3">anino</h1>
 </div><!-- endbtn_Con05 -->
 </div><!-- endbox1 -->
 </div><!-- endmainImage_con -->
 </div><!-- endMain -->
 <div class="footer">
 <button id="backBtn" >BUMALIK</button>
 <button id="nextBtn" >TUMULOY</button>

 </div> <!-- endFooter -->
 </div>
 <!--     
 <div class="container">
     <div class="text">Hello Screen!</div>
 </div> -->
 
 <div id="size"></div>
 <div id="sizee"></div>
 </div><!-- endContent -->
    `;
    document.getElementById('nextBtn').addEventListener('click', () => {
        changeContent('nextBtnpage_A8');
    });
    document.getElementById('backBtn').addEventListener('click', () => {
        changeContent('nextBtnpage_A6');
        // changeContent('cat');
    });
    document.getElementById('exitBtn').addEventListener('click', () => {
        window.location.href = "flashcardChoices.html";
        // changeContent('cat');
    });
       document.getElementById('con1B1').addEventListener('click', () => {
        changeContent('pageOne');//btnTop_Be
       });
       document.getElementById('con1B2').addEventListener('click', () => {
        changeContent('pageTwo');//btnTop_Be
       });
       document.getElementById('con1B3').addEventListener('click', () => {
        changeContent('pageThree');//btnTop_Be
       });
       document.getElementById('con1B4').addEventListener('click', () => {
        changeContent('pageFour');//btnTop_Be
       });
       document.getElementById('con1B5').addEventListener('click', () => {
        changeContent('pageFive');//btnTop_Be
       });
}
else if (pageId === 'nextBtnpage_A8') { //nextBtnpage_A8
    content.innerHTML = ` 
    <style>
    #h_Con01a{
     height: 300px;
     width: 750px;
     margin-top: 10px;
     margin-left:25px;
     border-radius: 20px;
    }
    #hcon1B1{
     
     display: inline-block;
     height: 80px;
     width: 220px;
     padding-top:10px;
     margin-top: 15px;
    }

    #hcon1B2{
     
     display: inline-block;
     height: 80px;
     width: 120px;
     padding-top:10px;
     margin-left:10px;
    }

    #hcon1B3{
     
     display: inline-block;
     height: 80px;
     width: 220px;
     padding-top:10px;
     margin-left:10px;
    }

  </style>
 <div id="content">

 <div class="container">
 
 <div class="header">
 <div class="headerLogo"></div>
 <div class="headerMenu">
 <button class="exit" id="exitBtn">UMALIS</button>
     <!-- <div class="headerMenu-1">Home</div>
     <div class="headerMenu-2">Portfolio</div>
     <div class="headerMenu-3">Contacts</div> -->
 </div>
 </div> <!-- endHeader -->
 <!-- con1 -->
 <div class="main">
 <div class="mainImage_con">
 <div class="box1">
 <div id="btn_Con01">
 <button  id="con1B1">a</button>
 <button  id="con1B2">e</button>
 <button  id="con1B3">i</button>
 <button  id="con1B4">o</button>
 <button  id="con1B5">u</button>
</div><!-- endbtn_Con05 -->

 <div id="h_Con01a">
 <h1  id="hcon1B1">a + sin</h1>
     <h1  id="hcon1B2">=</h1>
     <h1  id="hcon1B3">asin</h1>

     <h1  id="hcon1B1">a + tay</h1>
     <h1  id="hcon1B2">=</h1>
     <h1  id="hcon1B3">atay</h1>

     <h1  id="hcon1B1">a + alaga</h1>
     <h1  id="hcon1B2">=</h1>
     <h1  id="hcon1B3">alaga</h1>
 </div><!-- endbtn_Con05 -->
 </div><!-- endbox1 -->
 </div><!-- endmainImage_con -->
 </div><!-- endMain -->
 <div class="footer">
 <button id="backBtn" >BUMALIK</button>
 <button id="nextBtn" >TUMULOY</button>

 </div> <!-- endFooter -->
 </div>
 <!--     
 <div class="container">
     <div class="text">Hello Screen!</div>
 </div> -->
 
 <div id="size"></div>
 <div id="sizee"></div>
 </div><!-- endContent -->
    `;
    document.getElementById('nextBtn').addEventListener('click', () => {
        changeContent('nextBtnpage_A9');
    });
    document.getElementById('backBtn').addEventListener('click', () => {
        changeContent('nextBtnpage_A7');
        // changeContent('cat');
    });
    document.getElementById('exitBtn').addEventListener('click', () => {
        window.location.href = "flashcardChoices.html";
        // changeContent('cat');
    });
       document.getElementById('con1B1').addEventListener('click', () => {
        changeContent('pageOne');//btnTop_Be
       });
       document.getElementById('con1B2').addEventListener('click', () => {
        changeContent('pageTwo');//btnTop_Be
       });
       document.getElementById('con1B3').addEventListener('click', () => {
        changeContent('pageThree');//btnTop_Be
       });
       document.getElementById('con1B4').addEventListener('click', () => {
        changeContent('pageFour');//btnTop_Be
       });
       document.getElementById('con1B5').addEventListener('click', () => {
        changeContent('pageFive');//btnTop_Be
       });
}
else if (pageId === 'nextBtnpage_A9') { //nextBtnpage_A9
    content.innerHTML = ` 
    <style>
    #h_Con01a{
     height: 300px;
     width: 750px;
     margin-top: 10px;
     margin-left:25px;
     border-radius: 20px;
    }
    #hcon1B1{
     
     display: inline-block;
     height: 80px;
     width: 220px;
     padding-top:10px;
     margin-top: 15px;
    }

    #hcon1B2{
     
     display: inline-block;
     height: 80px;
     width: 120px;
     padding-top:10px;
     margin-left:10px;
    }

    #hcon1B3{
     
     display: inline-block;
     height: 80px;
     width: 220px;
     padding-top:10px;
     margin-left:10px;
    }

  </style>
 <div id="content">

 <div class="container">
 
 <div class="header">
 <div class="headerLogo"></div>
 <div class="headerMenu">
 <button class="exit" id="exitBtn">UMALIS</button>
     <!-- <div class="headerMenu-1">Home</div>
     <div class="headerMenu-2">Portfolio</div>
     <div class="headerMenu-3">Contacts</div> -->
 </div>
 </div> <!-- endHeader -->
 <!-- con1 -->
 <div class="main">
 <div class="mainImage_con">
 <div class="box1">
 <div id="btn_Con01">
 <button  id="con1B1">a</button>
 <button  id="con1B2">e</button>
 <button  id="con1B3">i</button>
 <button  id="con1B4">o</button>
 <button  id="con1B5">u</button>
</div><!-- endbtn_Con05 -->

 <div id="h_Con01a">
 <h1  id="hcon1B1">a + pak</h1>
     <h1  id="hcon1B2">=</h1>
     <h1  id="hcon1B3">apak</h1>

     <h1  id="hcon1B1">a + ral</h1>
     <h1  id="hcon1B2">=</h1>
     <h1  id="hcon1B3">aral</h1>

     <h1  id="hcon1B1">a + ray</h1>
     <h1  id="hcon1B2">=</h1>
     <h1  id="hcon1B3">aray</h1>
 </div><!-- endbtn_Con05 -->
 </div><!-- endbox1 -->
 </div><!-- endmainImage_con -->
 </div><!-- endMain -->
 <div class="footer">
 <button id="backBtn" >BUMALIK</button>
 <button id="nextBtn" >TUMULOY</button>

 </div> <!-- endFooter -->
 </div>
 <!--     
 <div class="container">
     <div class="text">Hello Screen!</div>
 </div> -->
 
 <div id="size"></div>
 <div id="sizee"></div>
 </div><!-- endContent -->
    `;
    document.getElementById('nextBtn').addEventListener('click', () => {
        changeContent('nextBtnpage_A10');
    });
    document.getElementById('backBtn').addEventListener('click', () => {
        changeContent('nextBtnpage_A8');
        // changeContent('cat');
    });
    document.getElementById('exitBtn').addEventListener('click', () => {
        window.location.href = "flashcardChoices.html";
        // changeContent('cat');
    });
       document.getElementById('con1B1').addEventListener('click', () => {
        changeContent('pageOne');//btnTop_Be
       });
       document.getElementById('con1B2').addEventListener('click', () => {
        changeContent('pageTwo');//btnTop_Be
       });
       document.getElementById('con1B3').addEventListener('click', () => {
        changeContent('pageThree');//btnTop_Be
       });
       document.getElementById('con1B4').addEventListener('click', () => {
        changeContent('pageFour');//btnTop_Be
       });
       document.getElementById('con1B5').addEventListener('click', () => {
        changeContent('pageFive');//btnTop_Be
       });
}
else if (pageId === 'nextBtnpage_A10') { //nextBtnpage_A10
    content.innerHTML = ` 
    <style>
    #h_Con01a{
     height: 300px;
     width: 750px;
     margin-top: 10px;
     margin-left:25px;
     border-radius: 20px;
    }
    #hcon1B1{
     
     display: inline-block;
     height: 80px;
     width: 220px;
     padding-top:10px;
     margin-top: 15px;
    }

    #hcon1B2{
     
     display: inline-block;
     height: 80px;
     width: 120px;
     padding-top:10px;
     margin-left:10px;
    }

    #hcon1B3{
     
     display: inline-block;
     height: 80px;
     width: 220px;
     padding-top:10px;
     margin-left:10px;
    }

    #backBtn{
      margin-right: 80px;
      margin-left: 85px;
    }

  </style>
 <div id="content">

 <div class="container">
 
 <div class="header">
 <div class="headerLogo"></div>
 <div class="headerMenu">
 <button class="exit" id="exitBtn">UMALIS</button>
     <!-- <div class="headerMenu-1">Home</div>
     <div class="headerMenu-2">Portfolio</div>
     <div class="headerMenu-3">Contacts</div> -->
 </div>
 </div> <!-- endHeader -->
 <!-- con1 -->
 <div class="main">
 <div class="mainImage_con">
 <div class="box1">
 <div id="btn_Con01">
 <button  id="con1B1">a</button>
 <button  id="con1B2">e</button>
 <button  id="con1B3">i</button>
 <button  id="con1B4">o</button>
 <button  id="con1B5">u</button>
</div><!-- endbtn_Con05 -->

 <div id="h_Con01a">
 <h1  id="hcon1B1">a + tin</h1>
     <h1  id="hcon1B2">=</h1>
     <h1  id="hcon1B3">atin</h1>

     <h1  id="hcon1B1">a+li+pin</h1>
     <h1  id="hcon1B2">=</h1>
     <h1  id="hcon1B3">alipin</h1>

     <h1  id="hcon1B1">a + las</h1>
     <h1  id="hcon1B2">=</h1>
     <h1  id="hcon1B3">alas</h1>
 </div><!-- endbtn_Con05 -->
 </div><!-- endbox1 -->
 </div><!-- endmainImage_con -->
 </div><!-- endMain -->
 <div class="footer">

 <button id="backBtn" >BUMALIK</button>
 
 </div> <!-- endFooter -->
 </div>
 <!--     
 <div class="container">
     <div class="text">Hello Screen!</div>
 </div> -->
 
 <div id="size"></div>
 <div id="sizee"></div>
 </div><!-- endContent -->
    `;
    // document.getElementById('nextBtn').addEventListener('click', () => {
    //     changeContent('nextBtnpage_A11');
    // });
    document.getElementById('backBtn').addEventListener('click', () => {
        changeContent('nextBtnpage_A9');
        // changeContent('cat');
    });
    document.getElementById('exitBtn').addEventListener('click', () => {
        window.location.href = "flashcardChoices.html";
        // changeContent('cat');
    });
       document.getElementById('con1B1').addEventListener('click', () => {
        changeContent('pageOne');//btnTop_Be
       });
       document.getElementById('con1B2').addEventListener('click', () => {
        changeContent('pageTwo');//btnTop_Be
       });
       document.getElementById('con1B3').addEventListener('click', () => {
        changeContent('pageThree');//btnTop_Be
       });
       document.getElementById('con1B4').addEventListener('click', () => {
        changeContent('pageFour');//btnTop_Be
       });
       document.getElementById('con1B5').addEventListener('click', () => {
        changeContent('pageFive');//btnTop_Be
       });
}
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

if (pageId === 'pageTwo') { //pageTwo,con1B2 /////////////////////////////////////////////////////////////////////////////////////////////////////
    content.innerHTML = ` 
    <style>
    #h_Con01e{
     height: 300px;
     width: 1000px;
     margin-top: 10px;
     margin-left:25px;
     border-radius: 20px;
     position: relative;
     right: 120px;
    }
    
    #hcon1B1{
     display: inline-block;
     height: 80px;
     width: 400px;
     padding-top:10px;
     margin-top: 15px;
    }

    #hcon1B2{
     
     display: inline-block;
     height: 80px;
     width: 120px;
     padding-top:10px;
     margin-left:10px;
    }

    #hcon1B3{
     
     display: inline-block;
     height: 80px;
     width: 400px;
     padding-top:10px;
     margin-left:10px;
    }

  </style>
 <div id="content">

 <div class="container">
 
 <div class="header">
 <div class="headerLogo"></div>
 <div class="headerMenu">
 <button class="exit" id="exitBtn">UMALIS</button>
     <!-- <div class="headerMenu-1">Home</div>
     <div class="headerMenu-2">Portfolio</div>
     <div class="headerMenu-3">Contacts</div> -->
 </div>
 </div> <!-- endHeader -->
 <!-- con1 -->
 <div class="main">
 <div class="mainImage_con">
 <div class="box1">
 <div id="btn_Con02">
 <button  id="con1B1">a</button>
 <button  id="con1B2">e</button>
 <button  id="con1B3">i</button>
 <button  id="con1B4">o</button>
 <button  id="con1B5">u</button>
</div><!-- endbtn_Con05 -->

 <div id="h_Con01e">
 <h1  id="hcon1B1">e + raser</h1>
     <h1  id="hcon1B2">=</h1>
     <h1  id="hcon1B3">eraser</h1>

     <h1  id="hcon1B1">e + kis</h1>
     <h1  id="hcon1B2">=</h1>
     <h1  id="hcon1B3">ekis</h1>

     <h1  id="hcon1B1">e + ksam</h1>
     <h1  id="hcon1B2">=</h1>
     <h1  id="hcon1B3">eksam</h1>
 </div><!-- endbtn_Con05 -->
 </div><!-- endbox1 -->
 </div><!-- endmainImage_con -->
 </div><!-- endMain -->
 <div class="footer">
  <button id="backBtn" >BUMALIK</button>
 <button id="nextBtn" >TUMULOY</button>

 </div> <!-- endFooter -->
 
 </div>
 <!--     
 <div class="container">
     <div class="text">Hello Screen!</div>
 </div> -->
 
 <div id="size"></div>
 <div id="sizee"></div>
 </div><!-- endContent -->
    `;
    document.getElementById('nextBtn').addEventListener('click', () => {
        changeContent('nextBtnpage_E2');
    });
    document.getElementById('backBtn').addEventListener('click', () => {
        window.location.href = "abakadaPatinig.html";
        // changeContent('cat');
    });


    document.getElementById('exitBtn').addEventListener('click', () => {
        window.location.href = "flashcardChoices.html";
        // changeContent('cat');
    });
       document.getElementById('con1B1').addEventListener('click', () => {
        changeContent('pageOne');//btnTop_Be
       });
       document.getElementById('con1B2').addEventListener('click', () => {
        changeContent('pageTwo');//btnTop_Be
       });
       document.getElementById('con1B3').addEventListener('click', () => {
        changeContent('pageThree');//btnTop_Be
       });
       document.getElementById('con1B4').addEventListener('click', () => {
        changeContent('pageFour');//btnTop_Be
       });
       document.getElementById('con1B5').addEventListener('click', () => {
        changeContent('pageFive');//btnTop_Be
       });
  
}
else if (pageId === 'nextBtnpage_E2') { //nextBtnpage_A2
 content.innerHTML = ` 
 <style>
    #h_Con01e{
     height: 300px;
     width: 1000px;
     margin-top: 10px;
     margin-left:25px;
     border-radius: 20px;
     position: relative;
     right: 120px;
    }
    
    #hcon1B1{
     display: inline-block;
     height: 80px;
     width: 400px;
     padding-top:10px;
     margin-top: 15px;
    }

    #hcon1B2{
     
     display: inline-block;
     height: 80px;
     width: 120px;
     padding-top:10px;
     margin-left:10px;
    }

    #hcon1B3{
     
     display: inline-block;
     height: 80px;
     width: 400px;
     padding-top:10px;
     margin-left:10px;
    }

  </style>
<div id="content">

<div class="container">

<div class="header">
<div class="headerLogo"></div>
<div class="headerMenu">
<button class="exit" id="exitBtn">UMALIS</button>
  <!-- <div class="headerMenu-1">Home</div>
  <div class="headerMenu-2">Portfolio</div>
  <div class="headerMenu-3">Contacts</div> -->
</div>
</div> <!-- endHeader -->
<!-- con1 -->
<div class="main">
<div class="mainImage_con">
<div class="box1">
<div id="btn_Con02">
<button  id="con1B1">a</button>
<button  id="con1B2">e</button>
<button  id="con1B3">i</button>
<button  id="con1B4">o</button>
<button  id="con1B5">u</button>
</div><!-- endbtn_Con05 -->

<div id="h_Con01e">
<h1  id="hcon1B1">e+ spada</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">espada</h1>

  <h1  id="hcon1B1">e+ lepante</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">elepante</h1>

  <h1  id="hcon1B1">e + lisi</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">elisi</h1>
</div><!-- endbtn_Con05 -->
</div><!-- endbox1 -->
</div><!-- endmainImage_con -->
</div><!-- endMain -->
<div class="footer">
  <button id="backBtn" >BUMALIK</button>

</div> <!-- endFooter -->

</div>
<!--     
<div class="container">
  <div class="text">Hello Screen!</div>
</div> -->

<div id="size"></div>
<div id="sizee"></div>
</div><!-- endContent -->
 `;
//  document.getElementById('nextBtn').addEventListener('click', () => {
//      changeContent('nextBtnpage_E3');
//  });
document.getElementById('exitBtn').addEventListener('click', () => {
  window.location.href = "abakadaPatinig.html";
});
 document.getElementById('backBtn').addEventListener('click', () => {
     changeContent('pageTwo');
     // changeContent('cat');
 });
//  document.getElementById('exitBtn').addEventListener('click', () => {
//      window.location.href = "flashcardChoices.html";
//      // changeContent('cat');
//  });









 document.getElementById('con1B1').addEventListener('click', () => {
    changeContent('pageOne');//btnTop_Be
   });
   document.getElementById('con1B2').addEventListener('click', () => {
    changeContent('pageTwo');//btnTop_Be
   });
   document.getElementById('con1B3').addEventListener('click', () => {
    changeContent('pageThree');//btnTop_Be
   });
   document.getElementById('con1B4').addEventListener('click', () => {
    changeContent('pageFour');//btnTop_Be
   });
   document.getElementById('con1B5').addEventListener('click', () => {
    changeContent('pageFive');//btnTop_Be
   });
}
else if (pageId === 'nextBtnpage_E3') { //nextBtnpage_E3
 content.innerHTML = ` 
 <style>
 #h_Con01e{
  height: 300px;
  width: 750px;
  margin-top: 10px;
  margin-left:25px;
  border-radius: 20px;
 }
 
 #hcon1B1{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-top: 15px;
 }

 #hcon1B2{
  
  display: inline-block;
  height: 80px;
  width: 120px;
  padding-top:10px;
  margin-left:10px;
 }

 #hcon1B3{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-left:10px;
 }

</style>
<div id="content">

<div class="container">

<div class="header">
<div class="headerLogo"></div>
<div class="headerMenu">
<button class="exit" id="exitBtn">UMALIS</button>
  <!-- <div class="headerMenu-1">Home</div>
  <div class="headerMenu-2">Portfolio</div>
  <div class="headerMenu-3">Contacts</div> -->
</div>
</div> <!-- endHeader -->
<!-- con1 -->
<div class="main">
<div class="mainImage_con">
<div class="box1">
<div id="btn_Con02">
<button  id="con1B1">a</button>
<button  id="con1B2">e</button>
<button  id="con1B3">i</button>
<button  id="con1B4">o</button>
<button  id="con1B5">u</button>
</div><!-- endbtn_Con05 -->

<div id="h_Con01e">
<h1  id="hcon1B1">E + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>

  <h1  id="hcon1B1"># + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>

  <h1  id="hcon1B1"># + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>
</div><!-- endbtn_Con05 -->
</div><!-- endbox1 -->
</div><!-- endmainImage_con -->
</div><!-- endMain -->
<div class="footer">
  <button id="backBtn" >BUMALIK</button>
<button id="nextBtn" >TUMULOY</button>
</div> <!-- endFooter -->

</div>
<!--     
<div class="container">
  <div class="text">Hello Screen!</div>
</div> -->

<div id="size"></div>
<div id="sizee"></div>
</div><!-- endContent -->
 `;
 document.getElementById('nextBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_E4');
 });
 document.getElementById('backBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_E2');
     // changeContent('cat');
 });
 document.getElementById('exitBtn').addEventListener('click', () => {
     window.location.href = "flashcardChoices.html";
     // changeContent('cat');
 });
   document.getElementById('con1B1').addEventListener('click', () => {
    changeContent('pageOne');//btnTop_Be
   });
   document.getElementById('con1B2').addEventListener('click', () => {
    changeContent('pageTwo');//btnTop_Be
   });
   document.getElementById('con1B3').addEventListener('click', () => {
    changeContent('pageThree');//btnTop_Be
   });
   document.getElementById('con1B4').addEventListener('click', () => {
    changeContent('pageFour');//btnTop_Be
   });
   document.getElementById('con1B5').addEventListener('click', () => {
    changeContent('pageFive');//btnTop_Be
   });
}
else if (pageId === 'nextBtnpage_E4') { //nextBtnpage_E4
 content.innerHTML = ` 
 <style>
 #h_Con01e{
  height: 300px;
  width: 750px;
  margin-top: 10px;
  margin-left:25px;
  border-radius: 20px;
 }
 #hcon1B1{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-top: 15px;
 }

 #hcon1B2{
  
  display: inline-block;
  height: 80px;
  width: 120px;
  padding-top:10px;
  margin-left:10px;
 }

 #hcon1B3{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-left:10px;
 }

</style>
<div id="content">

<div class="container">

<div class="header">
<div class="headerLogo"></div>
<div class="headerMenu">
<button class="exit" id="exitBtn">UMALIS</button>
  <!-- <div class="headerMenu-1">Home</div>
  <div class="headerMenu-2">Portfolio</div>
  <div class="headerMenu-3">Contacts</div> -->
</div>
</div> <!-- endHeader -->
<!-- con1 -->
<div class="main">
<div class="mainImage_con">
<div class="box1">
<div id="btn_Con02">
<button  id="con1B1">a</button>
<button  id="con1B2">e</button>
<button  id="con1B3">i</button>
<button  id="con1B4">o</button>
<button  id="con1B5">u</button>
</div><!-- endbtn_Con05 -->

<div id="h_Con01e">
<h1  id="hcon1B1">E + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>

  <h1  id="hcon1B1"># + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>

  <h1  id="hcon1B1"># + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>
</div><!-- endbtn_Con05 -->
</div><!-- endbox1 -->
</div><!-- endmainImage_con -->
</div><!-- endMain -->
<div class="footer">
  <button id="backBtn" >BUMALIK</button>
<button id="nextBtn" >TUMULOY</button>
</div> <!-- endFooter -->
</div>
<!--     
<div class="container">
  <div class="text">Hello Screen!</div>
</div> -->

<div id="size"></div>
<div id="sizee"></div>
</div><!-- endContent -->
 `;
 document.getElementById('nextBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_E5');
 });
 document.getElementById('backBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_E3');
     // changeContent('cat');
 });
 document.getElementById('exitBtn').addEventListener('click', () => {
     window.location.href = "flashcardChoices.html";
     // changeContent('cat');
 });
   document.getElementById('con1B1').addEventListener('click', () => {
    changeContent('pageOne');//btnTop_Be
   });
   document.getElementById('con1B2').addEventListener('click', () => {
    changeContent('pageTwo');//btnTop_Be
   });
   document.getElementById('con1B3').addEventListener('click', () => {
    changeContent('pageThree');//btnTop_Be
   });
   document.getElementById('con1B4').addEventListener('click', () => {
    changeContent('pageFour');//btnTop_Be
   });
   document.getElementById('con1B5').addEventListener('click', () => {
    changeContent('pageFive');//btnTop_Be
   });
}
else if (pageId === 'nextBtnpage_E5') { //nextBtnpage_E5
 content.innerHTML = ` 
 <style>
 #h_Con01e{
  height: 300px;
  width: 750px;
  margin-top: 10px;
  margin-left:25px;
  border-radius: 20px;
 }
 #hcon1B1{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-top: 15px;
 }

 #hcon1B2{
  
  display: inline-block;
  height: 80px;
  width: 120px;
  padding-top:10px;
  margin-left:10px;
 }

 #hcon1B3{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-left:10px;
 }

</style>
<div id="content">

<div class="container">

<div class="header">
<div class="headerLogo"></div>
<div class="headerMenu">
<button class="exit" id="exitBtn">UMALIS</button>
  <!-- <div class="headerMenu-1">Home</div>
  <div class="headerMenu-2">Portfolio</div>
  <div class="headerMenu-3">Contacts</div> -->
</div>
</div> <!-- endHeader -->
<!-- con1 -->
<div class="main">
<div class="mainImage_con">
<div class="box1">
<div id="btn_Con02">
<button  id="con1B1">a</button>
<button  id="con1B2">e</button>
<button  id="con1B3">i</button>
<button  id="con1B4">o</button>
<button  id="con1B5">u</button>
</div><!-- endbtn_Con05 -->

<div id="h_Con01e">
<h1  id="hcon1B1">E + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>

  <h1  id="hcon1B1"># + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>

  <h1  id="hcon1B1"># + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>
</div><!-- endbtn_Con05 -->
</div><!-- endbox1 -->
</div><!-- endmainImage_con -->
</div><!-- endMain -->
<div class="footer">
  <button id="backBtn" >BUMALIK</button>
<button id="nextBtn" >TUMULOY</button>
</div> <!-- endFooter -->
</div>
<!--     
<div class="container">
  <div class="text">Hello Screen!</div>
</div> -->

<div id="size"></div>
<div id="sizee"></div>
</div><!-- endContent -->
 `;
 document.getElementById('nextBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_E6');
 });
 document.getElementById('backBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_E4');
     // changeContent('cat');
 });
 document.getElementById('exitBtn').addEventListener('click', () => {
     window.location.href = "flashcardChoices.html";
     // changeContent('cat');
 });
   document.getElementById('con1B1').addEventListener('click', () => {
    changeContent('pageOne');//btnTop_Be
   });
   document.getElementById('con1B2').addEventListener('click', () => {
    changeContent('pageTwo');//btnTop_Be
   });
   document.getElementById('con1B3').addEventListener('click', () => {
    changeContent('pageThree');//btnTop_Be
   });
   document.getElementById('con1B4').addEventListener('click', () => {
    changeContent('pageFour');//btnTop_Be
   });
   document.getElementById('con1B5').addEventListener('click', () => {
    changeContent('pageFive');//btnTop_Be
   });
}
else if (pageId === 'nextBtnpage_E6') { //nextBtnpage_A6
 content.innerHTML = ` 
 <style>
 #h_Con01e{
  height: 300px;
  width: 750px;
  margin-top: 10px;
  margin-left:25px;
  border-radius: 20px;
 }
 #hcon1B1{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-top: 15px;
 }

 #hcon1B2{
  
  display: inline-block;
  height: 80px;
  width: 120px;
  padding-top:10px;
  margin-left:10px;
 }

 #hcon1B3{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-left:10px;
 }

</style>
<div id="content">

<div class="container">

<div class="header">
<div class="headerLogo"></div>
<div class="headerMenu">
<button class="exit" id="exitBtn">UMALIS</button>
  <!-- <div class="headerMenu-1">Home</div>
  <div class="headerMenu-2">Portfolio</div>
  <div class="headerMenu-3">Contacts</div> -->
</div>
</div> <!-- endHeader -->
<!-- con1 -->
<div class="main">
<div class="mainImage_con">
<div class="box1">
<div id="btn_Con02">
<button  id="con1B1">a</button>
<button  id="con1B2">e</button>
<button  id="con1B3">i</button>
<button  id="con1B4">o</button>
<button  id="con1B5">u</button>
</div><!-- endbtn_Con05 -->

<div id="h_Con01e">
<h1  id="hcon1B1">E + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>

  <h1  id="hcon1B1"># + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>

  <h1  id="hcon1B1"># + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>
</div><!-- endbtn_Con05 -->
</div><!-- endbox1 -->
</div><!-- endmainImage_con -->
</div><!-- endMain -->
<div class="footer">
  <button id="backBtn" >BUMALIK</button>
<button id="nextBtn" >TUMULOY</button>
</div> <!-- endFooter -->
</div>
<!--     
<div class="container">
  <div class="text">Hello Screen!</div>
</div> -->

<div id="size"></div>
<div id="sizee"></div>
</div><!-- endContent -->
 `;
 document.getElementById('nextBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_E7');
 });
 document.getElementById('backBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_E5');
     // changeContent('cat');
 });
 document.getElementById('exitBtn').addEventListener('click', () => {
     window.location.href = "flashcardChoices.html";
     // changeContent('cat');
 });
   document.getElementById('con1B1').addEventListener('click', () => {
    changeContent('pageOne');//btnTop_Be
   });
   document.getElementById('con1B2').addEventListener('click', () => {
    changeContent('pageTwo');//btnTop_Be
   });
   document.getElementById('con1B3').addEventListener('click', () => {
    changeContent('pageThree');//btnTop_Be
   });
   document.getElementById('con1B4').addEventListener('click', () => {
    changeContent('pageFour');//btnTop_Be
   });
   document.getElementById('con1B5').addEventListener('click', () => {
    changeContent('pageFive');//btnTop_Be
   });
}
else if (pageId === 'nextBtnpage_E7') { //nextBtnpage_A7
 content.innerHTML = ` 
 <style>
 #h_Con01e{
  height: 300px;
  width: 750px;
  margin-top: 10px;
  margin-left:25px;
  border-radius: 20px;
 }
 #hcon1B1{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-top: 15px;
 }

 #hcon1B2{
  
  display: inline-block;
  height: 80px;
  width: 120px;
  padding-top:10px;
  margin-left:10px;
 }

 #hcon1B3{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-left:10px;
 }

</style>
<div id="content">

<div class="container">

<div class="header">
<div class="headerLogo"></div>
<div class="headerMenu">
<button class="exit" id="exitBtn">UMALIS</button>
  <!-- <div class="headerMenu-1">Home</div>
  <div class="headerMenu-2">Portfolio</div>
  <div class="headerMenu-3">Contacts</div> -->
</div>
</div> <!-- endHeader -->
<!-- con1 -->
<div class="main">
<div class="mainImage_con">
<div class="box1">
<div id="btn_Con02">
<button  id="con1B1">a</button>
<button  id="con1B2">e</button>
<button  id="con1B3">i</button>
<button  id="con1B4">o</button>
<button  id="con1B5">u</button>
</div><!-- endbtn_Con05 -->

<div id="h_Con01e">
<h1  id="hcon1B1">E + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>

  <h1  id="hcon1B1"># + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>

  <h1  id="hcon1B1"># + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>
</div><!-- endbtn_Con05 -->
</div><!-- endbox1 -->
</div><!-- endmainImage_con -->
</div><!-- endMain -->
<div class="footer">
  <button id="backBtn" >BUMALIK</button>
<button id="nextBtn" >TUMULOY</button>
</div> <!-- endFooter -->
</div>
<!--     
<div class="container">
  <div class="text">Hello Screen!</div>
</div> -->

<div id="size"></div>
<div id="sizee"></div>
</div><!-- endContent -->
 `;
 document.getElementById('nextBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_E8');
 });
 document.getElementById('backBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_E6');
     // changeContent('cat');
 });
 document.getElementById('exitBtn').addEventListener('click', () => {
     window.location.href = "flashcardChoices.html";
     // changeContent('cat');
 });
   document.getElementById('con1B1').addEventListener('click', () => {
    changeContent('pageOne');//btnTop_Be
   });
   document.getElementById('con1B2').addEventListener('click', () => {
    changeContent('pageTwo');//btnTop_Be
   });
   document.getElementById('con1B3').addEventListener('click', () => {
    changeContent('pageThree');//btnTop_Be
   });
   document.getElementById('con1B4').addEventListener('click', () => {
    changeContent('pageFour');//btnTop_Be
   });
   document.getElementById('con1B5').addEventListener('click', () => {
    changeContent('pageFive');//btnTop_Be
   });
}
else if (pageId === 'nextBtnpage_E8') { //nextBtnpage_A8
 content.innerHTML = ` 
 <style>
 #h_Con01e{
  height: 300px;
  width: 750px;
  margin-top: 10px;
  margin-left:25px;
  border-radius: 20px;
 }
 #hcon1B1{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-top: 15px;
 }

 #hcon1B2{
  
  display: inline-block;
  height: 80px;
  width: 120px;
  padding-top:10px;
  margin-left:10px;
 }

 #hcon1B3{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-left:10px;
 }

</style>
<div id="content">

<div class="container">

<div class="header">
<div class="headerLogo"></div>
<div class="headerMenu">
<button class="exit" id="exitBtn">UMALIS</button>
  <!-- <div class="headerMenu-1">Home</div>
  <div class="headerMenu-2">Portfolio</div>
  <div class="headerMenu-3">Contacts</div> -->
</div>
</div> <!-- endHeader -->
<!-- con1 -->
<div class="main">
<div class="mainImage_con">
<div class="box1">
<div id="btn_Con02">
<button  id="con1B1">a</button>
<button  id="con1B2">e</button>
<button  id="con1B3">i</button>
<button  id="con1B4">o</button>
<button  id="con1B5">u</button>
</div><!-- endbtn_Con05 -->

<div id="h_Con01e">
<h1  id="hcon1B1">E + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>

  <h1  id="hcon1B1"># + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>

  <h1  id="hcon1B1"># + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>
</div><!-- endbtn_Con05 -->
</div><!-- endbox1 -->
</div><!-- endmainImage_con -->
</div><!-- endMain -->
<div class="footer">
  <button id="backBtn" >BUMALIK</button>
<button id="nextBtn" >TUMULOY</button>
</div> <!-- endFooter -->
</div>
<!--     
<div class="container">
  <div class="text">Hello Screen!</div>
</div> -->

<div id="size"></div>
<div id="sizee"></div>
</div><!-- endContent -->
 `;
 document.getElementById('nextBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_E9');
 });
 document.getElementById('backBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_E7');
     // changeContent('cat');
 });
 document.getElementById('exitBtn').addEventListener('click', () => {
     window.location.href = "flashcardChoices.html";
     // changeContent('cat');
 });
   document.getElementById('con1B1').addEventListener('click', () => {
    changeContent('pageOne');//btnTop_Be
   });
   document.getElementById('con1B2').addEventListener('click', () => {
    changeContent('pageTwo');//btnTop_Be
   });
   document.getElementById('con1B3').addEventListener('click', () => {
    changeContent('pageThree');//btnTop_Be
   });
   document.getElementById('con1B4').addEventListener('click', () => {
    changeContent('pageFour');//btnTop_Be
   });
   document.getElementById('con1B5').addEventListener('click', () => {
    changeContent('pageFive');//btnTop_Be
   });
}
else if (pageId === 'nextBtnpage_E9') { //nextBtnpage_A9
 content.innerHTML = ` 
 <style>
 #h_Con01e{
  height: 300px;
  width: 750px;
  margin-top: 10px;
  margin-left:25px;
  border-radius: 20px;
 }
 #hcon1B1{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-top: 15px;
 }

 #hcon1B2{
  
  display: inline-block;
  height: 80px;
  width: 120px;
  padding-top:10px;
  margin-left:10px;
 }

 #hcon1B3{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-left:10px;
 }

</style>
<div id="content">

<div class="container">

<div class="header">
<div class="headerLogo"></div>
<div class="headerMenu">
<button class="exit" id="exitBtn">UMALIS</button>
  <!-- <div class="headerMenu-1">Home</div>
  <div class="headerMenu-2">Portfolio</div>
  <div class="headerMenu-3">Contacts</div> -->
</div>
</div> <!-- endHeader -->
<!-- con1 -->
<div class="main">
<div class="mainImage_con">
<div class="box1">
<div id="btn_Con02">
<button  id="con1B1">a</button>
<button  id="con1B2">e</button>
<button  id="con1B3">i</button>
<button  id="con1B4">o</button>
<button  id="con1B5">u</button>
</div><!-- endbtn_Con05 -->

<div id="h_Con01e">
<h1  id="hcon1B1">E + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>

  <h1  id="hcon1B1"># + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>

  <h1  id="hcon1B1"># + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>
</div><!-- endbtn_Con05 -->
</div><!-- endbox1 -->
</div><!-- endmainImage_con -->
</div><!-- endMain -->
<div class="footer">
  <button id="backBtn" >BUMALIK</button>
<button id="nextBtn" >TUMULOY</button>
</div> <!-- endFooter -->
</div>
<!--     
<div class="container">
  <div class="text">Hello Screen!</div>
</div> -->

<div id="size"></div>
<div id="sizee"></div>
</div><!-- endContent -->
 `;
 document.getElementById('nextBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_E10');
 });
 document.getElementById('backBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_E8');
     // changeContent('cat');
 });
 document.getElementById('exitBtn').addEventListener('click', () => {
     window.location.href = "flashcardChoices.html";
     // changeContent('cat');
 });
   document.getElementById('con1B1').addEventListener('click', () => {
    changeContent('pageOne');//btnTop_Be
   });
   document.getElementById('con1B2').addEventListener('click', () => {
    changeContent('pageTwo');//btnTop_Be
   });
   document.getElementById('con1B3').addEventListener('click', () => {
    changeContent('pageThree');//btnTop_Be
   });
   document.getElementById('con1B4').addEventListener('click', () => {
    changeContent('pageFour');//btnTop_Be
   });
   document.getElementById('con1B5').addEventListener('click', () => {
    changeContent('pageFive');//btnTop_Be
   });
}
else if (pageId === 'nextBtnpage_E10') { //nextBtnpage_A10
 content.innerHTML = ` 
 <style>
 #h_Con01e{
  height: 300px;
  width: 750px;
  margin-top: 10px;
  margin-left:25px;
  border-radius: 20px;
 }
 #hcon1B1{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-top: 15px;
 }

 #hcon1B2{
  
  display: inline-block;
  height: 80px;
  width: 120px;
  padding-top:10px;
  margin-left:10px;
 }

 #hcon1B3{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-left:10px;
 }

</style>
<div id="content">

<div class="container">

<div class="header">
<div class="headerLogo"></div>
<div class="headerMenu">
<button class="exit" id="exitBtn">UMALIS</button>
  <!-- <div class="headerMenu-1">Home</div>
  <div class="headerMenu-2">Portfolio</div>
  <div class="headerMenu-3">Contacts</div> -->
</div>
</div> <!-- endHeader -->
<!-- con1 -->
<div class="main">
<div class="mainImage_con">
<div class="box1">
<div id="btn_Con02">
<button  id="con1B1">a</button>
<button  id="con1B2">e</button>
<button  id="con1B3">i</button>
<button  id="con1B4">o</button>
<button  id="con1B5">u</button>
</div><!-- endbtn_Con05 -->

<div id="h_Con01e">
<h1  id="hcon1B1">E + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>

  <h1  id="hcon1B1"># + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>

  <h1  id="hcon1B1"># + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>
</div><!-- endbtn_Con05 -->
</div><!-- endbox1 -->
</div><!-- endmainImage_con -->
</div><!-- endMain -->
<div class="footer">
  <button id="backBtn" >BUMALIK</button>
<button id="nextBtn" >TUMULOY</button>
</div> <!-- endFooter -->
</div>
<!--     
<div class="container">
  <div class="text">Hello Screen!</div>
</div> -->

<div id="size"></div>
<div id="sizee"></div>
</div><!-- endContent -->
 `;
 document.getElementById('nextBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_E11');
 });
 document.getElementById('backBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_E9');
     // changeContent('cat');
 });
 document.getElementById('exitBtn').addEventListener('click', () => {
     window.location.href = "flashcardChoices.html";
     // changeContent('cat');
 });
   document.getElementById('con1B1').addEventListener('click', () => {
    changeContent('pageOne');//btnTop_Be
   });
   document.getElementById('con1B2').addEventListener('click', () => {
    changeContent('pageTwo');//btnTop_Be
   });
   document.getElementById('con1B3').addEventListener('click', () => {
    changeContent('pageThree');//btnTop_Be
   });
   document.getElementById('con1B4').addEventListener('click', () => {
    changeContent('pageFour');//btnTop_Be
   });
   document.getElementById('con1B5').addEventListener('click', () => {
    changeContent('pageFive');//btnTop_Be
   });
}
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
if (pageId === 'pageThree') { //pageTwo,con1B3
    content.innerHTML = ` 
    <style>
    #h_Con01i{
      
        height: 300px;
        width: 1000px;
        margin-top: 10px;
        margin-left:25px;
        border-radius: 20px;
        position: relative;
        right: 120px;
    }
    
    #hcon1B1{
     
      display: inline-block;
      height: 80px;
      width: 400px;
      padding-top:10px;
      margin-top: 15px;
    }

    #hcon1B2{
     
     display: inline-block;
     height: 80px;
     width: 120px;
     padding-top:10px;
     margin-left:10px;
    }

    #hcon1B3{
     
      display: inline-block;
      height: 80px;
      width: 400px;
      padding-top:10px;
      margin-left:10px;
    }

  </style>
 <div id="content">

 <div class="container">
 
 <div class="header">
 <div class="headerLogo"></div>
 <div class="headerMenu">
 <button class="exit" id="exitBtn">UMALIS</button>
     <!-- <div class="headerMenu-1">Home</div>
     <div class="headerMenu-2">Portfolio</div>
     <div class="headerMenu-3">Contacts</div> -->
 </div>
 </div> <!-- endHeader -->
 <!-- con1 -->
 <div class="main">
 <div class="mainImage_con">
 <div class="box1">
 <div id="btn_Con03">
 <button  id="con1B1">a</button>
 <button  id="con1B2">e</button>
 <button  id="con1B3">i</button>
 <button  id="con1B4">o</button>
 <button  id="con1B5">u</button>
</div><!-- endbtn_Con05 -->

 <div id="h_Con01i">
 <h1  id="hcon1B1">i + sa</h1>
     <h1  id="hcon1B2">=</h1>
     <h1  id="hcon1B3">isa</h1>

     <h1  id="hcon1B1">i + bon</h1>
     <h1  id="hcon1B2">=</h1>
     <h1  id="hcon1B3">ibon</h1>

     <h1  id="hcon1B1">i + pis</h1>
     <h1  id="hcon1B2">=</h1>
     <h1  id="hcon1B3">ipis</h1>
 </div><!-- endbtn_Con05 -->
 </div><!-- endbox1 -->
 </div><!-- endmainImage_con -->
 </div><!-- endMain -->
 <div class="footer">
  <button id="backBtn" >BUMALIK</button>
 <button id="nextBtn" >TUMULOY</button>

 </div> <!-- endFooter -->
 
 </div>
 <!--     
 <div class="container">
     <div class="text">Hello Screen!</div>
 </div> -->
 
 <div id="size"></div>
 <div id="sizee"></div>
 </div><!-- endContent -->
    `;
    document.getElementById('nextBtn').addEventListener('click', () => {
        changeContent('nextBtnpage_I2');
    });
    document.getElementById('backBtn').addEventListener('click', () => {
        window.location.href = "abakadaPatinig.html";
        // changeContent('cat');
    });
    document.getElementById('exitBtn').addEventListener('click', () => {
        window.location.href = "abakadaPatinig.html";
        // changeContent('cat');
    });





       document.getElementById('con1B1').addEventListener('click', () => {
        changeContent('pageOne');//btnTop_Be
       });
       document.getElementById('con1B2').addEventListener('click', () => {
        changeContent('pageTwo');//btnTop_Be
       });
       document.getElementById('con1B3').addEventListener('click', () => {
        changeContent('pageThree');//btnTop_Be
       });
       document.getElementById('con1B4').addEventListener('click', () => {
        changeContent('pageFour');//btnTop_Be
       });
       document.getElementById('con1B5').addEventListener('click', () => {
        changeContent('pageFive');//btnTop_Be
       });
  
}
else if (pageId === 'nextBtnpage_I2') { //nextBtnpage_A2
 content.innerHTML = ` 
 <style>
 #h_Con01i{

  
        height: 300px;
        width: 1000px;
        margin-top: 10px;
        margin-left:25px;
        border-radius: 20px;
        position: relative;
        right: 120px;
 }
 
 #hcon1B1{
  
        display: inline-block;
        height: 80px;
        width: 400px;
        padding-top:10px;
        margin-top: 15px;
 }

 #hcon1B2{
  
  display: inline-block;
  height: 80px;
  width: 120px;
  padding-top:10px;
  margin-left:10px;
 }

 #hcon1B3{
  
  display: inline-block;
  height: 80px;
  width: 400px;
  padding-top:10px;
  margin-left:10px;
 }

</style>
<div id="content">

<div class="container">

<div class="header">
<div class="headerLogo"></div>
<div class="headerMenu">
<button class="exit" id="exitBtn">UMALIS</button>
  <!-- <div class="headerMenu-1">Home</div>
  <div class="headerMenu-2">Portfolio</div>
  <div class="headerMenu-3">Contacts</div> -->
</div>
</div> <!-- endHeader -->
<!-- con1 -->
<div class="main">
<div class="mainImage_con">
<div class="box1">
<div id="btn_Con03">
<button  id="con1B1">a</button>
<button  id="con1B2">e</button>
<button  id="con1B3">i</button>
<button  id="con1B4">o</button>
<button  id="con1B5">u</button>
</div><!-- endbtn_Con05 -->

<div id="h_Con01i">
<h1  id="hcon1B1">i + long</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">ilong</h1>

  <h1  id="hcon1B1">i + law</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">ilaw</h1>

  <h1  id="hcon1B1">i + big</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">ibig</h1>
</div><!-- endbtn_Con05 -->
</div><!-- endbox1 -->
</div><!-- endmainImage_con -->
</div><!-- endMain -->
<div class="footer">
  <button id="backBtn" >BUMALIK</button>

</div> <!-- endFooter -->

</div>
<!--     
<div class="container">
  <div class="text">Hello Screen!</div>
</div> -->

<div id="size"></div>
<div id="sizee"></div>
</div><!-- endContent -->
 `;
//  document.getElementById('nextBtn').addEventListener('click', () => {
//      changeContent('nextBtnpage_I3');
//  });
 document.getElementById('backBtn').addEventListener('click', () => {
     changeContent('pageThree');
     // changeContent('cat');
 });
 document.getElementById('exitBtn').addEventListener('click', () => {
     window.location.href = "abakadaPatinig.html";
     // changeContent('cat');
 });



 document.getElementById('con1B1').addEventListener('click', () => {
    changeContent('pageOne');//btnTop_Be
   });
   document.getElementById('con1B2').addEventListener('click', () => {
    changeContent('pageTwo');//btnTop_Be
   });
   document.getElementById('con1B3').addEventListener('click', () => {
    changeContent('pageThree');//btnTop_Be
   });
   document.getElementById('con1B4').addEventListener('click', () => {
    changeContent('pageFour');//btnTop_Be
   });
   document.getElementById('con1B5').addEventListener('click', () => {
    changeContent('pageFive');//btnTop_Be
   });
}
else if (pageId === 'nextBtnpage_I3') { //nextBtnpage_E3
 content.innerHTML = ` 
 <style>
 #h_Con01i{
  height: 300px;
  width: 750px;
  margin-top: 10px;
  margin-left:25px;
  border-radius: 20px;
 }
 
 #hcon1B1{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-top: 15px;
 }

 #hcon1B2{
  
  display: inline-block;
  height: 80px;
  width: 120px;
  padding-top:10px;
  margin-left:10px;
 }

 #hcon1B3{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-left:10px;
 }

</style>
<div id="content">

<div class="container">

<div class="header">
<div class="headerLogo"></div>
<div class="headerMenu">
<button class="exit" id="exitBtn">UMALIS</button>
  <!-- <div class="headerMenu-1">Home</div>
  <div class="headerMenu-2">Portfolio</div>
  <div class="headerMenu-3">Contacts</div> -->
</div>
</div> <!-- endHeader -->
<!-- con1 -->
<div class="main">
<div class="mainImage_con">
<div class="box1">
<div id="btn_Con03">
<button  id="con1B1">a</button>
<button  id="con1B2">e</button>
<button  id="con1B3">i</button>
<button  id="con1B4">o</button>
<button  id="con1B5">u</button>
</div><!-- endbtn_Con05 -->

<div id="h_Con01i">
<h1  id="hcon1B1">i + sip</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">isip</h1>

  <h1  id="hcon1B1">i + kot</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">ikot</h1>

  <h1  id="hcon1B1">i + log</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">ilog</h1>
</div><!-- endbtn_Con05 -->
</div><!-- endbox1 -->
</div><!-- endmainImage_con -->
</div><!-- endMain -->
<div class="footer">
  <button id="backBtn" >BUMALIK</button>
<button id="nextBtn" >TUMULOY</button>
</div> <!-- endFooter -->

</div>
<!--     
<div class="container">
  <div class="text">Hello Screen!</div>
</div> -->

<div id="size"></div>
<div id="sizee"></div>
</div><!-- endContent -->
 `;
 document.getElementById('nextBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_I4');
 });
 document.getElementById('backBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_I2');
     // changeContent('cat');
 });
 document.getElementById('exitBtn').addEventListener('click', () => {
     window.location.href = "flashcardChoices.html";
     // changeContent('cat');
 });
   document.getElementById('con1B1').addEventListener('click', () => {
    changeContent('pageOne');//btnTop_Be
   });
   document.getElementById('con1B2').addEventListener('click', () => {
    changeContent('pageTwo');//btnTop_Be
   });
   document.getElementById('con1B3').addEventListener('click', () => {
    changeContent('pageThree');//btnTop_Be
   });
   document.getElementById('con1B4').addEventListener('click', () => {
    changeContent('pageFour');//btnTop_Be
   });
   document.getElementById('con1B5').addEventListener('click', () => {
    changeContent('pageFive');//btnTop_Be
   });
}
else if (pageId === 'nextBtnpage_I4') { //nextBtnpage_E4
 content.innerHTML = ` 
 <style>
 #h_Con01i{
  height: 300px;
  width: 750px;
  margin-top: 10px;
  margin-left:25px;
  border-radius: 20px;
 }
 #hcon1B1{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-top: 15px;
 }

 #hcon1B2{
  
  display: inline-block;
  height: 80px;
  width: 120px;
  padding-top:10px;
  margin-left:10px;
 }

 #hcon1B3{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-left:10px;
 }

</style>
<div id="content">

<div class="container">

<div class="header">
<div class="headerLogo"></div>
<div class="headerMenu">
<button class="exit" id="exitBtn">UMALIS</button>
  <!-- <div class="headerMenu-1">Home</div>
  <div class="headerMenu-2">Portfolio</div>
  <div class="headerMenu-3">Contacts</div> -->
</div>
</div> <!-- endHeader -->
<!-- con1 -->
<div class="main">
<div class="mainImage_con">
<div class="box1">
<div id="btn_Con03">
<button  id="con1B1">a</button>
<button  id="con1B2">e</button>
<button  id="con1B3">i</button>
<button  id="con1B4">o</button>
<button  id="con1B5">u</button>
</div><!-- endbtn_Con05 -->

<div id="h_Con01i">
<h1  id="hcon1B1">i + nis</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">inis</h1>

  <h1  id="hcon1B1">i + yak</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">iyak</h1>

  <h1  id="hcon1B1">i + nom</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">inom</h1>
</div><!-- endbtn_Con05 -->
</div><!-- endbox1 -->
</div><!-- endmainImage_con -->
</div><!-- endMain -->
<div class="footer">
  <button id="backBtn" >BUMALIK</button>
<button id="nextBtn" >TUMULOY</button>
</div> <!-- endFooter -->
</div>
<!--     
<div class="container">
  <div class="text">Hello Screen!</div>
</div> -->

<div id="size"></div>
<div id="sizee"></div>
</div><!-- endContent -->
 `;
 document.getElementById('nextBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_I5');
 });
 document.getElementById('backBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_I3');
     // changeContent('cat');
 });
 document.getElementById('exitBtn').addEventListener('click', () => {
     window.location.href = "optionsButtons.html";
     // changeContent('cat');
 });
   document.getElementById('con1B1').addEventListener('click', () => {
    changeContent('pageOne');//btnTop_Be
   });
   document.getElementById('con1B2').addEventListener('click', () => {
    changeContent('pageTwo');//btnTop_Be
   });
   document.getElementById('con1B3').addEventListener('click', () => {
    changeContent('pageThree');//btnTop_Be
   });
   document.getElementById('con1B4').addEventListener('click', () => {
    changeContent('pageFour');//btnTop_Be
   });
   document.getElementById('con1B5').addEventListener('click', () => {
    changeContent('pageFive');//btnTop_Be
   });
}
else if (pageId === 'nextBtnpage_I5') { //nextBtnpage_E5
 content.innerHTML = ` 
 <style>
 #h_Con01i{
  height: 300px;
  width: 750px;
  margin-top: 10px;
  margin-left:25px;
  border-radius: 20px;
 }
 #hcon1B1{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-top: 15px;
 }

 #hcon1B2{
  
  display: inline-block;
  height: 80px;
  width: 120px;
  padding-top:10px;
  margin-left:10px;
 }

 #hcon1B3{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-left:10px;
 }

</style>
<div id="content">

<div class="container">

<div class="header">
<div class="headerLogo"></div>
<div class="headerMenu">
<button class="exit" id="exitBtn">UMALIS</button>
  <!-- <div class="headerMenu-1">Home</div>
  <div class="headerMenu-2">Portfolio</div>
  <div class="headerMenu-3">Contacts</div> -->
</div>
</div> <!-- endHeader -->
<!-- con1 -->
<div class="main">
<div class="mainImage_con">
<div class="box1">
<div id="btn_Con03">
<button  id="con1B1">a</button>
<button  id="con1B2">e</button>
<button  id="con1B3">i</button>
<button  id="con1B4">o</button>
<button  id="con1B5">u</button>
</div><!-- endbtn_Con05 -->

<div id="h_Con01i">
<h1  id="hcon1B1">i + ba</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">iba</h1>

  <h1  id="hcon1B1">i + tlog</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">itlog</h1>

  <h1  id="hcon1B1">i + tik</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">itik</h1>
</div><!-- endbtn_Con05 -->
</div><!-- endbox1 -->
</div><!-- endmainImage_con -->
</div><!-- endMain -->
<div class="footer">
  <button id="backBtn" >BUMALIK</button>
<button id="nextBtn" >TUMULOY</button>
</div> <!-- endFooter -->
</div>
<!--     
<div class="container">
  <div class="text">Hello Screen!</div>
</div> -->

<div id="size"></div>
<div id="sizee"></div>
</div><!-- endContent -->
 `;
 document.getElementById('nextBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_I6');
 });
 document.getElementById('backBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_I4');
     // changeContent('cat');
 });
 document.getElementById('exitBtn').addEventListener('click', () => {
     window.location.href = "flashcardChoices.html";
     // changeContent('cat');
 });
   document.getElementById('con1B1').addEventListener('click', () => {
    changeContent('pageOne');//btnTop_Be
   });
   document.getElementById('con1B2').addEventListener('click', () => {
    changeContent('pageTwo');//btnTop_Be
   });
   document.getElementById('con1B3').addEventListener('click', () => {
    changeContent('pageThree');//btnTop_Be
   });
   document.getElementById('con1B4').addEventListener('click', () => {
    changeContent('pageFour');//btnTop_Be
   });
   document.getElementById('con1B5').addEventListener('click', () => {
    changeContent('pageFive');//btnTop_Be
   });
}
else if (pageId === 'nextBtnpage_I6') { //nextBtnpage_A6
 content.innerHTML = ` 
 <style>
 #h_Con01i{
  height: 300px;
  width: 750px;
  margin-top: 10px;
  margin-left:25px;
  border-radius: 20px;
 }
 #hcon1B1{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-top: 15px;
 }

 #hcon1B2{
  
  display: inline-block;
  height: 80px;
  width: 120px;
  padding-top:10px;
  margin-left:10px;
 }

 #hcon1B3{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-left:10px;
 }

</style>
<div id="content">

<div class="container">

<div class="header">
<div class="headerLogo"></div>
<div class="headerMenu">
<button class="exit" id="exitBtn">UMALIS</button>
  <!-- <div class="headerMenu-1">Home</div>
  <div class="headerMenu-2">Portfolio</div>
  <div class="headerMenu-3">Contacts</div> -->
</div>
</div> <!-- endHeader -->
<!-- con1 -->
<div class="main">
<div class="mainImage_con">
<div class="box1">
<div id="btn_Con03">
<button  id="con1B1">a</button>
<button  id="con1B2">e</button>
<button  id="con1B3">i</button>
<button  id="con1B4">o</button>
<button  id="con1B5">u</button>
</div><!-- endbtn_Con05 -->

<div id="h_Con01i">
<h1  id="hcon1B1">i + haw</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">ihaw</h1>

  <h1  id="hcon1B1">i + tim</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">itim</h1>

  <h1  id="hcon1B1">i + sa</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">isa</h1>
</div><!-- endbtn_Con05 -->
</div><!-- endbox1 -->
</div><!-- endmainImage_con -->
</div><!-- endMain -->
<div class="footer">
  <button id="backBtn" >BUMALIK</button>
<button id="nextBtn" >TUMULOY</button>
</div> <!-- endFooter -->
</div>
<!--     
<div class="container">
  <div class="text">Hello Screen!</div>
</div> -->

<div id="size"></div>
<div id="sizee"></div>
</div><!-- endContent -->
 `;
 document.getElementById('nextBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_I7');
 });
 document.getElementById('backBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_I5');
     // changeContent('cat');
 });
 document.getElementById('exitBtn').addEventListener('click', () => {
     window.location.href = "flashcardChoices.html";
     // changeContent('cat');
 });
   document.getElementById('con1B1').addEventListener('click', () => {
    changeContent('pageOne');//btnTop_Be
   });
   document.getElementById('con1B2').addEventListener('click', () => {
    changeContent('pageTwo');//btnTop_Be
   });
   document.getElementById('con1B3').addEventListener('click', () => {
    changeContent('pageThree');//btnTop_Be
   });
   document.getElementById('con1B4').addEventListener('click', () => {
    changeContent('pageFour');//btnTop_Be
   });
   document.getElementById('con1B5').addEventListener('click', () => {
    changeContent('pageFive');//btnTop_Be
   });
}
else if (pageId === 'nextBtnpage_I7') { //nextBtnpage_A7
 content.innerHTML = ` 
 <style>
 #h_Con01i{
  height: 300px;
  width: 750px;
  margin-top: 10px;
  margin-left:25px;
  border-radius: 20px;
 }
 #hcon1B1{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-top: 15px;
 }

 #hcon1B2{
  
  display: inline-block;
  height: 80px;
  width: 120px;
  padding-top:10px;
  margin-left:10px;
 }

 #hcon1B3{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-left:10px;
 }

</style>
<div id="content">

<div class="container">

<div class="header">
<div class="headerLogo"></div>
<div class="headerMenu">
<button class="exit" id="exitBtn">UMALIS</button>
  <!-- <div class="headerMenu-1">Home</div>
  <div class="headerMenu-2">Portfolio</div>
  <div class="headerMenu-3">Contacts</div> -->
</div>
</div> <!-- endHeader -->
<!-- con1 -->
<div class="main">
<div class="mainImage_con">
<div class="box1">
<div id="btn_Con03">
<button  id="con1B1">a</button>
<button  id="con1B2">e</button>
<button  id="con1B3">i</button>
<button  id="con1B4">o</button>
<button  id="con1B5">u</button>
</div><!-- endbtn_Con05 -->

<div id="h_Con01i">
<h1  id="hcon1B1">i + sla</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">isla</h1>

  <h1  id="hcon1B1">i + pin</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">ipin</h1>

  <h1  id="hcon1B1">i + skor</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">iskor</h1>
</div><!-- endbtn_Con05 -->
</div><!-- endbox1 -->
</div><!-- endmainImage_con -->
</div><!-- endMain -->
<div class="footer">
  <button id="backBtn" >BUMALIK</button>
<button id="nextBtn" >TUMULOY</button>
</div> <!-- endFooter -->
</div>
<!--     
<div class="container">
  <div class="text">Hello Screen!</div>
</div> -->

<div id="size"></div>
<div id="sizee"></div>
</div><!-- endContent -->
 `;
 document.getElementById('nextBtn').addEventListener('click', () => {
    //  changeContent('nextBtnpage_I8');
 });
 document.getElementById('backBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_I6');
     // changeContent('cat');
 });
 document.getElementById('exitBtn').addEventListener('click', () => {
     window.location.href = "flashcardChoices.html";
     // changeContent('cat');
 });
   document.getElementById('con1B1').addEventListener('click', () => {
    changeContent('pageOne');//btnTop_Be
   });
   document.getElementById('con1B2').addEventListener('click', () => {
    changeContent('pageTwo');//btnTop_Be
   });
   document.getElementById('con1B3').addEventListener('click', () => {
    changeContent('pageThree');//btnTop_Be
   });
   document.getElementById('con1B4').addEventListener('click', () => {
    changeContent('pageFour');//btnTop_Be
   });
   document.getElementById('con1B5').addEventListener('click', () => {
    changeContent('pageFive');//btnTop_Be
   });
}
else if (pageId === 'nextBtnpage_I8') { //nextBtnpage_A8
 content.innerHTML = ` 
 <style>
 #h_Con01i{
  height: 300px;
  width: 750px;
  margin-top: 10px;
  margin-left:25px;
  border-radius: 20px;
 }
 #hcon1B1{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-top: 15px;
 }

 #hcon1B2{
  
  display: inline-block;
  height: 80px;
  width: 120px;
  padding-top:10px;
  margin-left:10px;
 }

 #hcon1B3{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-left:10px;
 }

</style>
<div id="content">

<div class="container">

<div class="header">
<div class="headerLogo"></div>
<div class="headerMenu">
<button class="exit" id="exitBtn">UMALIS</button>
  <!-- <div class="headerMenu-1">Home</div>
  <div class="headerMenu-2">Portfolio</div>
  <div class="headerMenu-3">Contacts</div> -->
</div>
</div> <!-- endHeader -->
<!-- con1 -->
<div class="main">
<div class="mainImage_con">
<div class="box1">
<div id="btn_Con03">
<button  id="con1B1">a</button>
<button  id="con1B2">e</button>
<button  id="con1B3">i</button>
<button  id="con1B4">o</button>
<button  id="con1B5">u</button>
</div><!-- endbtn_Con05 -->

<div id="h_Con01i">
<h1  id="hcon1B1">I + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>

  <h1  id="hcon1B1"># + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>

  <h1  id="hcon1B1"># + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>
</div><!-- endbtn_Con05 -->
</div><!-- endbox1 -->
</div><!-- endmainImage_con -->
</div><!-- endMain -->
<div class="footer">
  <button id="backBtn" >BUMALIK</button>
<button id="nextBtn" >TUMULOY</button>
</div> <!-- endFooter -->
</div>
<!--     
<div class="container">
  <div class="text">Hello Screen!</div>
</div> -->

<div id="size"></div>
<div id="sizee"></div>
</div><!-- endContent -->
 `;
 document.getElementById('nextBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_I9');
 });
 document.getElementById('backBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_I7');
     // changeContent('cat');
 });
 document.getElementById('exitBtn').addEventListener('click', () => {
     window.location.href = "flashcardChoices.html";
     // changeContent('cat');
 });
   document.getElementById('con1B1').addEventListener('click', () => {
    changeContent('pageOne');//btnTop_Be
   });
   document.getElementById('con1B2').addEventListener('click', () => {
    changeContent('pageTwo');//btnTop_Be
   });
   document.getElementById('con1B3').addEventListener('click', () => {
    changeContent('pageThree');//btnTop_Be
   });
   document.getElementById('con1B4').addEventListener('click', () => {
    changeContent('pageFour');//btnTop_Be
   });
   document.getElementById('con1B5').addEventListener('click', () => {
    changeContent('pageFive');//btnTop_Be
   });
}
else if (pageId === 'nextBtnpage_I9') { //nextBtnpage_A9
 content.innerHTML = ` 
 <style>
 #h_Con01i{
  height: 300px;
  width: 750px;
  margin-top: 10px;
  margin-left:25px;
  border-radius: 20px;
 }
 #hcon1B1{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-top: 15px;
 }

 #hcon1B2{
  
  display: inline-block;
  height: 80px;
  width: 120px;
  padding-top:10px;
  margin-left:10px;
 }

 #hcon1B3{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-left:10px;
 }

</style>
<div id="content">

<div class="container">

<div class="header">
<div class="headerLogo"></div>
<div class="headerMenu">
<button class="exit" id="exitBtn">UMALIS</button>
  <!-- <div class="headerMenu-1">Home</div>
  <div class="headerMenu-2">Portfolio</div>
  <div class="headerMenu-3">Contacts</div> -->
</div>
</div> <!-- endHeader -->
<!-- con1 -->
<div class="main">
<div class="mainImage_con">
<div class="box1">
<div id="btn_Con03">
<button  id="con1B1">a</button>
<button  id="con1B2">e</button>
<button  id="con1B3">i</button>
<button  id="con1B4">o</button>
<button  id="con1B5">u</button>
</div><!-- endbtn_Con05 -->

<div id="h_Con01i">
<h1  id="hcon1B1">I + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>

  <h1  id="hcon1B1"># + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>

  <h1  id="hcon1B1"># + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>
</div><!-- endbtn_Con05 -->
</div><!-- endbox1 -->
</div><!-- endmainImage_con -->
</div><!-- endMain -->
<div class="footer">
  <button id="backBtn" >BUMALIK</button>
<button id="nextBtn" >TUMULOY</button>
</div> <!-- endFooter -->
</div>
<!--     
<div class="container">
  <div class="text">Hello Screen!</div>
</div> -->

<div id="size"></div>
<div id="sizee"></div>
</div><!-- endContent -->
 `;
 document.getElementById('nextBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_I10');
 });
 document.getElementById('backBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_I8');
     // changeContent('cat');
 });
 document.getElementById('exitBtn').addEventListener('click', () => {
     window.location.href = "flashcardChoices.html";
     // changeContent('cat');
 });
   document.getElementById('con1B1').addEventListener('click', () => {
    changeContent('pageOne');//btnTop_Be
   });
   document.getElementById('con1B2').addEventListener('click', () => {
    changeContent('pageTwo');//btnTop_Be
   });
   document.getElementById('con1B3').addEventListener('click', () => {
    changeContent('pageThree');//btnTop_Be
   });
   document.getElementById('con1B4').addEventListener('click', () => {
    changeContent('pageFour');//btnTop_Be
   });
   document.getElementById('con1B5').addEventListener('click', () => {
    changeContent('pageFive');//btnTop_Be
   });
}
else if (pageId === 'nextBtnpage_I10') { //nextBtnpage_A10
 content.innerHTML = ` 
 <style>
 #h_Con01i{
  height: 300px;
  width: 750px;
  margin-top: 10px;
  margin-left:25px;
  border-radius: 20px;
 }
 #hcon1B1{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-top: 15px;
 }

 #hcon1B2{
  
  display: inline-block;
  height: 80px;
  width: 120px;
  padding-top:10px;
  margin-left:10px;
 }

 #hcon1B3{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-left:10px;
 }

</style>
<div id="content">

<div class="container">

<div class="header">
<div class="headerLogo"></div>
<div class="headerMenu">
<button class="exit" id="exitBtn">UMALIS</button>
  <!-- <div class="headerMenu-1">Home</div>
  <div class="headerMenu-2">Portfolio</div>
  <div class="headerMenu-3">Contacts</div> -->
</div>
</div> <!-- endHeader -->
<!-- con1 -->
<div class="main">
<div class="mainImage_con">
<div class="box1">
<div id="btn_Con03">
<button  id="con1B1">a</button>
<button  id="con1B2">e</button>
<button  id="con1B3">i</button>
<button  id="con1B4">o</button>
<button  id="con1B5">u</button>
</div><!-- endbtn_Con05 -->

<div id="h_Con01i">
<h1  id="hcon1B1">I + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>

  <h1  id="hcon1B1"># + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>

  <h1  id="hcon1B1"># + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>
</div><!-- endbtn_Con05 -->
</div><!-- endbox1 -->
</div><!-- endmainImage_con -->
</div><!-- endMain -->
<div class="footer">
  <button id="backBtn" >BUMALIK</button>
<button id="nextBtn" >TUMULOY</button>
</div> <!-- endFooter -->
</div>
<!--     
<div class="container">
  <div class="text">Hello Screen!</div>
</div> -->

<div id="size"></div>
<div id="sizee"></div>
</div><!-- endContent -->
 `;
 document.getElementById('nextBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_I11');
 });
 document.getElementById('backBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_I9');
     // changeContent('cat');
 });
 document.getElementById('exitBtn').addEventListener('click', () => {
     window.location.href = "flashcardChoices.html";
     // changeContent('cat');
 });
   document.getElementById('con1B1').addEventListener('click', () => {
    changeContent('pageOne');//btnTop_Be
   });
   document.getElementById('con1B2').addEventListener('click', () => {
    changeContent('pageTwo');//btnTop_Be
   });
   document.getElementById('con1B3').addEventListener('click', () => {
    changeContent('pageThree');//btnTop_Be
   });
   document.getElementById('con1B4').addEventListener('click', () => {
    changeContent('pageFour');//btnTop_Be
   });
   document.getElementById('con1B5').addEventListener('click', () => {
    changeContent('pageFive');//btnTop_Be
   });
}
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
if (pageId === 'pageFour') { //pageFour,con1B4
    content.innerHTML = ` 
    <style>
    #h_Con01o{
      
      height: 300px;
      width: 1000px;
      margin-top: 10px;
      margin-left:25px;
      border-radius: 20px;
      position: relative;
      right: 120px;
     }
    
    #hcon1B1{
     
      display: inline-block;
        height: 80px;
        width: 400px;
        padding-top:10px;
        margin-top: 15px;
    }

    #hcon1B2{
     
     display: inline-block;
     height: 80px;
     width: 120px;
     padding-top:10px;
     margin-left:10px;
    }

    #hcon1B3{
     
      display: inline-block;
        height: 80px;
        width: 400px;
        padding-top:10px;
        margin-left:10px;
    }

  </style>
 <div id="content">

 <div class="container">
 
 <div class="header">
 <div class="headerLogo"></div>
 <div class="headerMenu">
 <button class="exit" id="exitBtn">UMALIS</button>
     <!-- <div class="headerMenu-1">Home</div>
     <div class="headerMenu-2">Portfolio</div>
     <div class="headerMenu-3">Contacts</div> -->
 </div>
 </div> <!-- endHeader -->
 <!-- con1 -->
 <div class="main">
 <div class="mainImage_con">
 <div class="box1">
 <div id="btn_Con04">
 <button  id="con1B1">a</button>
 <button  id="con1B2">e</button>
 <button  id="con1B3">i</button>
 <button  id="con1B4">o</button>
 <button  id="con1B5">u</button>
</div><!-- endbtn_Con04 -->

 <div id="h_Con01o">
 <h1  id="hcon1B1">o + ras</h1>
     <h1  id="hcon1B2">=</h1>
     <h1  id="hcon1B3">oras</h1>

     <h1  id="hcon1B1">o + so</h1>
     <h1  id="hcon1B2">=</h1>
     <h1  id="hcon1B3">oso</h1>

     <h1  id="hcon1B1">o + kra</h1>
     <h1  id="hcon1B2">=</h1>
     <h1  id="hcon1B3">okra</h1>
 </div><!-- endbtn_Con04 -->
 </div><!-- endbox1 -->
 </div><!-- endmainImage_con -->
 </div><!-- endMain -->
 <div class="footer">
  <button id="backBtn" >BUMALIK</button>
 <button id="nextBtn" >TUMULOY</button>

 </div> <!-- endFooter -->
 
 </div>
 <!--     
 <div class="container">
     <div class="text">Hello Screen!</div>
 </div> -->
 
 <div id="size"></div>
 <div id="sizee"></div>
 </div><!-- endContent -->
    `;
    document.getElementById('nextBtn').addEventListener('click', () => {
        changeContent('nextBtnpage_O2');
    });
    document.getElementById('backBtn').addEventListener('click', () => {
        window.location.href = "abakadaPatinig.html";
        // changeContent('cat');
    });
    document.getElementById('exitBtn').addEventListener('click', () => {
        window.location.href = "abakadaPatinig.html";
        // changeContent('cat');
    });



       document.getElementById('con1B1').addEventListener('click', () => {
        changeContent('pageOne');//btnTop_Be
       });
       document.getElementById('con1B2').addEventListener('click', () => {
        changeContent('pageTwo');//btnTop_Be
       });
       document.getElementById('con1B3').addEventListener('click', () => {
        changeContent('pageThree');//btnTop_Be
       });
       document.getElementById('con1B4').addEventListener('click', () => {
        changeContent('pageFour');//btnTop_Be
       });
       document.getElementById('con1B5').addEventListener('click', () => {
        changeContent('pageFive');//btnTop_Be
       });
  
}
else if (pageId === 'nextBtnpage_O2') { //nextBtnpage_A2
 content.innerHTML = ` 
 <style>
 #h_Con01o{
  
        height: 300px;
        width: 1000px;
        margin-top: 10px;
        margin-left:25px;
        border-radius: 20px;
        position: relative;
        right: 120px;
 }
 
 #hcon1B1{
  
  display: inline-block;
  height: 80px;
  width: 400px;
  padding-top:10px;
  margin-top: 15px;
 }

 #hcon1B2{
  
  display: inline-block;
  height: 80px;
  width: 120px;
  padding-top:10px;
  margin-left:10px;
 }

 #hcon1B3{
  
  display: inline-block;
        height: 80px;
        width: 400px;
        padding-top:10px;
        margin-left:10px;
 }

</style>
<div id="content">

<div class="container">

<div class="header">
<div class="headerLogo"></div>
<div class="headerMenu">
<button class="exit" id="exitBtn">UMALIS</button>
  <!-- <div class="headerMenu-1">Home</div>
  <div class="headerMenu-2">Portfolio</div>
  <div class="headerMenu-3">Contacts</div> -->
</div>
</div> <!-- endHeader -->
<!-- con1 -->
<div class="main">
<div class="mainImage_con">
<div class="box1">
<div id="btn_Con04">
<button  id="con1B1">a</button>
<button  id="con1B2">e</button>
<button  id="con1B3">i</button>
<button  id="con1B4">o</button>
<button  id="con1B5">u</button>
</div><!-- endbtn_Con04 -->

<div id="h_Con01o">
<h1  id="hcon1B1">o + to</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">oto</h1>

  <h1  id="hcon1B1">o + bra</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">obra</h1>

  <h1  id="hcon1B1">o + spital</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">ospital</h1>
</div><!-- endbtn_Con04 -->
</div><!-- endbox1 -->
</div><!-- endmainImage_con -->
</div><!-- endMain -->
<div class="footer">
  <button id="backBtn" >BUMALIK</button>

</div> <!-- endFooter -->

</div>
<!--     
<div class="container">
  <div class="text">Hello Screen!</div>
</div> -->

<div id="size"></div>
<div id="sizee"></div>
</div><!-- endContent -->
 `;
 
 document.getElementById('backBtn').addEventListener('click', () => {
     changeContent('pageFour');
     // changeContent('cat');
 });
 document.getElementById('exitBtn').addEventListener('click', () => {
     window.location.href = "abakadaPatinig.html";
     // changeContent('cat');
 });
 document.getElementById('con1B1').addEventListener('click', () => {
    changeContent('pageOne');//btnTop_Be
   });
   document.getElementById('con1B2').addEventListener('click', () => {
    changeContent('pageTwo');//btnTop_Be
   });
   document.getElementById('con1B3').addEventListener('click', () => {
    changeContent('pageThree');//btnTop_Be
   });
   document.getElementById('con1B4').addEventListener('click', () => {
    changeContent('pageFour');//btnTop_Be
   });
   document.getElementById('con1B5').addEventListener('click', () => {
    changeContent('pageFive');//btnTop_Be
   });
}
else if (pageId === 'nextBtnpage_O3') { //nextBtnpage_E3
 content.innerHTML = ` 
 <style>
 #h_Con01o{
  height: 300px;
  width: 750px;
  margin-top: 10px;
  margin-left:25px;
  border-radius: 20px;
 }
 
 #hcon1B1{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-top: 15px;
 }

 #hcon1B2{
  
  display: inline-block;
  height: 80px;
  width: 120px;
  padding-top:10px;
  margin-left:10px;
 }

 #hcon1B3{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-left:10px;
 }

</style>
<div id="content">

<div class="container">

<div class="header">
<div class="headerLogo"></div>
<div class="headerMenu">
<button class="exit" id="exitBtn">UMALIS</button>
  <!-- <div class="headerMenu-1">Home</div>
  <div class="headerMenu-2">Portfolio</div>
  <div class="headerMenu-3">Contacts</div> -->
</div>
</div> <!-- endHeader -->
<!-- con1 -->
<div class="main">
<div class="mainImage_con">
<div class="box1">
<div id="btn_Con04">
<button  id="con1B1">a</button>
<button  id="con1B2">e</button>
<button  id="con1B3">i</button>
<button  id="con1B4">o</button>
<button  id="con1B5">u</button>
</div><!-- endbtn_Con04 -->

<div id="h_Con01o">
<h1  id="hcon1B1">O + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>

  <h1  id="hcon1B1"># + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>

  <h1  id="hcon1B1"># + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>
</div><!-- endbtn_Con04 -->
</div><!-- endbox1 -->
</div><!-- endmainImage_con -->
</div><!-- endMain -->
<div class="footer">
  <button id="backBtn" >BUMALIK</button>
<button id="nextBtn" >TUMULOY</button>
</div> <!-- endFooter -->

</div>
<!--     
<div class="container">
  <div class="text">Hello Screen!</div>
</div> -->

<div id="size"></div>
<div id="sizee"></div>
</div><!-- endContent -->
 `;
 document.getElementById('nextBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_O4');
 });
 document.getElementById('backBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_O2');
     // changeContent('cat');
 });
 document.getElementById('exitBtn').addEventListener('click', () => {
     window.location.href = "flashcardChoices.html";
     // changeContent('cat');
 });
   document.getElementById('con1B1').addEventListener('click', () => {
    changeContent('pageOne');//btnTop_Be
   });
   document.getElementById('con1B2').addEventListener('click', () => {
    changeContent('pageTwo');//btnTop_Be
   });
   document.getElementById('con1B3').addEventListener('click', () => {
    changeContent('pageThree');//btnTop_Be
   });
   document.getElementById('con1B4').addEventListener('click', () => {
    changeContent('pageFour');//btnTop_Be
   });
   document.getElementById('con1B5').addEventListener('click', () => {
    changeContent('pageFive');//btnTop_Be
   });
}
else if (pageId === 'nextBtnpage_O4') { //nextBtnpage_E4
 content.innerHTML = ` 
 <style>
 #h_Con01o{
  height: 300px;
  width: 750px;
  margin-top: 10px;
  margin-left:25px;
  border-radius: 20px;
 }
 #hcon1B1{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-top: 15px;
 }

 #hcon1B2{
  
  display: inline-block;
  height: 80px;
  width: 120px;
  padding-top:10px;
  margin-left:10px;
 }

 #hcon1B3{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-left:10px;
 }

</style>
<div id="content">

<div class="container">

<div class="header">
<div class="headerLogo"></div>
<div class="headerMenu">
<button class="exit" id="exitBtn">UMALIS</button>
  <!-- <div class="headerMenu-1">Home</div>
  <div class="headerMenu-2">Portfolio</div>
  <div class="headerMenu-3">Contacts</div> -->
</div>
</div> <!-- endHeader -->
<!-- con1 -->
<div class="main">
<div class="mainImage_con">
<div class="box1">
<div id="btn_Con04">
<button  id="con1B1">a</button>
<button  id="con1B2">e</button>
<button  id="con1B3">i</button>
<button  id="con1B4">o</button>
<button  id="con1B5">u</button>
</div><!-- endbtn_Con04 -->

<div id="h_Con01o">
<h1  id="hcon1B1">O + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>

  <h1  id="hcon1B1"># + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>

  <h1  id="hcon1B1"># + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>
</div><!-- endbtn_Con04 -->
</div><!-- endbox1 -->
</div><!-- endmainImage_con -->
</div><!-- endMain -->
<div class="footer">
  <button id="backBtn" >BUMALIK</button>
<button id="nextBtn" >TUMULOY</button>
</div> <!-- endFooter -->
</div>
<!--     
<div class="container">
  <div class="text">Hello Screen!</div>
</div> -->

<div id="size"></div>
<div id="sizee"></div>
</div><!-- endContent -->
 `;
 document.getElementById('nextBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_O5');
 });
 document.getElementById('backBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_O3');
     // changeContent('cat');
 });
 document.getElementById('exitBtn').addEventListener('click', () => {
     window.location.href = "flashcardChoices.html";
     // changeContent('cat');
 });
   document.getElementById('con1B1').addEventListener('click', () => {
    changeContent('pageOne');//btnTop_Be
   });
   document.getElementById('con1B2').addEventListener('click', () => {
    changeContent('pageTwo');//btnTop_Be
   });
   document.getElementById('con1B3').addEventListener('click', () => {
    changeContent('pageThree');//btnTop_Be
   });
   document.getElementById('con1B4').addEventListener('click', () => {
    changeContent('pageFour');//btnTop_Be
   });
   document.getElementById('con1B5').addEventListener('click', () => {
    changeContent('pageFive');//btnTop_Be
   });
}
else if (pageId === 'nextBtnpage_O5') { //nextBtnpage_E5
 content.innerHTML = ` 
 <style>
 #h_Con01o{
  height: 300px;
  width: 750px;
  margin-top: 10px;
  margin-left:25px;
  border-radius: 20px;
 }
 #hcon1B1{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-top: 15px;
 }

 #hcon1B2{
  
  display: inline-block;
  height: 80px;
  width: 120px;
  padding-top:10px;
  margin-left:10px;
 }

 #hcon1B3{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-left:10px;
 }

</style>
<div id="content">

<div class="container">

<div class="header">
<div class="headerLogo"></div>
<div class="headerMenu">
<button class="exit" id="exitBtn">UMALIS</button>
  <!-- <div class="headerMenu-1">Home</div>
  <div class="headerMenu-2">Portfolio</div>
  <div class="headerMenu-3">Contacts</div> -->
</div>
</div> <!-- endHeader -->
<!-- con1 -->
<div class="main">
<div class="mainImage_con">
<div class="box1">
<div id="btn_Con04">
<button  id="con1B1">a</button>
<button  id="con1B2">e</button>
<button  id="con1B3">i</button>
<button  id="con1B4">o</button>
<button  id="con1B5">u</button>
</div><!-- endbtn_Con04 -->

<div id="h_Con01o">
<h1  id="hcon1B1">O + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>

  <h1  id="hcon1B1"># + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>

  <h1  id="hcon1B1"># + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>
</div><!-- endbtn_Con04 -->
</div><!-- endbox1 -->
</div><!-- endmainImage_con -->
</div><!-- endMain -->
<div class="footer">
  <button id="backBtn" >BUMALIK</button>
<button id="nextBtn" >TUMULOY</button>
</div> <!-- endFooter -->
</div>
<!--     
<div class="container">
  <div class="text">Hello Screen!</div>
</div> -->

<div id="size"></div>
<div id="sizee"></div>
</div><!-- endContent -->
 `;
 document.getElementById('nextBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_O6');
 });
 document.getElementById('backBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_O4');
     // changeContent('cat');
 });
 document.getElementById('exitBtn').addEventListener('click', () => {
     window.location.href = "flashcardChoices.html";
     // changeContent('cat');
 });
   document.getElementById('con1B1').addEventListener('click', () => {
    changeContent('pageOne');//btnTop_Be
   });
   document.getElementById('con1B2').addEventListener('click', () => {
    changeContent('pageTwo');//btnTop_Be
   });
   document.getElementById('con1B3').addEventListener('click', () => {
    changeContent('pageThree');//btnTop_Be
   });
   document.getElementById('con1B4').addEventListener('click', () => {
    changeContent('pageFour');//btnTop_Be
   });
   document.getElementById('con1B5').addEventListener('click', () => {
    changeContent('pageFive');//btnTop_Be
   });
}
else if (pageId === 'nextBtnpage_O6') { //nextBtnpage_A6
 content.innerHTML = ` 
 <style>
 #h_Con01o{
  height: 300px;
  width: 750px;
  margin-top: 10px;
  margin-left:25px;
  border-radius: 20px;
 }
 #hcon1B1{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-top: 15px;
 }

 #hcon1B2{
  
  display: inline-block;
  height: 80px;
  width: 120px;
  padding-top:10px;
  margin-left:10px;
 }

 #hcon1B3{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-left:10px;
 }

</style>
<div id="content">

<div class="container">

<div class="header">
<div class="headerLogo"></div>
<div class="headerMenu">
<button class="exit" id="exitBtn">UMALIS</button>
  <!-- <div class="headerMenu-1">Home</div>
  <div class="headerMenu-2">Portfolio</div>
  <div class="headerMenu-3">Contacts</div> -->
</div>
</div> <!-- endHeader -->
<!-- con1 -->
<div class="main">
<div class="mainImage_con">
<div class="box1">
<div id="btn_Con04">
<button  id="con1B1">a</button>
<button  id="con1B2">e</button>
<button  id="con1B3">i</button>
<button  id="con1B4">o</button>
<button  id="con1B5">u</button>
</div><!-- endbtn_Con04 -->

<div id="h_Con01o">
<h1  id="hcon1B1">O + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>

  <h1  id="hcon1B1"># + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>

  <h1  id="hcon1B1"># + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>
</div><!-- endbtn_Con04 -->
</div><!-- endbox1 -->
</div><!-- endmainImage_con -->
</div><!-- endMain -->
<div class="footer">
  <button id="backBtn" >BUMALIK</button>
<button id="nextBtn" >TUMULOY</button>
</div> <!-- endFooter -->
</div>
<!--     
<div class="container">
  <div class="text">Hello Screen!</div>
</div> -->

<div id="size"></div>
<div id="sizee"></div>
</div><!-- endContent -->
 `;
 document.getElementById('nextBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_O7');
 });
 document.getElementById('backBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_O5');
     // changeContent('cat');
 });
 document.getElementById('exitBtn').addEventListener('click', () => {
     window.location.href = "flashcardChoices.html";
     // changeContent('cat');
 });
   document.getElementById('con1B1').addEventListener('click', () => {
    changeContent('pageOne');//btnTop_Be
   });
   document.getElementById('con1B2').addEventListener('click', () => {
    changeContent('pageTwo');//btnTop_Be
   });
   document.getElementById('con1B3').addEventListener('click', () => {
    changeContent('pageThree');//btnTop_Be
   });
   document.getElementById('con1B4').addEventListener('click', () => {
    changeContent('pageFour');//btnTop_Be
   });
   document.getElementById('con1B5').addEventListener('click', () => {
    changeContent('pageFive');//btnTop_Be
   });
}
else if (pageId === 'nextBtnpage_O7') { //nextBtnpage_A7
 content.innerHTML = ` 
 <style>
 #h_Con01o{
  height: 300px;
  width: 750px;
  margin-top: 10px;
  margin-left:25px;
  border-radius: 20px;
 }
 #hcon1B1{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-top: 15px;
 }

 #hcon1B2{
  
  display: inline-block;
  height: 80px;
  width: 120px;
  padding-top:10px;
  margin-left:10px;
 }

 #hcon1B3{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-left:10px;
 }

</style>
<div id="content">

<div class="container">

<div class="header">
<div class="headerLogo"></div>
<div class="headerMenu">
<button class="exit" id="exitBtn">UMALIS</button>
  <!-- <div class="headerMenu-1">Home</div>
  <div class="headerMenu-2">Portfolio</div>
  <div class="headerMenu-3">Contacts</div> -->
</div>
</div> <!-- endHeader -->
<!-- con1 -->
<div class="main">
<div class="mainImage_con">
<div class="box1">
<div id="btn_Con04">
<button  id="con1B1">a</button>
<button  id="con1B2">e</button>
<button  id="con1B3">i</button>
<button  id="con1B4">o</button>
<button  id="con1B5">u</button>
</div><!-- endbtn_Con04 -->

<div id="h_Con01o">
<h1  id="hcon1B1">O + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>

  <h1  id="hcon1B1"># + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>

  <h1  id="hcon1B1"># + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>
</div><!-- endbtn_Con04 -->
</div><!-- endbox1 -->
</div><!-- endmainImage_con -->
</div><!-- endMain -->
<div class="footer">
  <button id="backBtn" >BUMALIK</button>
<button id="nextBtn" >TUMULOY</button>
</div> <!-- endFooter -->
</div>
<!--     
<div class="container">
  <div class="text">Hello Screen!</div>
</div> -->

<div id="size"></div>
<div id="sizee"></div>
</div><!-- endContent -->
 `;
 document.getElementById('nextBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_O8');
 });
 document.getElementById('backBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_O6');
     // changeContent('cat');
 });
 document.getElementById('exitBtn').addEventListener('click', () => {
     window.location.href = "flashcardChoices.html";
     // changeContent('cat');
 });
   document.getElementById('con1B1').addEventListener('click', () => {
    changeContent('pageOne');//btnTop_Be
   });
   document.getElementById('con1B2').addEventListener('click', () => {
    changeContent('pageTwo');//btnTop_Be
   });
   document.getElementById('con1B3').addEventListener('click', () => {
    changeContent('pageThree');//btnTop_Be
   });
   document.getElementById('con1B4').addEventListener('click', () => {
    changeContent('pageFour');//btnTop_Be
   });
   document.getElementById('con1B5').addEventListener('click', () => {
    changeContent('pageFive');//btnTop_Be
   });
}
else if (pageId === 'nextBtnpage_O8') { //nextBtnpage_A8
 content.innerHTML = ` 
 <style>
 #h_Con01o{
  height: 300px;
  width: 750px;
  margin-top: 10px;
  margin-left:25px;
  border-radius: 20px;
 }
 #hcon1B1{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-top: 15px;
 }

 #hcon1B2{
  
  display: inline-block;
  height: 80px;
  width: 120px;
  padding-top:10px;
  margin-left:10px;
 }

 #hcon1B3{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-left:10px;
 }

</style>
<div id="content">

<div class="container">

<div class="header">
<div class="headerLogo"></div>
<div class="headerMenu">
<button class="exit" id="exitBtn">UMALIS</button>
  <!-- <div class="headerMenu-1">Home</div>
  <div class="headerMenu-2">Portfolio</div>
  <div class="headerMenu-3">Contacts</div> -->
</div>
</div> <!-- endHeader -->
<!-- con1 -->
<div class="main">
<div class="mainImage_con">
<div class="box1">
<div id="btn_Con04">
<button  id="con1B1">a</button>
<button  id="con1B2">e</button>
<button  id="con1B3">i</button>
<button  id="con1B4">o</button>
<button  id="con1B5">u</button>
</div><!-- endbtn_Con04 -->

<div id="h_Con01o">
<h1  id="hcon1B1">O + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>

  <h1  id="hcon1B1"># + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>

  <h1  id="hcon1B1"># + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>
</div><!-- endbtn_Con04 -->
</div><!-- endbox1 -->
</div><!-- endmainImage_con -->
</div><!-- endMain -->
<div class="footer">
  <button id="backBtn" >BUMALIK</button>
<button id="nextBtn" >TUMULOY</button>
</div> <!-- endFooter -->
</div>
<!--     
<div class="container">
  <div class="text">Hello Screen!</div>
</div> -->

<div id="size"></div>
<div id="sizee"></div>
</div><!-- endContent -->
 `;
 document.getElementById('nextBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_O9');
 });
 document.getElementById('backBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_O7');
     // changeContent('cat');
 });
 document.getElementById('exitBtn').addEventListener('click', () => {
     window.location.href = "flashcardChoices.html";
     // changeContent('cat');
 });
   document.getElementById('con1B1').addEventListener('click', () => {
    changeContent('pageOne');//btnTop_Be
   });
   document.getElementById('con1B2').addEventListener('click', () => {
    changeContent('pageTwo');//btnTop_Be
   });
   document.getElementById('con1B3').addEventListener('click', () => {
    changeContent('pageThree');//btnTop_Be
   });
   document.getElementById('con1B4').addEventListener('click', () => {
    changeContent('pageFour');//btnTop_Be
   });
   document.getElementById('con1B5').addEventListener('click', () => {
    changeContent('pageFive');//btnTop_Be
   });
}
else if (pageId === 'nextBtnpage_O9') { //nextBtnpage_A9
 content.innerHTML = ` 
 <style>
 #h_Con01o{
  height: 300px;
  width: 750px;
  margin-top: 10px;
  margin-left:25px;
  border-radius: 20px;
 }
 #hcon1B1{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-top: 15px;
 }

 #hcon1B2{
  
  display: inline-block;
  height: 80px;
  width: 120px;
  padding-top:10px;
  margin-left:10px;
 }

 #hcon1B3{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-left:10px;
 }

</style>
<div id="content">

<div class="container">

<div class="header">
<div class="headerLogo"></div>
<div class="headerMenu">
<button class="exit" id="exitBtn">UMALIS</button>
  <!-- <div class="headerMenu-1">Home</div>
  <div class="headerMenu-2">Portfolio</div>
  <div class="headerMenu-3">Contacts</div> -->
</div>
</div> <!-- endHeader -->
<!-- con1 -->
<div class="main">
<div class="mainImage_con">
<div class="box1">
<div id="btn_Con04">
<button  id="con1B1">a</button>
<button  id="con1B2">e</button>
<button  id="con1B3">i</button>
<button  id="con1B4">o</button>
<button  id="con1B5">u</button>
</div><!-- endbtn_Con04 -->

<div id="h_Con01o">
<h1  id="hcon1B1">O + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>

  <h1  id="hcon1B1"># + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>

  <h1  id="hcon1B1"># + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>
</div><!-- endbtn_Con04 -->
</div><!-- endbox1 -->
</div><!-- endmainImage_con -->
</div><!-- endMain -->
<div class="footer">
  <button id="backBtn" >BUMALIK</button>
<button id="nextBtn" >TUMULOY</button>
</div> <!-- endFooter -->
</div>
<!--     
<div class="container">
  <div class="text">Hello Screen!</div>
</div> -->

<div id="size"></div>
<div id="sizee"></div>
</div><!-- endContent -->
 `;
 document.getElementById('nextBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_O10');
 });
 document.getElementById('backBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_O8');
     // changeContent('cat');
 });
 document.getElementById('exitBtn').addEventListener('click', () => {
     window.location.href = "flashcardChoices.html";
     // changeContent('cat');
 });
   document.getElementById('con1B1').addEventListener('click', () => {
    changeContent('pageOne');//btnTop_Be
   });
   document.getElementById('con1B2').addEventListener('click', () => {
    changeContent('pageTwo');//btnTop_Be
   });
   document.getElementById('con1B3').addEventListener('click', () => {
    changeContent('pageThree');//btnTop_Be
   });
   document.getElementById('con1B4').addEventListener('click', () => {
    changeContent('pageFour');//btnTop_Be
   });
   document.getElementById('con1B5').addEventListener('click', () => {
    changeContent('pageFive');//btnTop_Be
   });
}
else if (pageId === 'nextBtnpage_O10') { //nextBtnpage_A10
 content.innerHTML = ` 
 <style>
 #h_Con01o{
  height: 300px;
  width: 750px;
  margin-top: 10px;
  margin-left:25px;
  border-radius: 20px;
 }
 #hcon1B1{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-top: 15px;
 }

 #hcon1B2{
  
  display: inline-block;
  height: 80px;
  width: 120px;
  padding-top:10px;
  margin-left:10px;
 }

 #hcon1B3{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-left:10px;
 }

</style>
<div id="content">

<div class="container">

<div class="header">
<div class="headerLogo"></div>
<div class="headerMenu">
<button class="exit" id="exitBtn">UMALIS</button>
  <!-- <div class="headerMenu-1">Home</div>
  <div class="headerMenu-2">Portfolio</div>
  <div class="headerMenu-3">Contacts</div> -->
</div>
</div> <!-- endHeader -->
<!-- con1 -->
<div class="main">
<div class="mainImage_con">
<div class="box1">
<div id="btn_Con04">
<button  id="con1B1">a</button>
<button  id="con1B2">e</button>
<button  id="con1B3">i</button>
<button  id="con1B4">o</button>
<button  id="con1B5">u</button>
</div><!-- endbtn_Con04 -->

<div id="h_Con01o">
<h1  id="hcon1B1">O + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>
  <h1  id="hcon1B1"># + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>

  <h1  id="hcon1B1"># + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>
</div><!-- endbtn_Con04 -->
</div><!-- endbox1 -->
</div><!-- endmainImage_con -->
</div><!-- endMain -->
<div class="footer">
  <button id="backBtn" >BUMALIK</button>
<button id="nextBtn" >TUMULOY</button>
</div> <!-- endFooter -->
</div>
<!--     
<div class="container">
  <div class="text">Hello Screen!</div>
</div> -->

<div id="size"></div>
<div id="sizee"></div>
</div><!-- endContent -->
 `;
 document.getElementById('nextBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_O11');
 });
 document.getElementById('backBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_O9');
     // changeContent('cat');
 });
 document.getElementById('exitBtn').addEventListener('click', () => {
     window.location.href = "flashcardChoices.html";
     // changeContent('cat');
 });
   document.getElementById('con1B1').addEventListener('click', () => {
    changeContent('pageOne');//btnTop_Be
   });
   document.getElementById('con1B2').addEventListener('click', () => {
    changeContent('pageTwo');//btnTop_Be
   });
   document.getElementById('con1B3').addEventListener('click', () => {
    changeContent('pageThree');//btnTop_Be
   });
   document.getElementById('con1B4').addEventListener('click', () => {
    changeContent('pageFour');//btnTop_Be
   });
   document.getElementById('con1B5').addEventListener('click', () => {
    changeContent('pageFive');//btnTop_Be
   });
}
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
if (pageId === 'pageFive') { //pageFive,con1B5
    content.innerHTML = ` 
    <style>
    #h_Con01u{
      
      height: 300px;
      width: 1000px;
      margin-top: 10px;
      margin-left:25px;
      border-radius: 20px;
      position: relative;
      right: 120px;
     }
    
    #hcon1B1{
     
      display: inline-block;
      height: 80px;
      width: 400px;
      padding-top:10px;
      margin-top: 15px;
    }

    #hcon1B2{
     
     display: inline-block;
     height: 80px;
     width: 120px;
     padding-top:10px;
     margin-left:10px;
    }

    #hcon1B3{
    
      display: inline-block;
      height: 80px;
      width: 400px;
      padding-top:10px;
      margin-left:10px;
    }

  </style>
 <div id="content">

 <div class="container">
 
 <div class="header">
 <div class="headerLogo"></div>
 <div class="headerMenu">
 <button class="exit" id="exitBtn">UMALIS</button>
     <!-- <div class="headerMenu-1">Home</div>
     <div class="headerMenu-2">Portfolio</div>
     <div class="headerMenu-3">Contacts</div> -->
 </div>
 </div> <!-- endHeader -->
 <!-- con1 -->
 <div class="main">
 <div class="mainImage_con">
 <div class="box1">
 <div id="btn_Con05">
 <button  id="con1B1">a</button>
 <button  id="con1B2">e</button>
 <button  id="con1B3">i</button>
 <button  id="con1B4">o</button>
 <button  id="con1B5">u</button>
</div><!-- endbtn_Con05 -->

 <div id="h_Con01u">
 <h1  id="hcon1B1">u + lap</h1>
     <h1  id="hcon1B2">=</h1>
     <h1  id="hcon1B3">ulap</h1>

     <h1  id="hcon1B1">u + bas</h1>
     <h1  id="hcon1B2">=</h1>
     <h1  id="hcon1B3">ubas</h1>

     <h1  id="hcon1B1">u + sa</h1>
     <h1  id="hcon1B2">=</h1>
     <h1  id="hcon1B3">usa</h1>
 </div><!-- endbtn_Con05 -->
 </div><!-- endbox1 -->
 </div><!-- endmainImage_con -->
 </div><!-- endMain -->
 <div class="footer">
  <button id="backBtn" >BUMALIK</button>
 <button id="nextBtn" >TUMULOY</button>

 </div> <!-- endFooter -->
 
 </div>
 <!--     
 <div class="container">
     <div class="text">Hello Screen!</div>
 </div> -->
 
 <div id="size"></div>
 <div id="sizee"></div>
 </div><!-- endContent -->
    `;
    document.getElementById('nextBtn').addEventListener('click', () => {
        changeContent('nextBtnpage_U2');
    });
    document.getElementById('backBtn').addEventListener('click', () => {
        window.location.href = "abakadaPatinig.html";
        // changeContent('cat');
    });
    document.getElementById('exitBtn').addEventListener('click', () => {
        window.location.href = "abakadaPatinig.html";
        // changeContent('cat');
    });



       document.getElementById('con1B1').addEventListener('click', () => {
        changeContent('pageOne');//btnTop_Be
       });
       document.getElementById('con1B2').addEventListener('click', () => {
        changeContent('pageTwo');//btnTop_Be
       });
       document.getElementById('con1B3').addEventListener('click', () => {
        changeContent('pageThree');//btnTop_Be
       });
       document.getElementById('con1B4').addEventListener('click', () => {
        changeContent('pageFour');//btnTop_Be
       });
       document.getElementById('con1B5').addEventListener('click', () => {
        changeContent('pageFive');//btnTop_Be
       });
  
}
else if (pageId === 'nextBtnpage_U2') { //nextBtnpage_A2
 content.innerHTML = ` 
 <style>
 #h_Con01u{

        height: 300px;
        width: 1000px;
        margin-top: 10px;
        margin-left:25px;
        border-radius: 20px;
        position: relative;
        right: 120px;
 }
 
 #hcon1B1{
  
  display: inline-block;
        height: 80px;
        width: 400px;
        padding-top:10px;
        margin-top: 15px;
 }

 #hcon1B2{
  
  display: inline-block;
  height: 80px;
  width: 120px;
  padding-top:10px;
  margin-left:10px;
 }

 #hcon1B3{
  
  display: inline-block;
  height: 80px;
  width: 400px;
  padding-top:10px;
  margin-left:10px;
 }

</style>
<div id="content">

<div class="container">

<div class="header">
<div class="headerLogo"></div>
<div class="headerMenu">
<button class="exit" id="exitBtn">UMALIS</button>
  <!-- <div class="headerMenu-1">Home</div>
  <div class="headerMenu-2">Portfolio</div>
  <div class="headerMenu-3">Contacts</div> -->
</div>
</div> <!-- endHeader -->
<!-- con1 -->
<div class="main">
<div class="mainImage_con">
<div class="box1">
<div id="btn_Con05">
<button  id="con1B1">a</button>
<button  id="con1B2">e</button>
<button  id="con1B3">i</button>
<button  id="con1B4">o</button>
<button  id="con1B5">u</button>
</div><!-- endbtn_Con05 -->

<div id="h_Con01u">
<h1  id="hcon1B1">u + lan</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">ulan</h1>

  <h1  id="hcon1B1">u + nggoy</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">unggoy</h1>

  <h1  id="hcon1B1">u + lo</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">ulo</h1>
</div><!-- endbtn_Con05 -->
</div><!-- endbox1 -->
</div><!-- endmainImage_con -->
</div><!-- endMain -->
<div class="footer">
  <button id="backBtn" >BUMALIK</button>

</div> <!-- endFooter -->

</div>
<!--     
<div class="container">
  <div class="text">Hello Screen!</div>
</div> -->

<div id="size"></div>
<div id="sizee"></div>
</div><!-- endContent -->
 `;
//  document.getElementById('nextBtn').addEventListener('click', () => {
//      changeContent('nextBtnpage_U3');
//  });
 document.getElementById('backBtn').addEventListener('click', () => {
     changeContent('pageFive');
     // changeContent('cat');
 });
 document.getElementById('exitBtn').addEventListener('click', () => {
     window.location.href = "abakadaPatinig.html";
     // changeContent('cat');
 });



 document.getElementById('con1B1').addEventListener('click', () => {
    changeContent('pageOne');//btnTop_Be
   });
   document.getElementById('con1B2').addEventListener('click', () => {
    changeContent('pageTwo');//btnTop_Be
   });
   document.getElementById('con1B3').addEventListener('click', () => {
    changeContent('pageThree');//btnTop_Be
   });
   document.getElementById('con1B4').addEventListener('click', () => {
    changeContent('pageFour');//btnTop_Be
   });
   document.getElementById('con1B5').addEventListener('click', () => {
    changeContent('pageFive');//btnTop_Be
   });
}
else if (pageId === 'nextBtnpage_U3') { //nextBtnpage_E3
 content.innerHTML = ` 
 <style>
 #h_Con01u{
  height: 300px;
  width: 750px;
  margin-top: 10px;
  margin-left:25px;
  border-radius: 20px;
 }
 
 #hcon1B1{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-top: 15px;
 }

 #hcon1B2{
  
  display: inline-block;
  height: 80px;
  width: 120px;
  padding-top:10px;
  margin-left:10px;
 }

 #hcon1B3{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-left:10px;
 }

</style>
<div id="content">

<div class="container">

<div class="header">
<div class="headerLogo"></div>
<div class="headerMenu">
<button class="exit" id="exitBtn">UMALIS</button>
  <!-- <div class="headerMenu-1">Home</div>
  <div class="headerMenu-2">Portfolio</div>
  <div class="headerMenu-3">Contacts</div> -->
</div>
</div> <!-- endHeader -->
<!-- con1 -->
<div class="main">
<div class="mainImage_con">
<div class="box1">
<div id="btn_Con05">
<button  id="con1B1">a</button>
<button  id="con1B2">e</button>
<button  id="con1B3">i</button>
<button  id="con1B4">o</button>
<button  id="con1B5">u</button>
</div><!-- endbtn_Con05 -->

<div id="h_Con01u">
<h1  id="hcon1B1">u + so</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">uso</h1>

  <h1  id="hcon1B1">u + lan</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">ulan</h1>

  <h1  id="hcon1B1">u + sa</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">usa</h1>
</div><!-- endbtn_Con05 -->
</div><!-- endbox1 -->
</div><!-- endmainImage_con -->
</div><!-- endMain -->
<div class="footer">
  <button id="backBtn" >BUMALIK</button>
<button id="nextBtn" >TUMULOY</button>
</div> <!-- endFooter -->

</div>
<!--     
<div class="container">
  <div class="text">Hello Screen!</div>
</div> -->

<div id="size"></div>
<div id="sizee"></div>
</div><!-- endContent -->
 `;
 document.getElementById('nextBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_U4');
 });
 document.getElementById('backBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_U2');
     // changeContent('cat');
 });
 document.getElementById('exitBtn').addEventListener('click', () => {
     window.location.href = "flashcardChoices.html";
     // changeContent('cat');
 });
   document.getElementById('con1B1').addEventListener('click', () => {
    changeContent('pageOne');//btnTop_Be
   });
   document.getElementById('con1B2').addEventListener('click', () => {
    changeContent('pageTwo');//btnTop_Be
   });
   document.getElementById('con1B3').addEventListener('click', () => {
    changeContent('pageThree');//btnTop_Be
   });
   document.getElementById('con1B4').addEventListener('click', () => {
    changeContent('pageFour');//btnTop_Be
   });
   document.getElementById('con1B5').addEventListener('click', () => {
    changeContent('pageFive');//btnTop_Be
   });
}
else if (pageId === 'nextBtnpage_U4') { //nextBtnpage_E4
 content.innerHTML = ` 
 <style>
 #h_Con01u{
  height: 300px;
  width: 750px;
  margin-top: 10px;
  margin-left:25px;
  border-radius: 20px;
 }
 #hcon1B1{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-top: 15px;
 }

 #hcon1B2{
  
  display: inline-block;
  height: 80px;
  width: 120px;
  padding-top:10px;
  margin-left:10px;
 }

 #hcon1B3{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-left:10px;
 }

</style>
<div id="content">

<div class="container">

<div class="header">
<div class="headerLogo"></div>
<div class="headerMenu">
<button class="exit" id="exitBtn">UMALIS</button>
  <!-- <div class="headerMenu-1">Home</div>
  <div class="headerMenu-2">Portfolio</div>
  <div class="headerMenu-3">Contacts</div> -->
</div>
</div> <!-- endHeader -->
<!-- con1 -->
<div class="main">
<div class="mainImage_con">
<div class="box1">
<div id="btn_Con05">
<button  id="con1B1">a</button>
<button  id="con1B2">e</button>
<button  id="con1B3">i</button>
<button  id="con1B4">o</button>
<button  id="con1B5">u</button>
</div><!-- endbtn_Con05 -->

<div id="h_Con01u">
<h1  id="hcon1B1">u + wak</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">uwak</h1>

  <h1  id="hcon1B1">u + ubas</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">ubas</h1>

  <h1  id="hcon1B1">u + gat</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">ugat</h1>
</div><!-- endbtn_Con05 -->
</div><!-- endbox1 -->
</div><!-- endmainImage_con -->
</div><!-- endMain -->
<div class="footer">
  <button id="backBtn" >BUMALIK</button>
<button id="nextBtn" >TUMULOY</button>
</div> <!-- endFooter -->
</div>
<!--     
<div class="container">
  <div class="text">Hello Screen!</div>
</div> -->

<div id="size"></div>
<div id="sizee"></div>
</div><!-- endContent -->
 `;
 document.getElementById('nextBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_U5');
 });
 document.getElementById('backBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_U3');
     // changeContent('cat');
 });
 document.getElementById('exitBtn').addEventListener('click', () => {
     window.location.href = "flashcardChoices.html";
     // changeContent('cat');
 });
   document.getElementById('con1B1').addEventListener('click', () => {
    changeContent('pageOne');//btnTop_Be
   });
   document.getElementById('con1B2').addEventListener('click', () => {
    changeContent('pageTwo');//btnTop_Be
   });
   document.getElementById('con1B3').addEventListener('click', () => {
    changeContent('pageThree');//btnTop_Be
   });
   document.getElementById('con1B4').addEventListener('click', () => {
    changeContent('pageFour');//btnTop_Be
   });
   document.getElementById('con1B5').addEventListener('click', () => {
    changeContent('pageFive');//btnTop_Be
   });
}
else if (pageId === 'nextBtnpage_U5') { //nextBtnpage_E5
 content.innerHTML = ` 
 <style>
 #h_Con01u{
  height: 300px;
  width: 750px;
  margin-top: 10px;
  margin-left:25px;
  border-radius: 20px;
 }
 #hcon1B1{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-top: 15px;
 }

 #hcon1B2{
  
  display: inline-block;
  height: 80px;
  width: 120px;
  padding-top:10px;
  margin-left:10px;
 }

 #hcon1B3{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-left:10px;
 }

</style>
<div id="content">

<div class="container">

<div class="header">
<div class="headerLogo"></div>
<div class="headerMenu">
<button class="exit" id="exitBtn">UMALIS</button>
  <!-- <div class="headerMenu-1">Home</div>
  <div class="headerMenu-2">Portfolio</div>
  <div class="headerMenu-3">Contacts</div> -->
</div>
</div> <!-- endHeader -->
<!-- con1 -->
<div class="main">
<div class="mainImage_con">
<div class="box1">
<div id="btn_Con05">
<button  id="con1B1">a</button>
<button  id="con1B2">e</button>
<button  id="con1B3">i</button>
<button  id="con1B4">o</button>
<button  id="con1B5">u</button>
</div><!-- endbtn_Con05 -->

<div id="h_Con01u">
<h1  id="hcon1B1">u + be</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">ube</h1>

  <h1  id="hcon1B1">u + ling</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">uling</h1>

  <h1  id="hcon1B1">u + no</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">uno</h1>
</div><!-- endbtn_Con05 -->
</div><!-- endbox1 -->
</div><!-- endmainImage_con -->
</div><!-- endMain -->
<div class="footer">
  <button id="backBtn" >BUMALIK</button>
<button id="nextBtn" >TUMULOY</button>
</div> <!-- endFooter -->
</div>
<!--     
<div class="container">
  <div class="text">Hello Screen!</div>
</div> -->

<div id="size"></div>
<div id="sizee"></div>
</div><!-- endContent -->
 `;
 document.getElementById('nextBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_U6');
 });
 document.getElementById('backBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_U4');
     // changeContent('cat');
 });
 document.getElementById('exitBtn').addEventListener('click', () => {
     window.location.href = "flashcardChoices.html";
     // changeContent('cat');
 });
   document.getElementById('con1B1').addEventListener('click', () => {
    changeContent('pageOne');//btnTop_Be
   });
   document.getElementById('con1B2').addEventListener('click', () => {
    changeContent('pageTwo');//btnTop_Be
   });
   document.getElementById('con1B3').addEventListener('click', () => {
    changeContent('pageThree');//btnTop_Be
   });
   document.getElementById('con1B4').addEventListener('click', () => {
    changeContent('pageFour');//btnTop_Be
   });
   document.getElementById('con1B5').addEventListener('click', () => {
    changeContent('pageFive');//btnTop_Be
   });
}
else if (pageId === 'nextBtnpage_U6') { //nextBtnpage_A6
 content.innerHTML = ` 
 <style>
 #h_Con01u{
  height: 300px;
  width: 750px;
  margin-top: 10px;
  margin-left:25px;
  border-radius: 20px;
 }
 #hcon1B1{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-top: 15px;
 }

 #hcon1B2{
  
  display: inline-block;
  height: 80px;
  width: 120px;
  padding-top:10px;
  margin-left:10px;
 }

 #hcon1B3{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-left:10px;
 }

</style>
<div id="content">

<div class="container">

<div class="header">
<div class="headerLogo"></div>
<div class="headerMenu">
<button class="exit" id="exitBtn">UMALIS</button>
  <!-- <div class="headerMenu-1">Home</div>
  <div class="headerMenu-2">Portfolio</div>
  <div class="headerMenu-3">Contacts</div> -->
</div>
</div> <!-- endHeader -->
<!-- con1 -->
<div class="main">
<div class="mainImage_con">
<div class="box1">
<div id="btn_Con05">
<button  id="con1B1">a</button>
<button  id="con1B2">e</button>
<button  id="con1B3">i</button>
<button  id="con1B4">o</button>
<button  id="con1B5">u</button>
</div><!-- endbtn_Con05 -->

<div id="h_Con01u">
<h1  id="hcon1B1">u + tos</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">utos</h1>

  <h1  id="hcon1B1">u + ulit</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">ulit</h1>

  <h1  id="hcon1B1">u + tang</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">utang</h1>
</div><!-- endbtn_Con05 -->
</div><!-- endbox1 -->
</div><!-- endmainImage_con -->
</div><!-- endMain -->
<div class="footer">
  <button id="backBtn" >BUMALIK</button>
<button id="nextBtn" >TUMULOY</button>
</div> <!-- endFooter -->
</div>
<!--     
<div class="container">
  <div class="text">Hello Screen!</div>
</div> -->

<div id="size"></div>
<div id="sizee"></div>
</div><!-- endContent -->
 `;
 document.getElementById('nextBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_U7');
 });
 document.getElementById('backBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_U5');
     // changeContent('cat');
 });
 document.getElementById('exitBtn').addEventListener('click', () => {
     window.location.href = "flashcardChoices.html";
     // changeContent('cat');
 });
   document.getElementById('con1B1').addEventListener('click', () => {
    changeContent('pageOne');//btnTop_Be
   });
   document.getElementById('con1B2').addEventListener('click', () => {
    changeContent('pageTwo');//btnTop_Be
   });
   document.getElementById('con1B3').addEventListener('click', () => {
    changeContent('pageThree');//btnTop_Be
   });
   document.getElementById('con1B4').addEventListener('click', () => {
    changeContent('pageFour');//btnTop_Be
   });
   document.getElementById('con1B5').addEventListener('click', () => {
    changeContent('pageFive');//btnTop_Be
   });
}
else if (pageId === 'nextBtnpage_U7') { //nextBtnpage_A7
 content.innerHTML = ` 
 <style>
 #h_Con01u{
  height: 300px;
  width: 750px;
  margin-top: 10px;
  margin-left:25px;
  border-radius: 20px;
 }
 #hcon1B1{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-top: 15px;
 }

 #hcon1B2{
  
  display: inline-block;
  height: 80px;
  width: 120px;
  padding-top:10px;
  margin-left:10px;
 }

 #hcon1B3{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-left:10px;
 }

</style>
<div id="content">

<div class="container">

<div class="header">
<div class="headerLogo"></div>
<div class="headerMenu">
<button class="exit" id="exitBtn">UMALIS</button>
  <!-- <div class="headerMenu-1">Home</div>
  <div class="headerMenu-2">Portfolio</div>
  <div class="headerMenu-3">Contacts</div> -->
</div>
</div> <!-- endHeader -->
<!-- con1 -->
<div class="main">
<div class="mainImage_con">
<div class="box1">
<div id="btn_Con05">
<button  id="con1B1">a</button>
<button  id="con1B2">e</button>
<button  id="con1B3">i</button>
<button  id="con1B4">o</button>
<button  id="con1B5">u</button>
</div><!-- endbtn_Con05 -->

<div id="h_Con01u">
<h1  id="hcon1B1">u + kit</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">ukit</h1>

  <h1  id="hcon1B1">u + wi</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">uwi</h1>

  <h1  id="hcon1B1">u + wang</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">uwang</h1>
</div><!-- endbtn_Con05 -->
</div><!-- endbox1 -->
</div><!-- endmainImage_con -->
</div><!-- endMain -->
<div class="footer">
  <button id="backBtn" >BUMALIK</button>
<button id="nextBtn" >TUMULOY</button>
</div> <!-- endFooter -->
</div>
<!--     
<div class="container">
  <div class="text">Hello Screen!</div>
</div> -->

<div id="size"></div>
<div id="sizee"></div>
</div><!-- endContent -->
 `;
 document.getElementById('nextBtn').addEventListener('click', () => {
    //  changeContent('nextBtnpage_U8');
 });
 document.getElementById('backBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_U6');
     // changeContent('cat');
 });
 document.getElementById('exitBtn').addEventListener('click', () => {
     window.location.href = "flashcardChoices.html";
     // changeContent('cat');
 });
   document.getElementById('con1B1').addEventListener('click', () => {
    changeContent('pageOne');//btnTop_Be
   });
   document.getElementById('con1B2').addEventListener('click', () => {
    changeContent('pageTwo');//btnTop_Be
   });
   document.getElementById('con1B3').addEventListener('click', () => {
    changeContent('pageThree');//btnTop_Be
   });
   document.getElementById('con1B4').addEventListener('click', () => {
    changeContent('pageFour');//btnTop_Be
   });
   document.getElementById('con1B5').addEventListener('click', () => {
    changeContent('pageFive');//btnTop_Be
   });
}
else if (pageId === 'nextBtnpage_U8') { //nextBtnpage_A8
 content.innerHTML = ` 
 <style>
 #h_Con01u{
  height: 300px;
  width: 750px;
  margin-top: 10px;
  margin-left:25px;
  border-radius: 20px;
 }
 #hcon1B1{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-top: 15px;
 }

 #hcon1B2{
  
  display: inline-block;
  height: 80px;
  width: 120px;
  padding-top:10px;
  margin-left:10px;
 }

 #hcon1B3{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-left:10px;
 }

</style>
<div id="content">

<div class="container">

<div class="header">
<div class="headerLogo"></div>
<div class="headerMenu">
<button class="exit" id="exitBtn">UMALIS</button>
  <!-- <div class="headerMenu-1">Home</div>
  <div class="headerMenu-2">Portfolio</div>
  <div class="headerMenu-3">Contacts</div> -->
</div>
</div> <!-- endHeader -->
<!-- con1 -->
<div class="main">
<div class="mainImage_con">
<div class="box1">
<div id="btn_Con05">
<button  id="con1B1">a</button>
<button  id="con1B2">e</button>
<button  id="con1B3">i</button>
<button  id="con1B4">o</button>
<button  id="con1B5">u</button>
</div><!-- endbtn_Con05 -->

<div id="h_Con01u">
<h1  id="hcon1B1">U + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>

  <h1  id="hcon1B1"># + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>

  <h1  id="hcon1B1"># + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>
</div><!-- endbtn_Con05 -->
</div><!-- endbox1 -->
</div><!-- endmainImage_con -->
</div><!-- endMain -->
<div class="footer">
  <button id="backBtn" >BUMALIK</button>
<button id="nextBtn" >TUMULOY</button>
</div> <!-- endFooter -->
</div>
<!--     
<div class="container">
  <div class="text">Hello Screen!</div>
</div> -->

<div id="size"></div>
<div id="sizee"></div>
</div><!-- endContent -->
 `;
 document.getElementById('nextBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_U9');
 });
 document.getElementById('backBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_U7');
     // changeContent('cat');
 });
 document.getElementById('exitBtn').addEventListener('click', () => {
     window.location.href = "flashcardChoices.html";
     // changeContent('cat');
 });
   document.getElementById('con1B1').addEventListener('click', () => {
    changeContent('pageOne');//btnTop_Be
   });
   document.getElementById('con1B2').addEventListener('click', () => {
    changeContent('pageTwo');//btnTop_Be
   });
   document.getElementById('con1B3').addEventListener('click', () => {
    changeContent('pageThree');//btnTop_Be
   });
   document.getElementById('con1B4').addEventListener('click', () => {
    changeContent('pageFour');//btnTop_Be
   });
   document.getElementById('con1B5').addEventListener('click', () => {
    changeContent('pageFive');//btnTop_Be
   });
}
else if (pageId === 'nextBtnpage_U9') { //nextBtnpage_A9
 content.innerHTML = ` 
 <style>
 #h_Con01u{
  height: 300px;
  width: 750px;
  margin-top: 10px;
  margin-left:25px;
  border-radius: 20px;
 }
 #hcon1B1{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-top: 15px;
 }

 #hcon1B2{
  
  display: inline-block;
  height: 80px;
  width: 120px;
  padding-top:10px;
  margin-left:10px;
 }

 #hcon1B3{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-left:10px;
 }

</style>
<div id="content">

<div class="container">

<div class="header">
<div class="headerLogo"></div>
<div class="headerMenu">
<button class="exit" id="exitBtn">UMALIS</button>
  <!-- <div class="headerMenu-1">Home</div>
  <div class="headerMenu-2">Portfolio</div>
  <div class="headerMenu-3">Contacts</div> -->
</div>
</div> <!-- endHeader -->
<!-- con1 -->
<div class="main">
<div class="mainImage_con">
<div class="box1">
<div id="btn_Con05">
<button  id="con1B1">a</button>
<button  id="con1B2">e</button>
<button  id="con1B3">i</button>
<button  id="con1B4">o</button>
<button  id="con1B5">u</button>
</div><!-- endbtn_Con05 -->

<div id="h_Con01u">
<h1  id="hcon1B1">U + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>

  <h1  id="hcon1B1"># + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>

  <h1  id="hcon1B1"># + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>
</div><!-- endbtn_Con05 -->
</div><!-- endbox1 -->
</div><!-- endmainImage_con -->
</div><!-- endMain -->
<div class="footer">
  <button id="backBtn" >BUMALIK</button>
<button id="nextBtn" >TUMULOY</button>
</div> <!-- endFooter -->
</div>
<!--     
<div class="container">
  <div class="text">Hello Screen!</div>
</div> -->

<div id="size"></div>
<div id="sizee"></div>
</div><!-- endContent -->
 `;
 document.getElementById('nextBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_U10');
 });
 document.getElementById('backBtn').addEventListener('click', () => {
     changeContent('nextBtnpageU8');
     // changeContent('cat');
 });
 document.getElementById('exitBtn').addEventListener('click', () => {
     window.location.href = "flashcardChoices.html";
     // changeContent('cat');
 });
   document.getElementById('con1B1').addEventListener('click', () => {
    changeContent('pageOne');//btnTop_Be
   });
   document.getElementById('con1B2').addEventListener('click', () => {
    changeContent('pageTwo');//btnTop_Be
   });
   document.getElementById('con1B3').addEventListener('click', () => {
    changeContent('pageThree');//btnTop_Be
   });
   document.getElementById('con1B4').addEventListener('click', () => {
    changeContent('pageFour');//btnTop_Be
   });
   document.getElementById('con1B5').addEventListener('click', () => {
    changeContent('pageFive');//btnTop_Be
   });
}
else if (pageId === 'nextBtnpage_U10') { //nextBtnpage_A10
 content.innerHTML = ` 
 <style>
 #h_Con01u{
  height: 300px;
  width: 750px;
  margin-top: 10px;
  margin-left:25px;
  border-radius: 20px;
 }
 #hcon1B1{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-top: 15px;
 }

 #hcon1B2{
  
  display: inline-block;
  height: 80px;
  width: 120px;
  padding-top:10px;
  margin-left:10px;
 }

 #hcon1B3{
  
  display: inline-block;
  height: 80px;
  width: 220px;
  padding-top:10px;
  margin-left:10px;
 }

</style>
<div id="content">

<div class="container">

<div class="header">
<div class="headerLogo"></div>
<div class="headerMenu">
<button class="exit" id="exitBtn">UMALIS</button>
  <!-- <div class="headerMenu-1">Home</div>
  <div class="headerMenu-2">Portfolio</div>
  <div class="headerMenu-3">Contacts</div> -->
</div>
</div> <!-- endHeader -->
<!-- con1 -->
<div class="main">
<div class="mainImage_con">
<div class="box1">
<div id="btn_Con05">
<button  id="con1B1">a</button>
<button  id="con1B2">e</button>
<button  id="con1B3">i</button>
<button  id="con1B4">o</button>
<button  id="con1B5">u</button>
</div><!-- endbtn_Con05 -->

<div id="h_Con01u">
<h1  id="hcon1B1">U + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>

  <h1  id="hcon1B1"># + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>

  <h1  id="hcon1B1"># + #</h1>
  <h1  id="hcon1B2">=</h1>
  <h1  id="hcon1B3">#</h1>
</div><!-- endbtn_Con05 -->
</div><!-- endbox1 -->
</div><!-- endmainImage_con -->
</div><!-- endMain -->
<div class="footer">
  <button id="backBtn" >BUMALIK</button>
<button id="nextBtn" >TUMULOY</button>
</div> <!-- endFooter -->
</div>
<!--     
<div class="container">
  <div class="text">Hello Screen!</div>
</div> -->

<div id="size"></div>
<div id="sizee"></div>
</div><!-- endContent -->
 `;
 document.getElementById('nextBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_U11');
 });
 document.getElementById('backBtn').addEventListener('click', () => {
     changeContent('nextBtnpage_U9');
     // changeContent('cat');
 });
 document.getElementById('exitBtn').addEventListener('click', () => {
     window.location.href = "flashcardChoices.html";
     // changeContent('cat');
 });
   document.getElementById('con1B1').addEventListener('click', () => {
    changeContent('pageOne');//btnTop_Be
   });
   document.getElementById('con1B2').addEventListener('click', () => {
    changeContent('pageTwo');//btnTop_Be
   });
   document.getElementById('con1B3').addEventListener('click', () => {
    changeContent('pageThree');//btnTop_Be
   });
   document.getElementById('con1B4').addEventListener('click', () => {
    changeContent('pageFour');//btnTop_Be
   });
   document.getElementById('con1B5').addEventListener('click', () => {
    changeContent('pageFive');//btnTop_Be
   });
   }
   }
changeContent('pageOne');

