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
<div id="content">
<div class="container">

<!-- <div class="header">
<div class="headerLogo">Patrick</div>
<div class="headerMenu">
    <div class="headerMenu-1">Home</div>
    <div class="headerMenu-2">Portfolio</div>
    <div class="headerMenu-3">Contacts</div>
</div>
</div> endHeader -->

<div class="main">
<div class="mainBox1">
<div class="table1">
    <div class="number1">
      ONE
    </div>
<div class="con1">
   <h1>0 ÷ 1 =  0</h1>
   <h1>1 ÷ 1 =  1</h1>
   <h1>2 ÷ 1 =  2</h1>
   <h1>3 ÷ 1 =  3</h1>
   <h1>4 ÷ 1 =  4</h1>
   <h1>5 ÷ 1 =  5</h1>
   <h1>6 ÷ 1 =  6</h1>
   <h1>7 ÷ 1 =  7</h1>
   <h1>8 ÷ 1 =  8</h1>
   <h1>9 ÷ 1 =  9</h1>
   <h1>10 ÷ 1 = 10</h1>
   <h1>11 ÷ 1 = 11</h1>
</div>
</div>
    
</div>
<div class="mainBox2">
    <div class="table1">
        <div class="number2">
            TWO
          </div>
        <div class="con1">
        <h1>0 ÷ 2 =  0</h1>
        <h1>2 ÷ 2 =  1</h1>
        <h1>4 ÷ 2 =  2</h1>
        <h1>6 ÷ 2 =  3</h1>
        <h1>8 ÷ 2 =  4</h1>
        <h1>10 ÷ 2 =  5</h1>
        <h1>12 ÷ 2 =  6</h1>
        <h1>14 ÷ 2 =  7</h1>
        <h1>16 ÷ 2 =  8</h1>
        <h1>18 ÷ 2 =  9</h1>
        <h1>20 ÷ 2 = 10</h1>
        <h1>22 ÷ 2 = 11</h1>
    </div>
    </div>
</div>

<div class="mainBox3">
    <div class="table1">
        <div class="number3">
            THREE
          </div>
        <div class="con1">
        <h1>0 ÷ 3 =  0</h1>
        <h1>3 ÷ 3 =  1</h1>
        <h1>6 ÷ 3 =  2</h1>
        <h1>9 ÷ 3 =  3</h1>
        <h1>12 ÷ 3 =  4</h1>
        <h1>15 ÷ 3 =  5</h1>
        <h1>18 ÷ 3 =  6</h1>
        <h1>21 ÷ 3 =  7</h1>
        <h1>24 ÷ 3 =  8</h1>
        <h1>27 ÷ 3 =  9</h1>
        <h1>30 ÷ 3 = 10</h1>
        <h1>33 ÷ 3 = 11</h1>
    </div>
    </div>
</div>
<div class="mainBox4">
    <div class="table1">
        <div class="number4">
            FOUR
          </div>
        <div class="con1">
        <h1>0 ÷ 4 =  0</h1>
        <h1>4 ÷ 4 =  1</h1>
        <h1>8 ÷ 4 =  2</h1>
        <h1>12 ÷ 4 =  3</h1>
        <h1>16 ÷ 4 =  4</h1>
        <h1>20 ÷ 4 =  5</h1>
        <h1>24 ÷ 4 =  6</h1>
        <h1>28 ÷ 4 =  7</h1>
        <h1>32 ÷ 4 =  8</h1>
        <h1>36 ÷ 4 =  9</h1>
        <h1>40 ÷ 4 = 10</h1>
        <h1>44 ÷ 4 = 11</h1>
    </div>
    </div>
</div>
<!-- <div class="mainText">
     <div class="mainText-1">Hello</div>
    <div class="mainText-2">Im Patrick</div>
    <div class="mainText-3">A WebDev From</div>
    <div class="mainText-4">Mnl,Phl</div> 
</div> -->
</div><!-- endMain -->

<div class="footer">
<button class="footerBtn1" id="backBtn">BUMALIK</button>
<button class="footerBtn2" id="nextBtn">SUMUNOD</button>
<button class="footerBtn3" id="exitBtn">UMALIS</button>
</div> <!-- endFooter -->
</div>
<!--     
<div class="container">
    <div class="text">Hello Screen!</div>
</div> -->

</div>
       `;
       document.getElementById('nextBtn').addEventListener('click', () => {
           changeContent('pageTwo');
       });
       document.getElementById('backBtn').addEventListener('click', () => {
           window.location.href = "numbers.html";
           // changeContent('cat');
       });
       document.getElementById('exitBtn').addEventListener('click', () => {
           window.location.href = "numbers.html";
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

else if (pageId === 'pageTwo') { //pageOne,con1B1
    content.innerHTML = ` 
    <style>
    .number2{
        position: relative;
        left:35px;
        top: 20px;
        display: inline-block;
        padding-left: 85px;
        padding-bottom: 55px;
        border-radius: 15px;
        width: 250px;
        height: 50px;
        background-color: blue;
        color: white;
        font-weight: bolder;
        font-size: 50px;
        background-color: black;
      }
     
   </style>
<div class="content">
<div class="container">

<!-- <div class="header">
<div class="headerLogo">Patrick</div>
<div class="headerMenu">
 <div class="headerMenu-1">Home</div>
 <div class="headerMenu-2">Portfolio</div>
 <div class="headerMenu-3">Contacts</div>
</div>
</div> endHeader -->

<div class="main">
<div class="mainBox1">
<div class="table1">
 <div class="number1">
   FIVE
 </div>
 <div class="con1">
 <h1>0 ÷ 5 = 0</h1>
 <h1>5 ÷ 5 = 1</h1>
 <h1>10 ÷ 5 = 2</h1>
 <h1>15 ÷ 5 = 3</h1>
 <h1>20 ÷ 5 = 4</h1>
 <h1>25 ÷ 5 = 5</h1>
 <h1>30 ÷ 5 = 6</h1>
 <h1>35 ÷ 5 = 7</h1>
 <h1>40 ÷ 5 = 8</h1>
 <h1>45 ÷ 5 = 9</h1>
 <h1>50 ÷ 5 = 10</h1>
 <h1>55 ÷ 5 = 11</h1>
       </div>
</div>
 
</div>
<div class="mainBox2">
 <div class="table1">
     <div class="number2">
         SIX
       </div>
     <div class="con1">
    <h1>0 ÷ 6 = 0</h1>
    <h1>6 ÷ 6 = 1</h1>
    <h1>12 ÷ 6 = 2</h1>
    <h1>18 ÷ 6 = 3</h1>
    <h1>24 ÷ 6 = 4</h1>
    <h1>30 ÷ 6 = 5</h1>
    <h1>36 ÷ 6 = 6</h1>
    <h1>42 ÷ 6 = 7</h1>
    <h1>48 ÷ 6 = 8</h1>
    <h1>54 ÷ 6 = 9</h1>
    <h1>60 ÷ 6 = 10</h1>
    <h1>66 ÷ 6 = 11</h1>
 </div>
 </div>
</div>

<div class="mainBox3">
 <div class="table1">
     <div class="number3">
         SEVEN
       </div>
     <div class="con1">
     <h1>0 ÷ 7 = 0</h1>
     <h1>7 ÷ 7 = 1</h1>
     <h1>14 ÷ 7 = 2</h1>
     <h1>21 ÷ 7 = 3</h1>
     <h1>28 ÷ 7 = 4</h1>
     <h1>35 ÷ 7 = 5</h1>
     <h1>42 ÷ 7 = 6</h1>
     <h1>49 ÷ 7 = 7</h1>
     <h1>56 ÷ 7 = 8</h1>
     <h1>63 ÷ 7 = 9</h1>
     <h1>70 ÷ 7 = 10</h1>
     <h1>77 ÷ 7 = 11</h1>
 </div>
 </div>
</div>
<div class="mainBox4">
 <div class="table1">
     <div class="number4">
         EIGHT
       </div>
     <div class="con1">
     <h1>0 ÷ 8 = 0</h1>
     <h1>8 ÷ 8 = 1</h1>
     <h1>16 ÷ 8 = 2</h1>
     <h1>24 ÷ 8 = 3</h1>
     <h1>32 ÷ 8 = 4</h1>
     <h1>40 ÷ 8 = 5</h1>
     <h1>48 ÷ 8 = 6</h1>
     <h1>56 ÷ 8 = 7</h1>
     <h1>64 ÷ 8 = 8</h1>
     <h1>72 ÷ 8 = 9</h1>
     <h1>80 ÷ 8 = 10</h1>
     <h1>88 ÷ 8 = 11</h1>
 </div>
 </div>
</div>
<!-- <div class="mainText">
  <div class="mainText-1">Hello</div>
 <div class="mainText-2">Im Patrick</div>
 <div class="mainText-3">A WebDev From</div>
 <div class="mainText-4">Mnl,Phl</div> 
</div> -->
</div><!-- endMain -->

<div class="footer">
<button class="footerBtn1" id="backBtn">BUMALIK</button>
<button class="footerBtn2" id="nextBtn">SUMUNOD</button>
<button class="footerBtn3" id="exitBtn">UMALIS</button>
</div> <!-- endFooter -->
</div>
<!--     
<div class="container">
 <div class="text">Hello Screen!</div>
</div> -->


</div>
    `;
    document.getElementById('nextBtn').addEventListener('click', () => {
        changeContent('pageThree');
    });
    document.getElementById('backBtn').addEventListener('click', () => {
        changeContent('pageOne');
        // changeContent('cat');
    });
    document.getElementById('exitBtn').addEventListener('click', () => {
        window.location.href = "numbers.html";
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


else if (pageId === 'pageThree') { //pageOne,con1B1
    content.innerHTML = ` 
    <style>
    .number4{
        position: relative;
        left: 35px;
        top: 20px;
        display: inline-block;
        padding-left: 5px;
        padding-bottom: 55px;
        border-radius: 15px;
        width: 250px;
        height: 50px;
        background-color: blue;
        color: white;
        font-weight: bolder;
        font-size: 50px;
        background-color: black;
      }
      .number3{
        position: relative;
        left: 35px;
        top: 20px;
        display: inline-block;
        padding-left: 25px;
        padding-bottom: 55px;
        border-radius: 15px;
        width: 250px;
        height: 50px;
        background-color: blue;
        color: white;
        font-weight: bolder;
        font-size: 50px;
    background-color: black;
      }
      .number2{
        position: relative;
        left: 35px;
        top: 20px;
        display: inline-block;
        padding-left: 80px;
        padding-bottom: 55px;
        border-radius: 15px;
        width: 250px;
        height: 50px;
        background-color: blue;
        color: white;
        font-weight: bolder;
        font-size: 50px;
    background-color: black;
      }
   
   </style>
<div class="content">
<div class="container">

<!-- <div class="header">
<div class="headerLogo">Patrick</div>
<div class="headerMenu">
 <div class="headerMenu-1">Home</div>
 <div class="headerMenu-2">Portfolio</div>
 <div class="headerMenu-3">Contacts</div>
</div>
</div> endHeader -->

<div class="main">
<div class="mainBox1">
<div class="table1">
 <div class="number1">
   NINE
 </div>
 <div class="con1">
 <h1>0 ÷ 9 = 0</h1>
 <h1>9 ÷ 9 = 1</h1>
 <h1>18 ÷ 9 = 2</h1>
 <h1>27 ÷ 9 = 3</h1>
 <h1>36 ÷ 9 = 4</h1>
 <h1>45 ÷ 9 = 5</h1>
 <h1>54 ÷ 9 = 6</h1>
 <h1>63 ÷ 9 = 7</h1>
 <h1>72 ÷ 9 = 8</h1>
 <h1>81 ÷ 9 = 9</h1>
 <h1>90 ÷ 9 = 10</h1>
 <h1>99 ÷ 9 = 11</h1>
</div>
</div>
 
</div>
<div class="mainBox2">
 <div class="table1">
     <div class="number2">
         TEN
       </div>
     <div class="con1">
     <h1>0 ÷ 10 = 0</h1>
     <h1>10 ÷ 10 = 1</h1>
     <h1>20 ÷ 10 = 2</h1>
     <h1>30 ÷ 10 = 3</h1>
     <h1>40 ÷ 10 = 4</h1>
     <h1>50 ÷ 10 = 5</h1>
     <h1>60 ÷ 10 = 6</h1>
     <h1>70 ÷ 10 = 7</h1>
     <h1>80 ÷ 10 = 8</h1>
     <h1>90 ÷ 10 = 9</h1>
     <h1>100 ÷ 10 = 10</h1>
     <h1>110 ÷ 10 = 11</h1>
 </div>
 </div>
</div>

<div class="mainBox3">
 <div class="table1">
     <div class="number3">
         ELEVEN
       </div>
     <div class="con1">
     <h1>0 ÷ 11 = 0</h1>
     <h1>11 ÷ 11 = 1</h1>
     <h1>22 ÷ 11 = 2</h1>
     <h1>33 ÷ 11 = 3</h1>
     <h1>44 ÷ 11 = 4</h1>
     <h1>55 ÷ 11 = 5</h1>
     <h1>66 ÷ 11 = 6</h1>
     <h1>77 ÷ 11 = 7</h1>
     <h1>88 ÷ 11 = 8</h1>
     <h1>99 ÷ 11 = 9</h1>
     <h1>110 ÷ 11 = 10</h1>
     <h1>121 ÷ 11 = 11</h1>
 </div>
 </div>
</div>
<div class="mainBox4">
 <div class="table1">
     <div class="number4">
         TWELEVE
       </div>
     <div class="con1">
     <h1>0 ÷ 12 = 0</h1>
     <h1>12 ÷ 12 = 1</h1>
     <h1>24 ÷ 12 = 2</h1>
     <h1>36 ÷ 12 = 3</h1>
     <h1>48 ÷ 12 = 4</h1>
     <h1>60 ÷ 12 = 5</h1>
     <h1>72 ÷ 12 = 6</h1>
     <h1>84 ÷ 12 = 7</h1>
     <h1>96 ÷ 12 = 8</h1>
     <h1>108 ÷ 12 = 9</h1>
     <h1>120 ÷ 12 = 10</h1>
     <h1>132 ÷ 12 = 11</h1>
 </div>
 </div>
</div>
<!-- <div class="mainText">
  <div class="mainText-1">Hello</div>
 <div class="mainText-2">Im Patrick</div>
 <div class="mainText-3">A WebDev From</div>
 <div class="mainText-4">Mnl,Phl</div> 
</div> -->
</div><!-- endMain -->

<div class="footer">
<button class="footerBtn1" id="backBtn">BUMALIK</button>
<button class="footerBtn3" id="exitBtn">UMALIS</button>
</div> <!-- endFooter -->
</div>
<!--     
<div class="container">
 <div class="text">Hello Screen!</div>
</div> -->

</div>
    `;
    document.getElementById('backBtn').addEventListener('click', () => {
        changeContent('pageTwo');
        // changeContent('cat');
    });
    document.getElementById('exitBtn').addEventListener('click', () => {
        window.location.href = "numbers.html";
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



