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
   <h1>1 +   1 =  2</h1>
   <h1>1 + 2 =  3</h1>
   <h1>1 + 3 =  4</h1>
   <h1>1 + 4 =  5</h1>
   <h1>1 + 5 =  6</h1>
   <h1>1 + 6 =  7</h1>
   <h1>1 + 7 =  8</h1>
   <h1>1 + 8 =  9</h1>
   <h1>1 + 9 =  10</h1>
   <h1>1 + 1 =  11</h1>
   <h1>1 + 1 =  12</h1>
   <h1>1 + 12 = 13</h1>
</div>
</div>
    
</div>
<div class="mainBox2">
    <div class="table1">
        <div class="number2">
            TWO
          </div>
        <div class="con1">
       <h1>2 + 1 = 2</h1>
       <h1>2 + 2 = 4</h1>
       <h1>2 + 3 = 5</h1>
       <h1>2 + 4 = 6</h1>
       <h1>2 + 5 = 7</h1>
       <h1>2 + 6 = 8</h1>
       <h1>2 + 7 = 9</h1>
       <h1>2 + 8 = 10</h1>
       <h1>2 + 9 = 11</h1>
       <h1>2 + 10 = 12</h1>
       <h1>2 + 11 = 13</h1>
       <h1>2 + 12 = 14</h1>
    </div>
    </div>
</div>

<div class="mainBox3">
    <div class="table1">
        <div class="number3">
            THREE
          </div>
        <div class="con1">
       <h1>3 + 1 = 4</h1>
       <h1>3 + 2 = 5</h1>
       <h1>3 + 3 = 6</h1>
       <h1>3 + 4 = 7</h1>
       <h1>3 + 5 = 8</h1>
       <h1>3 + 6 = 9</h1>
       <h1>3 + 7 = 10</h1>
       <h1>3 + 8 = 11</h1>
       <h1>3 + 9 = 12</h1>
       <h1>3 + 10 = 13</h1>
       <h1>3 + 11 = 14</h1>
       <h1>3 + 12 = 15</h1>
    </div>
    </div>
</div>
<div class="mainBox4">
    <div class="table1">
        <div class="number4">
            FOUR
          </div>
        <div class="con1">
       <h1>4 + 1 = 5</h1>
       <h1>4 + 2 = 6</h1>
       <h1>4 + 3 = 7</h1>
       <h1>4 + 4 = 8</h1>
       <h1>4 + 5 = 9</h1>
       <h1>4 + 6 = 10</h1>
       <h1>4 + 7 = 11</h1>
       <h1>4 + 8 = 12</h1>
       <h1>4 + 9 = 13</h1>
       <h1>4 + 10 = 14</h1>
       <h1>4 + 11 = 15</h1>
       <h1>4 + 12 = 16</h1>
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
        background-color:black;
        color: white;
        font-weight: bolder;
        font-size: 50px;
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
<h1>5 + 1 =  6</h1>
<h1>5 + 2 =  7</h1>
<h1>5 + 3 =  8</h1>
<h1>5 + 4 =  9</h1>
<h1>5 + 5 =  10</h1>
<h1>5 + 6 =  11</h1>
<h1>5 + 7 =  12</h1>
<h1>5 + 8 =  13</h1>
<h1>5 + 9 =  14</h1>
<h1>5 + 1 =  15</h1>
<h1>5 + 1 =  16</h1>
<h1>5 + 12 = 17</h1>
</div>
</div>
 
</div>
<div class="mainBox2">
 <div class="table1">
     <div class="number2">
         SIX
       </div>
     <div class="con1">
    <h1>6 + 1 = 7</h1>
    <h1>6 + 2 = 8</h1>
    <h1>6 + 3 = 9</h1>
    <h1>6 + 4 = 10</h1>
    <h1>6 + 5 = 11</h1>
    <h1>6 + 6 = 12</h1>
    <h1>6 + 7 = 13</h1>
    <h1>6 + 8 = 14</h1>
    <h1>6 + 9 = 15</h1>
    <h1>6 + 10 = 16</h1>
    <h1>6 + 11 = 17</h1>
    <h1>6 + 12 = 18</h1>
 </div>
 </div>
</div>

<div class="mainBox3">
 <div class="table1">
     <div class="number3">
         SEVEN
       </div>
     <div class="con1">
    <h1>7 + 1 = 8</h1>
    <h1>7 + 2 = 9</h1>
    <h1>7 + 3 = 10</h1>
    <h1>7 + 4 = 11</h1>
    <h1>7 + 5 = 12</h1>
    <h1>7 + 6 = 13</h1>
    <h1>7 + 7 = 14</h1>
    <h1>7 + 8 = 15</h1>
    <h1>7 + 9 = 16</h1>
    <h1>7 + 10 = 17</h1>
    <h1>7 + 11 = 18</h1>
    <h1>7 + 12 = 19</h1>
 </div>
 </div>
</div>
<div class="mainBox4">
 <div class="table1">
     <div class="number4">
         EIGHT
       </div>
     <div class="con1">
    <h1>8 + 1 = 9</h1>
    <h1>8 + 2 = 10</h1>
    <h1>8 + 3 = 11</h1>
    <h1>8 + 4 = 12</h1>
    <h1>8 + 5 = 13</h1>
    <h1>8 + 6 = 14</h1>
    <h1>8 + 7 = 15</h1>
    <h1>8 + 8 = 16</h1>
    <h1>8 + 9 = 17</h1>
    <h1>8 + 10 = 18</h1>
    <h1>8 + 11 = 19</h1>
    <h1>8 + 12 = 20</h1>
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
        background-color:black;
        color: white;
        font-weight: bolder;
        font-size: 50px;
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
        background-color:black;
        color: white;
        font-weight: bolder;
        font-size: 50px;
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
        background-color:black;
        color: white;
        font-weight: bolder;
        font-size: 50px;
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
<h1>9 + 1 =  10</h1>
<h1>9 + 2 =  11</h1>
<h1>9 + 3 =  12</h1>
<h1>9 + 4 =  13</h1>
<h1>9 + 5 =  14</h1>
<h1>9 + 6 =  15</h1>
<h1>9 + 7 =  16</h1>
<h1>9 + 8 =  17</h1>
<h1>9 + 9 =  18</h1>
<h1>9 + 10 = 19</h1>
<h1>9 + 11 = 20</h1>
<h1>9 + 12 = 21</h1>
</div>
</div>
 
</div>
<div class="mainBox2">
 <div class="table1">
     <div class="number2">
         TEN
       </div>
     <div class="con1">
    <h1>10 + 1 = 11</h1>
    <h1>10 + 2 = 12</h1>
    <h1>10 + 3 = 13</h1>
    <h1>10 + 4 = 14</h1>
    <h1>10 + 5 = 15</h1>
    <h1>10 + 6 = 16</h1>
    <h1>10 + 7 = 17</h1>
    <h1>10 + 8 = 18</h1>
    <h1>10 + 9 = 19</h1>
    <h1>10 + 10 = 20</h1>
    <h1>10 + 11 = 21</h1>
    <h1>10 + 12 = 22</h1>
 </div>
 </div>
</div>

<div class="mainBox3">
 <div class="table1">
     <div class="number3">
         ELEVEN
       </div>
     <div class="con1">
    <h1>11 + 1 = 12</h1>
    <h1>11 + 2 = 13</h1>
    <h1>11 + 3 = 14</h1>
    <h1>11 + 4 = 15</h1>
    <h1>11 + 5 = 16</h1>
    <h1>11 + 6 = 17</h1>
    <h1>11 + 7 = 18</h1>
    <h1>11 + 8 = 19</h1>
    <h1>11 + 9 = 20</h1>
    <h1>11 + 10 = 21</h1>
    <h1>11 + 11 = 22</h1>
    <h1>11 + 12 = 23</h1>
 </div>
 </div>
</div>
<div class="mainBox4">
 <div class="table1">
     <div class="number4">
         TWELEVE
       </div>
     <div class="con1">
    <h1>12 + 1 = 13</h1>
    <h1>12 + 2 = 14</h1>
    <h1>12 + 3 = 15</h1>
    <h1>12 + 4 = 16</h1>
    <h1>12 + 5 = 17</h1>
    <h1>12 + 6 = 18</h1>
    <h1>12 + 7 = 19</h1>
    <h1>12 + 8 = 20</h1>
    <h1>12 + 9 = 21</h1>
    <h1>12 + 10 = 22</h1>
    <h1>12 + 11 = 23</h1>
    <h1>12 + 12 = 24</h1>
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



