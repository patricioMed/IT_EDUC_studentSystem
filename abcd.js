window.onresize = screen;
window.onload = screen;

// var audio = document.getElementById("sound");
// function playAudio() {
//  audio.play();
// }

// function pauseAudio() {
//  audio.pause();
// }

// function stopAudio() {
//  audio.pause();
//  audio.currentTime = 0;
// }

function screen(){
    myWidth = window.innerWidth;
    
    document.getElementById('size').innerHTML
    = "Width : " + myWidth + "px";

    myHeight = window.innerHeight;
    document.getElementById('sizee').innerHTML
    = "Height : " + myHeight + "px";
}

// Function to change the content of the container
function changeContent(pageId) {
    const content = document.getElementById('content');
   content.innerHTML = '';

   // Define the content for different "pages" within the container
   if (pageId === 'letterA') {
       content.innerHTML = `
       <body>
       <style>
       body{
        background-image: url("./pictures/Aa Aklat.png");
        background-size: contain;
        background-repeat: no-repeat;
        background-size: cover;
        background-position: center;
        object-fit: cover
      }
    
       .backButton{
        margin-top: 550px;
       }
       .nextButton{
        margin-top: 550px;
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
     
     <div class="main">
     <div class="mainImage">
     
         
     </div>
     <div class="mainText">
         <!-- <div class="mainText-1">Hello</div>
         <div class="mainText-2">Im Patrick</div>
         <div class="mainText-3">A WebDev From</div>
         <div class="mainText-4">Mnl,Phl</div> -->
     </div>
     </div>
     <!-- endMain -->
     
     <div class="footer">
     <button class="footerBtn1"  id="backBtn">BUMALIK</button>
     <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
       <!-- <button class="footerBtn3"  id="sound" >TUNOG</button> --> 
 </div>
     
     </div>
     </div>
    
       `; 
// Create the audio element
       var audio = new Audio('./Audio/firstBlood.mp3');
       document.getElementById('nextBtn').addEventListener('click', () => {
           changeContent('letterB');
       });
       document.getElementById('backBtn').addEventListener('click', () => {
           window.location.href = "optionsButtons.html";
           // changeContent('cat');
       });
       document.getElementById('exitBtn').addEventListener('click', () => {
           window.location.href = "optionsButtons.html";
           // changeContent('cat');
       });
       document.getElementById('sound').addEventListener('click', () => {
        audio.play();
        // changeContent('cat');
    });
    }
       

   
    else if (pageId === 'letterB') { //eyes
       content.innerHTML = `
       <body>
       <style>
       body{
        background-image: url("./pictures/Bb bola.png");
        background-size: contain;
        background-repeat: no-repeat;
        background-size: cover;
        background-position: center;
        object-fit: cover
      }
    
       .backButton{
        margin-top: 550px;
       }
       .nextButton{
        margin-top: 550px;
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

<div class="main">
<div class="mainImage">

    
</div>
<div class="mainText">
    <!-- <div class="mainText-1">Hello</div>
    <div class="mainText-2">Im Patrick</div>
    <div class="mainText-3">A WebDev From</div>
    <div class="mainText-4">Mnl,Phl</div> -->
</div>
</div>
<!-- endMain -->

<div class="footer">
<button class="footerBtn1"  id="backBtn">BUMALIK</button>
<button class="footerBtn2"  id="nextBtn">TUMULOY</button>
 <!-- <button class="footerBtn3"  id="sound" >TUNOG</button> -->
</div>

</div>
</div>

       `;
       var audio = new Audio('./Audio/monsterKill.mp3');
       document.getElementById('nextBtn').addEventListener('click', () => {
           changeContent('letterC');
       });
       document.getElementById('backBtn').addEventListener('click', () => {
           changeContent('letterA');
       });
       document.getElementById('exitBtn').addEventListener('click', () => {
        window.location.href = "optionsButtons.html";
        // changeContent('cat');
       });
       document.getElementById('sound').addEventListener('click', () => {
        audio.play();
        // changeContent('cat');
       });


   }

   else if (pageId === 'letterC') { //eyes
       content.innerHTML = `
       <div id="content"> <!--start--> 
       <style>
       body{
       background-image: url("./pictures/Cc cactus.png");
        background-size: cover; 
        background-position: center; 
        background-repeat: no-repeat;
        background-attachment: fixed;
      }
    
       .backButton{
        margin-top: 550px;
       }
       .nextButton{
        margin-top: 550px;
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

<div class="main">
<div class="mainImage">

    
</div>
<div class="mainText">
    <!-- <div class="mainText-1">Hello</div>
    <div class="mainText-2">Im Patrick</div>
    <div class="mainText-3">A WebDev From</div>
    <div class="mainText-4">Mnl,Phl</div> -->
</div>
</div>
<!-- endMain -->

<div class="footer">
    <button class="footerBtn1"  id="backBtn">BUMALIK</button>
    <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
     <!-- <button class="footerBtn3"  id="sound" >TUNOG</button> -->
</div> <!-- endFooter -->

</div>
</div>
       `;
      
       document.getElementById('nextBtn').addEventListener('click', () => {
           changeContent('letterD');
       });
       document.getElementById('backBtn').addEventListener('click', () => {
           changeContent('letterB');
       });
       document.getElementById('exitBtn').addEventListener('click', () => {
        window.location.href = "optionsButtons.html";
        // changeContent('cat');
    });
   }
   else if (pageId === 'letterD') { //eyes
       content.innerHTML = `
       <div id="content"> <!--start--> 
       <style>
       body{
       background-image: url("./pictures/Dd daga.png");
        background-size: cover; 
        background-position: center; 
        background-repeat: no-repeat;
        background-attachment: fixed;
      }
    
       .backButton{
        margin-top: 550px;
       }
       .nextButton{
        margin-top: 550px;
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

<div class="main">
<div class="mainImage">

    
</div>
<div class="mainText">
    <!-- <div class="mainText-1">Hello</div>
    <div class="mainText-2">Im Patrick</div>
    <div class="mainText-3">A WebDev From</div>
    <div class="mainText-4">Mnl,Phl</div> -->
</div>
</div>
<!-- endMain -->

<div class="footer">
    <button class="footerBtn1"  id="backBtn">BUMALIK</button>
    <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
     <!-- <button class="footerBtn3"  id="sound" >TUNOG</button> -->
</div> <!-- endFooter -->

</div>
</div>
       `;
       document.getElementById('nextBtn').addEventListener('click', () => {
           changeContent('letterE');
       });
       document.getElementById('backBtn').addEventListener('click', () => {
           changeContent('letterC');
       });
       document.getElementById('exitBtn').addEventListener('click', () => {
        window.location.href = "optionsButtons.html";
        // changeContent('cat');
    });
    }
       else if (pageId === 'letterE') { //eyes
        content.innerHTML = `
        <div id="content"> <!--start--> 
        <style>
        body{
        background-image: url("./pictures/Ee eroplano.png");
         background-size: cover; 
         background-position: center; 
         background-repeat: no-repeat;
         background-attachment: fixed;
       }
     
        .backButton{
         margin-top: 550px;
        }
        .nextButton{
         margin-top: 550px;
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
 
 <div class="main">
 <div class="mainImage">
 
     
 </div>
 <div class="mainText">
     <!-- <div class="mainText-1">Hello</div>
     <div class="mainText-2">Im Patrick</div>
     <div class="mainText-3">A WebDev From</div>
     <div class="mainText-4">Mnl,Phl</div> -->
 </div>
 </div>
 <!-- endMain -->
 
 <div class="footer">
     <button class="footerBtn1"  id="backBtn">BUMALIK</button>
     <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
      <!-- <button class="footerBtn3"  id="sound" >TUNOG</button> -->
 </div> <!-- endFooter -->
 
 </div>
 </div>
        `;
        document.getElementById('nextBtn').addEventListener('click', () => {
            changeContent('letterF');
        });
        document.getElementById('backBtn').addEventListener('click', () => {
            changeContent('letterD');
        });
        document.getElementById('exitBtn').addEventListener('click', () => {
            window.location.href = "optionsButtons.html";
            // changeContent('cat');
        });
   }
   else if (pageId === 'letterF') { //eyes
    content.innerHTML = `
    <div id="content"> <!--start--> 
    <style>
    body{
    background-image: url("./pictures/Ff fries.png");
     background-size: cover; 
     background-position: center; 
     background-repeat: no-repeat;
     background-attachment: fixed;
   }
 
    .backButton{
     margin-top: 550px;
    }
    .nextButton{
     margin-top: 550px;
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

<div class="main">
<div class="mainImage">

 
</div>
<div class="mainText">
 <!-- <div class="mainText-1">Hello</div>
 <div class="mainText-2">Im Patrick</div>
 <div class="mainText-3">A WebDev From</div>
 <div class="mainText-4">Mnl,Phl</div> -->
</div>
</div>
<!-- endMain -->

<div class="footer">
 <button class="footerBtn1"  id="backBtn">BUMALIK</button>
 <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
  <!-- <button class="footerBtn3"  id="sound" >TUNOG</button> -->
</div> <!-- endFooter -->

</div>
</div>
    `;
    document.getElementById('nextBtn').addEventListener('click', () => {
        changeContent('letterG');
    });
    document.getElementById('backBtn').addEventListener('click', () => {
        changeContent('letterE');
    });
    document.getElementById('exitBtn').addEventListener('click', () => {
        window.location.href = "optionsButtons.html";
        // changeContent('cat');
    });
}
else if (pageId === 'letterG') { //eyes
    content.innerHTML = `
    <div id="content"> <!--start--> 
    <style>
    body{
    background-image: url("./pictures/Gg gagamba.png");
     background-size: cover; 
     background-position: center; 
     background-repeat: no-repeat;
     background-attachment: fixed;
   }
 
    .backButton{
     margin-top: 550px;
    }
    .nextButton{
     margin-top: 550px;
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

<div class="main">
<div class="mainImage">

 
</div>
<div class="mainText">
 <!-- <div class="mainText-1">Hello</div>
 <div class="mainText-2">Im Patrick</div>
 <div class="mainText-3">A WebDev From</div>
 <div class="mainText-4">Mnl,Phl</div> -->
</div>
</div>
<!-- endMain -->

<div class="footer">
 <button class="footerBtn1"  id="backBtn">BUMALIK</button>
 <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
  <!-- <button class="footerBtn3"  id="sound" >TUNOG</button> -->
</div> <!-- endFooter -->

</div>
</div>
    `;
    document.getElementById('nextBtn').addEventListener('click', () => {
        changeContent('letterH');
    });
    document.getElementById('backBtn').addEventListener('click', () => {
        changeContent('letterF');
    });
    document.getElementById('exitBtn').addEventListener('click', () => {
        window.location.href = "optionsButtons.html";
        // changeContent('cat');
    });
}
else if (pageId === 'letterH') { //eyes
    content.innerHTML = `
    <div id="content"> <!--start--> 
    <style>
    body{
    background-image: url("./pictures/Hh hipon.png");
     background-size: cover; 
     background-position: center; 
     background-repeat: no-repeat;
     background-attachment: fixed;
   }
 
    .backButton{
     margin-top: 550px;
    }
    .nextButton{
     margin-top: 550px;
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

<div class="main">
<div class="mainImage">

 
</div>
<div class="mainText">
 <!-- <div class="mainText-1">Hello</div>
 <div class="mainText-2">Im Patrick</div>
 <div class="mainText-3">A WebDev From</div>
 <div class="mainText-4">Mnl,Phl</div> -->
</div>
</div>
<!-- endMain -->

<div class="footer">
 <button class="footerBtn1"  id="backBtn">BUMALIK</button>
 <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
  <!-- <button class="footerBtn3"  id="sound" >TUNOG</button> -->
</div> <!-- endFooter -->

</div>
</div>
    `;
    document.getElementById('nextBtn').addEventListener('click', () => {
        changeContent('letterI');
    });
    document.getElementById('backBtn').addEventListener('click', () => {
        changeContent('letterG');
    });
    document.getElementById('exitBtn').addEventListener('click', () => {
        window.location.href = "optionsButtons.html";
        // changeContent('cat');
    });
}
else if (pageId === 'letterI') { //eyes
    content.innerHTML = `
    <div id="content"> <!--start--> 
    <style>
    body{
    background-image: url("./pictures/Ii itlog.png");
     background-size: cover; 
     background-position: center; 
     background-repeat: no-repeat;
     background-attachment: fixed;
   }
 
    .backButton{
     margin-top: 550px;
    }
    .nextButton{
     margin-top: 550px;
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

<div class="main">
<div class="mainImage">

 
</div>
<div class="mainText">
 <!-- <div class="mainText-1">Hello</div>
 <div class="mainText-2">Im Patrick</div>
 <div class="mainText-3">A WebDev From</div>
 <div class="mainText-4">Mnl,Phl</div> -->
</div>
</div>
<!-- endMain -->

<div class="footer">
 <button class="footerBtn1"  id="backBtn">BUMALIK</button>
 <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
  <!-- <button class="footerBtn3"  id="sound" >TUNOG</button> -->
</div> <!-- endFooter -->

</div>
</div>
    `;
    document.getElementById('nextBtn').addEventListener('click', () => {
        changeContent('letterJ');
    });
    document.getElementById('backBtn').addEventListener('click', () => {
        changeContent('letterH');
    });
    document.getElementById('exitBtn').addEventListener('click', () => {
        window.location.href = "optionsButtons.html";
        // changeContent('cat');
    });
}
else if (pageId === 'letterJ') { //eyes
    content.innerHTML = `
    <div id="content"> <!--start--> 
    <style>
    body{
    background-image: url("./pictures/Jj jacket.png");
     background-size: cover; 
     background-position: center; 
     background-repeat: no-repeat;
     background-attachment: fixed;
   }
 
    .backButton{
     margin-top: 550px;
    }
    .nextButton{
     margin-top: 550px;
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

<div class="main">
<div class="mainImage">

 
</div>
<div class="mainText">
 <!-- <div class="mainText-1">Hello</div>
 <div class="mainText-2">Im Patrick</div>
 <div class="mainText-3">A WebDev From</div>
 <div class="mainText-4">Mnl,Phl</div> -->
</div>
</div>
<!-- endMain -->

<div class="footer">
 <button class="footerBtn1"  id="backBtn">BUMALIK</button>
 <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
  <!-- <button class="footerBtn3"  id="sound" >TUNOG</button> -->
</div> <!-- endFooter -->

</div>
</div>
    `;
    document.getElementById('nextBtn').addEventListener('click', () => {
        changeContent('letterK');
    });
    document.getElementById('backBtn').addEventListener('click', () => {
        changeContent('letterI');
    });
    document.getElementById('exitBtn').addEventListener('click', () => {
        window.location.href = "optionsButtons.html";
        // changeContent('cat');
    });
}
 else if (pageId === 'letterK') { //eyes
        content.innerHTML = `
        <div id="content"> <!--start--> 
        <style>
        body{
        background-image: url("./pictures/Kk kamay.png");
         background-size: cover; 
         background-position: center; 
         background-repeat: no-repeat;
         background-attachment: fixed;
       }
     
        .backButton{
         margin-top: 550px;
        }
        .nextButton{
         margin-top: 550px;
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
 
 <div class="main">
 <div class="mainImage">
 
     
 </div>
 <div class="mainText">
     <!-- <div class="mainText-1">Hello</div>
     <div class="mainText-2">Im Patrick</div>
     <div class="mainText-3">A WebDev From</div>
     <div class="mainText-4">Mnl,Phl</div> -->
 </div>
 </div>
 <!-- endMain -->
 
 <div class="footer">
     <button class="footerBtn1"  id="backBtn">BUMALIK</button>
     <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
      <!-- <button class="footerBtn3"  id="sound" >TUNOG</button> -->
 </div> <!-- endFooter -->
 
 </div>
 </div>
        `;
        document.getElementById('nextBtn').addEventListener('click', () => {
            changeContent('letterL');
        });
        document.getElementById('backBtn').addEventListener('click', () => {
            changeContent('letterJ');
        });
        document.getElementById('exitBtn').addEventListener('click', () => {
            window.location.href = "optionsButtons.html";
            // changeContent('cat');
        });
   }
   else if (pageId === 'letterL') { //eyes
    content.innerHTML = `
    <div id="content"> <!--start--> 
    <style>
    body{
    background-image: url("./pictures/Ll lapis.png");
     background-size: cover; 
     background-position: center; 
     background-repeat: no-repeat;
     background-attachment: fixed;
   }
 
    .backButton{
     margin-top: 550px;
    }
    .nextButton{
     margin-top: 550px;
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

<div class="main">
<div class="mainImage">

 
</div>
<div class="mainText">
 <!-- <div class="mainText-1">Hello</div>
 <div class="mainText-2">Im Patrick</div>
 <div class="mainText-3">A WebDev From</div>
 <div class="mainText-4">Mnl,Phl</div> -->
</div>
</div>
<!-- endMain -->

<div class="footer">
 <button class="footerBtn1"  id="backBtn">BUMALIK</button>
 <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
  <!-- <button class="footerBtn3"  id="sound" >TUNOG</button> -->
</div> <!-- endFooter -->

</div>
</div>
    `;
    document.getElementById('nextBtn').addEventListener('click', () => {
        changeContent('letterM');
    });
    document.getElementById('backBtn').addEventListener('click', () => {
        changeContent('letterK');
    });
    document.getElementById('exitBtn').addEventListener('click', () => {
        window.location.href = "optionsButtons.html";
        // changeContent('cat');
    });
}
else if (pageId === 'letterM') { //eyes
    content.innerHTML = `
    <div id="content"> <!--start--> 
    <style>
    body{
    background-image: url("./pictures/Mm manok.png");
     background-size: cover; 
     background-position: center; 
     background-repeat: no-repeat;
     background-attachment: fixed;
   }
 
    .backButton{
     margin-top: 550px;
    }
    .nextButton{
     margin-top: 550px;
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

<div class="main">
<div class="mainImage">

 
</div>
<div class="mainText">
 <!-- <div class="mainText-1">Hello</div>
 <div class="mainText-2">Im Patrick</div>
 <div class="mainText-3">A WebDev From</div>
 <div class="mainText-4">Mnl,Phl</div> -->
</div>
</div>
<!-- endMain -->

<div class="footer">
 <button class="footerBtn1"  id="backBtn">BUMALIK</button>
 <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
  <!-- <button class="footerBtn3"  id="sound" >TUNOG</button> -->
</div> <!-- endFooter -->

</div>
</div>
    `;
    document.getElementById('nextBtn').addEventListener('click', () => {
        changeContent('letterN');
    });
    document.getElementById('backBtn').addEventListener('click', () => {
        changeContent('letterL');
    });
    document.getElementById('exitBtn').addEventListener('click', () => {
        window.location.href = "optionsButtons.html";
        // changeContent('cat');
    });
}
else if (pageId === 'letterN') { 
    content.innerHTML = `
    <div id="content"> <!--start--> 
    <style>
    body{
    background-image: url("./pictures/Nn noo.png");
     background-size: cover; 
     background-position: center; 
     background-repeat: no-repeat;
     background-attachment: fixed;
   }
 
    .backButton{
     margin-top: 550px;
    }
    .nextButton{
     margin-top: 550px;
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

<div class="main">
<div class="mainImage">

 
</div>
<div class="mainText">
 <!-- <div class="mainText-1">Hello</div>
 <div class="mainText-2">Im Patrick</div>
 <div class="mainText-3">A WebDev From</div>
 <div class="mainText-4">Mnl,Phl</div> -->
</div>
</div>
<!-- endMain -->

<div class="footer">
 <button class="footerBtn1"  id="backBtn">BUMALIK</button>
 <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
  <!-- <button class="footerBtn3"  id="sound" >TUNOG</button> -->
</div> <!-- endFooter -->

</div>
</div>
    `;
    document.getElementById('nextBtn').addEventListener('click', () => {
        changeContent('letterO');
    });
    document.getElementById('backBtn').addEventListener('click', () => {
        changeContent('letterM');
    });
    document.getElementById('exitBtn').addEventListener('click', () => {
        window.location.href = "optionsButtons.html";
        // changeContent('cat');
    });
}
else if (pageId === 'letterO') { //eyes
    content.innerHTML = `
    <div id="content"> <!--start--> 
    <style>
    body{
    background-image: url("./pictures/Oo Okra.png");
     background-size: cover; 
     background-position: center; 
     background-repeat: no-repeat;
     background-attachment: fixed;
   }
 
    .backButton{
     margin-top: 550px;
    }
    .nextButton{
     margin-top: 550px;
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

<div class="main">
<div class="mainImage">

 
</div>
<div class="mainText">
 <!-- <div class="mainText-1">Hello</div>
 <div class="mainText-2">Im Patrick</div>
 <div class="mainText-3">A WebDev From</div>
 <div class="mainText-4">Mnl,Phl</div> -->
</div>
</div>
<!-- endMain -->

<div class="footer">
 <button class="footerBtn1"  id="backBtn">BUMALIK</button>
 <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
  <!-- <button class="footerBtn3"  id="sound" >TUNOG</button> -->
</div> <!-- endFooter -->

</div>
</div>
    `;
    document.getElementById('nextBtn').addEventListener('click', () => {
        changeContent('letterP');
    });
    document.getElementById('backBtn').addEventListener('click', () => {
        changeContent('letterN');
    });
    document.getElementById('exitBtn').addEventListener('click', () => {
        window.location.href = "optionsButtons.html";
        // changeContent('cat');
    });
}
else if (pageId === 'letterP') { //eyes
    content.innerHTML = `
    <div id="content"> <!--start--> 
    <style>
    body{
        background-image: url("./pictures/Pp Payong.png");
        background-size: contain;
        background-repeat: no-repeat;
        background-size: cover;
        background-position: center;
        object-fit: cover
      }
 
    .backButton{
     margin-top: 550px;
    }
    .nextButton{
     margin-top: 550px;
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

<div class="main">
<div class="mainImage">

 
</div>
<div class="mainText">
 <!-- <div class="mainText-1">Hello</div>
 <div class="mainText-2">Im Patrick</div>
 <div class="mainText-3">A WebDev From</div>
 <div class="mainText-4">Mnl,Phl</div> -->
</div>
</div>
<!-- endMain -->

<div class="footer">
 <button class="footerBtn1"  id="backBtn">BUMALIK</button>
 <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
  <!-- <button class="footerBtn3"  id="sound" >TUNOG</button> -->
</div> <!-- endFooter -->

</div>
</div>
    `;
    document.getElementById('nextBtn').addEventListener('click', () => {
        changeContent('letterQ');
    });
    document.getElementById('backBtn').addEventListener('click', () => {
        changeContent('letterO');
    });
    document.getElementById('exitBtn').addEventListener('click', () => {
        window.location.href = "optionsButtons.html";
        // changeContent('cat');
    });
}
else if (pageId === 'letterQ') { //eyes
    content.innerHTML = `
    <div id="content"> <!--start--> 
    <style>
    body{
        background-image: url("./pictures/Qq Quezon.png");
        background-size: contain;
        background-repeat: no-repeat;
        background-size: cover;
        background-position: center;
        object-fit: cover
      }
 
    .backButton{
     margin-top: 550px;
    }
    .nextButton{
     margin-top: 550px;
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

<div class="main">
<div class="mainImage">

 
</div>
<div class="mainText">
 <!-- <div class="mainText-1">Hello</div>
 <div class="mainText-2">Im Patrick</div>
 <div class="mainText-3">A WebDev From</div>
 <div class="mainText-4">Mnl,Phl</div> -->
</div>
</div>
<!-- endMain -->

<div class="footer">
 <button class="footerBtn1"  id="backBtn">BUMALIK</button>
 <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
  <!-- <button class="footerBtn3"  id="sound" >TUNOG</button> -->
</div> <!-- endFooter -->

</div>
</div>
    `;
    document.getElementById('nextBtn').addEventListener('click', () => {
        changeContent('letterR');
    });
    document.getElementById('backBtn').addEventListener('click', () => {
        changeContent('letterP');
    });
    document.getElementById('exitBtn').addEventListener('click', () => {
        window.location.href = "optionsButtons.html";
        // changeContent('cat');
    });
}
else if (pageId === 'letterR') { //eyes
    content.innerHTML = `
    <div id="content"> <!--start--> 
    <style>
    body{
        background-image: url("./pictures/Rr Regalo.png");
        background-size: contain;
        background-repeat: no-repeat;
        background-size: cover;
        background-position: center;
        object-fit: cover
      }
    .backButton{
     margin-top: 550px;
    }
    .nextButton{
     margin-top: 550px;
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

<div class="main">
<div class="mainImage">

 
</div>
<div class="mainText">
 <!-- <div class="mainText-1">Hello</div>
 <div class="mainText-2">Im Patrick</div>
 <div class="mainText-3">A WebDev From</div>
 <div class="mainText-4">Mnl,Phl</div> -->
</div>
</div>
<!-- endMain -->

<div class="footer">
 <button class="footerBtn1"  id="backBtn">BUMALIK</button>
 <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
  <!-- <button class="footerBtn3"  id="sound" >TUNOG</button> -->
</div> <!-- endFooter -->

</div>
</div>
    `;
    document.getElementById('nextBtn').addEventListener('click', () => {
        changeContent('letterS');
    });
    document.getElementById('backBtn').addEventListener('click', () => {
        changeContent('letterQ');
    });
    document.getElementById('exitBtn').addEventListener('click', () => {
        window.location.href = "optionsButtons.html";
        // changeContent('cat');
    });
}
else if (pageId === 'letterS') { //eyes
    content.innerHTML = `
    <div id="content"> <!--start--> 
    <style>
    body{
        background-image: url("./pictures/Ss Siko.png");
        background-size: contain;
        background-repeat: no-repeat;
        background-size: cover;
        background-position: center;
        object-fit: cover
      }
 
    .backButton{
     margin-top: 550px;
    }
    .nextButton{
     margin-top: 550px;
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

<div class="main">
<div class="mainImage">

 
</div>
<div class="mainText">
 <!-- <div class="mainText-1">Hello</div>
 <div class="mainText-2">Im Patrick</div>
 <div class="mainText-3">A WebDev From</div>
 <div class="mainText-4">Mnl,Phl</div> -->
</div>
</div>
<!-- endMain -->

<div class="footer">
 <button class="footerBtn1"  id="backBtn">BUMALIK</button>
 <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
  <!-- <button class="footerBtn3"  id="sound" >TUNOG</button> -->
</div> <!-- endFooter -->

</div>
</div>
    `;
    document.getElementById('nextBtn').addEventListener('click', () => {
        changeContent('letterT');
    });
    document.getElementById('backBtn').addEventListener('click', () => {
        changeContent('letterR');
    });
    document.getElementById('exitBtn').addEventListener('click', () => {
        window.location.href = "optionsButtons.html";
        // changeContent('cat');
    });
}
else if (pageId === 'letterT') { //eyes
    content.innerHTML = `
    <div id="content"> <!--start--> 
    <style>   
    body{
        background-image: url("./pictures/Tt Tigre.png");
        background-size: contain;
        background-repeat: no-repeat;
        background-size: cover;
        background-position: center;
        object-fit: cover
      }
 
    .backButton{
     margin-top: 550px;
    }
    .nextButton{
     margin-top: 550px;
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

<div class="main">
<div class="mainImage">

 
</div>
<div class="mainText">
 <!-- <div class="mainText-1">Hello</div>
 <div class="mainText-2">Im Patrick</div>
 <div class="mainText-3">A WebDev From</div>
 <div class="mainText-4">Mnl,Phl</div> -->
</div>
</div>
<!-- endMain -->

<div class="footer">
 <button class="footerBtn1"  id="backBtn">BUMALIK</button>
 <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
  <!-- <button class="footerBtn3"  id="sound" >TUNOG</button> -->
</div> <!-- endFooter -->

</div>
</div>
    `;
    document.getElementById('nextBtn').addEventListener('click', () => {
        changeContent('letterU');
    });
    document.getElementById('backBtn').addEventListener('click', () => {
        changeContent('letterS');
    });
    document.getElementById('exitBtn').addEventListener('click', () => {
        window.location.href = "optionsButtons.html";
        // changeContent('cat');
    });
}
else if (pageId === 'letterU') { //eyes
    content.innerHTML = `
    <div id="content"> <!--start--> 
    <style>
    body{
        background-image: url("./pictures/Uu Unggoy.png");
        background-size: contain;
        background-repeat: no-repeat;
        background-size: cover;
        background-position: center;
        object-fit: cover
      }
 
    .backButton{
     margin-top: 550px;
    }
    .nextButton{
     margin-top: 550px;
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

<div class="main">
<div class="mainImage">

 
</div>
<div class="mainText">
 <!-- <div class="mainText-1">Hello</div>
 <div class="mainText-2">Im Patrick</div>
 <div class="mainText-3">A WebDev From</div>
 <div class="mainText-4">Mnl,Phl</div> -->
</div>
</div>
<!-- endMain -->

<div class="footer">
 <button class="footerBtn1"  id="backBtn">BUMALIK</button>
 <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
  <!-- <button class="footerBtn3"  id="sound" >TUNOG</button> -->
</div> <!-- endFooter -->

</div>
</div>
    `;
    document.getElementById('nextBtn').addEventListener('click', () => {
        changeContent('letterV');
    });
    document.getElementById('backBtn').addEventListener('click', () => {
        changeContent('letterT');
    });
    document.getElementById('exitBtn').addEventListener('click', () => {
        window.location.href = "optionsButtons.html";
        // changeContent('cat');
    });
}
else if (pageId === 'letterV') { //eyes
    content.innerHTML = `
    <div id="content"> <!--start--> 
    <style>
    body{
    background-image: url("./pictures/Vv Vinta.png");
     background-size: cover; 
     background-position: center; 
     background-repeat: no-repeat;
     background-attachment: fixed;
   }
 
    .backButton{
     margin-top: 550px;
    }
    .nextButton{
     margin-top: 550px;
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

<div class="main">
<div class="mainImage">

 
</div>
<div class="mainText">
 <!-- <div class="mainText-1">Hello</div>
 <div class="mainText-2">Im Patrick</div>
 <div class="mainText-3">A WebDev From</div>
 <div class="mainText-4">Mnl,Phl</div> -->
</div>
</div>
<!-- endMain -->

<div class="footer">
 <button class="footerBtn1"  id="backBtn">BUMALIK</button>
 <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
  <!-- <button class="footerBtn3"  id="sound" >TUNOG</button> -->
</div> <!-- endFooter -->

</div>
</div>
    `;
    document.getElementById('nextBtn').addEventListener('click', () => {
        changeContent('letterW');
    });
    document.getElementById('backBtn').addEventListener('click', () => {
        changeContent('letterU');
    });
    document.getElementById('exitBtn').addEventListener('click', () => {
        window.location.href = "optionsButtons.html";
        // changeContent('cat');
    });
}
else if (pageId === 'letterW') { //eyes
    content.innerHTML = `
    <div id="content"> <!--start--> 
    <style>
    body{
        background-image: url("./pictures/Ww Walis.png");
         background-size: cover; 
         background-position: center; 
         background-repeat: no-repeat;
         background-attachment: fixed;
       }
 
    .backButton{
     margin-top: 550px;
    }
    .nextButton{
     margin-top: 550px;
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

<div class="main">
<div class="mainImage">

 
</div>
<div class="mainText">
 <!-- <div class="mainText-1">Hello</div>
 <div class="mainText-2">Im Patrick</div>
 <div class="mainText-3">A WebDev From</div>
 <div class="mainText-4">Mnl,Phl</div> -->
</div>
</div>
<!-- endMain -->

<div class="footer">
 <button class="footerBtn1"  id="backBtn">BUMALIK</button>
 <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
  <!-- <button class="footerBtn3"  id="sound" >TUNOG</button> -->
</div> <!-- endFooter -->

</div>
</div>
    `;
    document.getElementById('nextBtn').addEventListener('click', () => {
        changeContent('letterX');
    });
    document.getElementById('backBtn').addEventListener('click', () => {
        changeContent('letterV');
    });
    document.getElementById('exitBtn').addEventListener('click', () => {
        window.location.href = "optionsButtons.html";
        // changeContent('cat');
    });
}
else if (pageId === 'letterX') { //eyes
    content.innerHTML = `
    <div id="content"> <!--start--> 
    <style>
    body{
    background-image: url("./pictures/Xx Xylophone.png");
     background-size: cover; 
     background-position: center; 
     background-repeat: no-repeat;
     background-attachment: fixed;
   }
 
    .backButton{
     margin-top: 550px;
    }
    .nextButton{
     margin-top: 550px;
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

<div class="main">
<div class="mainImage">

 
</div>
<div class="mainText">
 <!-- <div class="mainText-1">Hello</div>
 <div class="mainText-2">Im Patrick</div>
 <div class="mainText-3">A WebDev From</div>
 <div class="mainText-4">Mnl,Phl</div> -->
</div>
</div>
<!-- endMain -->

<div class="footer">
 <button class="footerBtn1"  id="backBtn">BUMALIK</button>
 <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
  <!-- <button class="footerBtn3"  id="sound" >TUNOG</button> -->
</div> <!-- endFooter -->

</div>
</div>
    `;
    document.getElementById('nextBtn').addEventListener('click', () => {
        changeContent('letterY');
    });
    document.getElementById('backBtn').addEventListener('click', () => {
        changeContent('letterW');
    });
    document.getElementById('exitBtn').addEventListener('click', () => {
        window.location.href = "optionsButtons.html";
        // changeContent('cat');
    });
}
else if (pageId === 'letterY') { //eyes
    content.innerHTML = `
    <div id="content"> <!--start--> 
    <style>
    body{
    background-image: url("./pictures/Yy Yelo.png");
     background-size: cover; 
     background-position: center; 
     background-repeat: no-repeat;
     background-attachment: fixed;
   }
 
    .backButton{
     margin-top: 550px;
    }
    .nextButton{
     margin-top: 550px;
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

<div class="main">
<div class="mainImage">

 
</div>
<div class="mainText">
 <!-- <div class="mainText-1">Hello</div>
 <div class="mainText-2">Im Patrick</div>
 <div class="mainText-3">A WebDev From</div>
 <div class="mainText-4">Mnl,Phl</div> -->
</div>
</div>
<!-- endMain -->

<div class="footer">
 <button class="footerBtn1"  id="backBtn">BUMALIK</button>
 <button class="footerBtn2"  id="nextBtn">TUMULOY</button>
  <!-- <button class="footerBtn3"  id="sound" >TUNOG</button> -->
</div> <!-- endFooter -->

</div>
</div>
    `;
    
    document.getElementById('nextBtn').addEventListener('click', () => {
        changeContent('letterZ');
    });
    document.getElementById('backBtn').addEventListener('click', () => {
        changeContent('letterX');
    });
    document.getElementById('exitBtn').addEventListener('click', () => {
        window.location.href = "optionsButtons.html";
        // changeContent('cat');
    });
}
else if (pageId === 'letterZ') { //eyes
    content.innerHTML = `
    <div id="content"> <!--start--> 
    <style>
    body{
    background-image: url("./pictures/Zz Zebra.png");
     background-size: cover; 
     background-position: center; 
     background-repeat: no-repeat;
     background-attachment: fixed;
   }
 
    .backButton{
     margin-top: 550px;
    }
    .nextButton{
     margin-top: 550px;
    }
    .footer{
        margin-left: 20px;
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

<div class="main">
<div class="mainImage">

 
</div>
<div class="mainText">
 <!-- <div class="mainText-1">Hello</div>
 <div class="mainText-2">Im Patrick</div>
 <div class="mainText-3">A WebDev From</div>
 <div class="mainText-4">Mnl,Phl</div> -->
</div>
</div>
<!-- endMain -->

<div class="footer">
 <button class="footerBtn1"  id="backBtn">BUMALIK</button>
 <!-- <button class="footerBtn2"  id="nextBtn">TUMULOY</button> -->
  <!-- <button class="footerBtn3"  id="sound" >TUNOG</button> -->
</div> <!-- endFooter -->
</div>
</div>
    `;
    // document.getElementById('nextBtn').addEventListener('click', () => {
    //     changeContent('letterQ');
    // });
    document.getElementById('backBtn').addEventListener('click', () => {
        changeContent('letterY');
    });
    document.getElementById('exitBtn').addEventListener('click', () => {
        window.location.href = "optionsButtons.html";
        // changeContent('cat');
    });
}
//next function..........
 }
 
 // Initial page to display
 changeContent('letterA');
 // changeContent('page2');
 

 
 
 // // Function to change the content of the container
 // function changeContent(pageId) {
 //     const content = document.getElementById('content');
 
 //     // Clear the existing content
 //     content.innerHTML = '';
 
 //     // Define the content for different "pages" within the container
 //     if (pageId === 'lion') {
 //         content.innerHTML = `
 //         <div id="content"> <!--start-->
 //         <!-- <div id="content"> -->
 //   <h1 class="parts-text">Animals</h1>
 //   <button class="exitButton" type="button" id="exitBtn" name="name" value="Submit"></button>
 // <div class="mainContainer">
 // <!-- <div class="container1"> -->
 //       <img class="myImage" src="lion.png" alt="Original Image" >
 //       <!-- </div>  -->
 // </div>
 //   <div class="text">
 //       <div class="parts">
 //           <h1>Lion</h1>
 //   </div>
 // <div class="btns">
 //   <button class="backButton" type="button" id="backBtn" name="name" value="Submit" ></button>
 //   <button class="nextButton" type="button" id="nextBtn" name="name" value="Submit"></button>
 // </div>
 
 //   </div> <!--end-->
 //         `;
 //         content.style.backgroundColor = 'green';
 //         document.getElementById('nextBtn').addEventListener('click', () => {
 //             changeContent('page2');
 //         });
 
 //     }
 //      else if (pageId === 'page2') { //eyes
 //         content.innerHTML = `
 //         <div id="content"> <!--start-->
 
 //         <!-- <div id="content"> -->
 //   <h1 class="parts-text">Animals</h1>
 //   <button class="exitButton" type="button" id="exitBtn" name="name" value="Submit"></button>
 // <div class="mainContainer">
 // <!-- <div class="container1"> -->
 //       <img class="myImage" src="arms.png" alt="Original Image" >
 //       <!-- </div>  -->
 // </div>
 //   <div class="text">
 //       <div class="parts">
 //           <h1>Dragon</h1>
 //   </div>
 
 
 // <div class="btns">
 //   <button class="backButton" type="button" id="backBtn" name="name" value="Submit" ></button>
 //   <button class="nextButton" type="button" id="nextBtn" name="name" value="Submit"></button>
 // </div>
 
 //   </div> <!--end-->
 //         `;
 //         content.style.backgroundColor = 'red';
 //         document.getElementById('nextBtn').addEventListener('click', () => {
 //             changeContent('page3');
 //         });
 //         content.style.backgroundColor = 'green';
 //         document.getElementById('backBtn').addEventListener('click', () => {
 //             changeContent('page1');
 //         });
 //     }
 //     // else if (pageId === 'page3') { //eyes
 //     //     content.innerHTML = `
 //     //         <h1>Page 3</h1>
 //     //         <p>This is the content of Page 3.</p>
 //     //         <button id="gotoPage1">Go to Page 1</button>
 //     //     `;
 //     //     document.getElementById('gotoPage1').addEventListener('click', () => {
 //     //         changeContent('page1');
 //     //     });
 //     // }
 
 //     // You can add more "pages" and content changes as needed
 // }
 
 // // Initial page to display
 // changeContent('page1');
 // // changeContent('page2');
 




