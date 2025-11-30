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
   <h1>1 - 1 =  0</h1>
   <h1>2 - 1 =  1</h1>
   <h1>3 - 1 =  2</h1>
   <h1>4 - 1 =  3</h1>
   <h1>5 - 1 =  4</h1>
   <h1>6 - 1 =  5</h1>
   <h1>7 - 1 =  6</h1>
   <h1>8 - 1 =  7</h1>
   <h1>9 - 1 =  8</h1>
   <h1>10 - 1 =  9</h1>
   <h1>11 - 1 =  10</h1>
   <h1>12 - 1 = 11</h1>
</div>
</div>
    
</div>
<div class="mainBox2">
    <div class="table1">
        <div class="number2">
            TWO
          </div>
        <div class="con1">
       <h1>2 - 2 = 0</h1>
       <h1>3 - 2 = 1</h1>
       <h1>4 - 2 = 2</h1>
       <h1>5 - 2 = 3</h1>
       <h1>6 - 2 = 4</h1>
       <h1>7 - 2 = 5</h1>
       <h1>8 - 2 = 6</h1>
       <h1>9 - 2 = 7</h1>
       <h1>10 - 2 = 8</h1>
       <h1>11 - 2 = 9</h1>
       <h1>12 - 2 = 10</h1>
       <h1>13 - 2 = 11</h1>
    </div>
    </div>
</div>

<div class="mainBox3">
    <div class="table1">
        <div class="number3">
            THREE
          </div>
        <div class="con1">
        <h1>3 - 3 = 0</h1>
        <h1>4 - 3 = 1</h1>
        <h1>5 - 3 = 2</h1>
        <h1>6 - 3 = 3</h1>
        <h1>7 - 3 = 4</h1>
        <h1>8 - 3 = 5</h1>
        <h1>9 - 3 = 6</h1>
        <h1>10 - 3 = 7</h1>
        <h1>11 - 3 = 8</h1>
        <h1>12 - 3 = 9</h1>
        <h1>13 - 3 = 10</h1>
        <h1>14 - 3 = 11</h1>
    </div>
    </div>
</div>
<div class="mainBox4">
    <div class="table1">
        <div class="number4">
            FOUR
          </div>
        <div class="con1">
        <h1>4 - 4 = 0</h1>
        <h1>5 - 4 = 1</h1>
        <h1>6 - 4 = 2</h1>
        <h1>7 - 4 = 3</h1>
        <h1>8 - 4 = 4</h1>
        <h1>9 - 4 = 5</h1>
        <h1>10 - 4 = 6</h1>
        <h1>11 - 4 = 7</h1>
        <h1>12 - 4 = 8</h1>
        <h1>13 - 4 = 9</h1>
        <h1>14 - 4 = 10</h1>
        <h1>15 - 4 = 11</h1>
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
 <h1>5 - 5 = 0</h1>
 <h1>6 - 5 = 1</h1>
 <h1>7 - 5 = 2</h1>
 <h1>8 - 5 = 3</h1>
 <h1>9 - 5 = 4</h1>
 <h1>10 - 5 = 5</h1>
 <h1>11 - 5 = 6</h1>
 <h1>12 - 5 = 7</h1>
 <h1>13 - 5 = 8</h1>
 <h1>14 - 5 = 9</h1>
 <h1>15 - 5 = 10</h1>
 <h1>16 - 5 = 11</h1>
       </div>
</div>
 
</div>
<div class="mainBox2">
 <div class="table1">
     <div class="number2">
         SIX
       </div>
     <div class="con1">
    <h1>6 - 6 = 0</h1>
    <h1>7 - 6 = 1</h1>
    <h1>8 - 6 = 2</h1>
    <h1>9 - 6 = 3</h1>
    <h1>10 - 6 = 4</h1>
    <h1>11 - 6 = 5</h1>
    <h1>12 - 6 = 6</h1>
    <h1>13 - 6 = 7</h1>
    <h1>14 - 6 = 8</h1>
    <h1>15 - 6 = 9</h1>
    <h1>16 - 6 = 10</h1>
    <h1>17 - 6 = 11</h1>
 </div>
 </div>
</div>

<div class="mainBox3">
 <div class="table1">
     <div class="number3">
         SEVEN
       </div>
     <div class="con1">
     <h1>7 - 7 = 0</h1>
     <h1>8 - 7 = 1</h1>
     <h1>9 - 7 = 2</h1>
     <h1>10 - 7 = 3</h1>
     <h1>11 - 7 = 4</h1>
     <h1>12 - 7 = 5</h1>
     <h1>13 - 7 = 6</h1>
     <h1>14 - 7 = 7</h1>
     <h1>15 - 7 = 8</h1>
     <h1>16 - 7 = 9</h1>
     <h1>17 - 7 = 10</h1>
     <h1>18 - 7 = 11</h1>
 </div>
 </div>
</div>
<div class="mainBox4">
 <div class="table1">
     <div class="number4">
         EIGHT
       </div>
     <div class="con1">
     <h1>8 - 8 = 0</h1>
     <h1>9 - 8 = 1</h1>
     <h1>10 - 8 = 2</h1>
     <h1>11 - 8 = 3</h1>
     <h1>12 - 8 = 4</h1>
     <h1>13 - 8 = 5</h1>
     <h1>14 - 8 = 6</h1>
     <h1>15 - 8 = 7</h1>
     <h1>16 - 8 = 8</h1>
     <h1>17 - 8 = 9</h1>
     <h1>18 - 8 = 10</h1>
     <h1>19 - 8 = 11</h1>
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
 <h1>9 - 9 = 0</h1>
 <h1>10 - 9 = 1</h1>
 <h1>12 - 9 = 2</h1>
 <h1>12 - 9 = 3</h1>
 <h1>13 - 9 = 4</h1>
 <h1>14 - 9 = 5</h1>
 <h1>15 - 9 = 6</h1>
 <h1>16 - 9 = 7</h1>
 <h1>17 - 9 = 8</h1>
 <h1>18 - 9 = 9</h1>
 <h1>19 - 9 = 10</h1>
 <h1>20 - 9 = 11</h1>
</div>
</div>
 
</div>
<div class="mainBox2">
 <div class="table1">
     <div class="number2">
         TEN
       </div>
     <div class="con1">
     <h1>10 - 10 = 0</h1>
     <h1>11 - 10 = 1</h1>
     <h1>12 - 10 = 2</h1>
     <h1>13 - 10 = 3</h1>
     <h1>14 - 10 = 4</h1>
     <h1>15 - 10 = 5</h1>
     <h1>16 - 10 = 6</h1>
     <h1>17 - 10 = 7</h1>
     <h1>18 - 10 = 8</h1>
     <h1>19 - 10 = 9</h1>
     <h1>20 - 10 = 10</h1>
     <h1>21 - 10 = 11</h1>
 </div>
 </div>
</div>

<div class="mainBox3">
 <div class="table1">
     <div class="number3">
         ELEVEN
       </div>
     <div class="con1">
     <h1>11 - 11 = 0</h1>
     <h1>12 - 11 = 1</h1>
     <h1>13 - 11 = 2</h1>
     <h1>14 - 11 = 3</h1>
     <h1>15 - 11 = 4</h1>
     <h1>16 - 11 = 5</h1>
     <h1>17 - 11 = 6</h1>
     <h1>18 - 11 = 7</h1>
     <h1>19 - 11 = 8</h1>
     <h1>20 - 11 = 9</h1>
     <h1>21 - 11 = 10</h1>
     <h1>22 - 11 = 11</h1>
 </div>
 </div>
</div>
<div class="mainBox4">
 <div class="table1">
     <div class="number4">
         TWELEVE
       </div>
     <div class="con1">
     <h1>12 - 12 = 0</h1>
     <h1>13 - 12 = 1</h1>
     <h1>14 - 12 = 2</h1>
     <h1>15 - 12 = 3</h1>
     <h1>16 - 12 = 4</h1>
     <h1>17 - 12 = 5</h1>
     <h1>18 - 12 = 6</h1>
     <h1>19 - 12 = 7</h1>
     <h1>20 - 12 = 8</h1>
     <h1>21 - 12 = 9</h1>
     <h1>22 - 12 = 10</h1>
     <h1>23 - 12 = 11</h1>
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



