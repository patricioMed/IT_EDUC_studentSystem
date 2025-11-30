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
   <h1>1 x   1 =  1</h1>
   <h1>1 x 2 =  2</h1>
   <h1>1 x 3 =  3</h1>
   <h1>1 x 4 =  4</h1>
   <h1>1 x 5 =  5</h1>
   <h1>1 x 6 =  6</h1>
   <h1>1 x 7 =  7</h1>
   <h1>1 x 8 =  8</h1>
   <h1>1 x 9 =  9</h1>
   <h1>1 x 10 =  10</h1>
   <h1>1 x 11 =  11</h1>
   <h1>1 x 12 = 12</h1>
</div>
</div>
    
</div>
<div class="mainBox2">
    <div class="table1">
        <div class="number2">
            TWO
          </div>
        <div class="con1">
       <h1>2 x 1 = 2</h1>
       <h1>2 x 2 = 4</h1>
       <h1>2 x 3 = 6</h1>
       <h1>2 x 4 = 8</h1>
       <h1>2 x 5 = 10</h1>
       <h1>2 x 6 = 12</h1>
       <h1>2 x 7 = 14</h1>
       <h1>2 x 8 = 16</h1>
       <h1>2 x 9 = 18</h1>
       <h1>2 x 10 = 20</h1>
       <h1>2 x 11 = 22</h1>
       <h1>2 x 12 = 24</h1>
    </div>
    </div>
</div>

<div class="mainBox3">
    <div class="table1">
        <div class="number3">
            THREE
          </div>
        <div class="con1">
       <h1>3 x 1 = 3</h1>
       <h1>3 x 2 = 6</h1>
       <h1>3 x 3 = 9</h1>
       <h1>3 x 4 = 12</h1>
       <h1>3 x 5 = 15</h1>
       <h1>3 x 6 = 18</h1>
       <h1>3 x 7 = 21</h1>
       <h1>3 x 8 = 24</h1>
       <h1>3 x 9 = 27</h1>
       <h1>3 x 10 = 30</h1>
       <h1>3 x 11 = 33</h1>
       <h1>3 x 12 = 36</h1>
    </div>
    </div>
</div>
<div class="mainBox4">
    <div class="table1">
        <div class="number4">
            FOUR
          </div>
        <div class="con1">
       <h1>4 x 1 = 4</h1>
       <h1>4 x 2 = 8</h1>
       <h1>4 x 3 = 12</h1>
       <h1>4 x 4 = 16</h1>
       <h1>4 x 5 = 20</h1>
       <h1>4 x 6 = 24</h1>
       <h1>4 x 7 = 28</h1>
       <h1>4 x 8 = 32</h1>
       <h1>4 x 9 = 36</h1>
       <h1>4 x 10 = 40</h1>
       <h1>4 x 11 = 44</h1>
       <h1>4 x 12 = 48</h1>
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
        background-color: black;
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
<h1>5 x 1 =  5</h1>
<h1>5 x 2 =  10</h1>
<h1>5 x 3 =  15</h1>
<h1>5 x 4 =  20</h1>
<h1>5 x 5 =  25</h1>
<h1>5 x 6 =  30</h1>
<h1>5 x 7 =  35</h1>
<h1>5 x 8 =  40</h1>
<h1>5 x 9 =  45</h1>
<h1>5 x 10 =  50</h1>
<h1>5 x 11 =  55</h1>
<h1>5 x 12 = 60</h1>
</div>
</div>
 
</div>
<div class="mainBox2">
 <div class="table1">
     <div class="number2">
         SIX
       </div>
     <div class="con1">
    <h1>6 x 1 = 6</h1>
    <h1>6 x 2 = 12</h1>
    <h1>6 x 3 = 18</h1>
    <h1>6 x 4 = 24</h1>
    <h1>6 x 5 = 30</h1>
    <h1>6 x 6 = 36</h1>
    <h1>6 x 7 = 42</h1>
    <h1>6 x 8 = 48</h1>
    <h1>6 x 9 = 54</h1>
    <h1>6 x 10 = 60</h1>
    <h1>6 x 11 = 66</h1>
    <h1>6 x 12 = 72</h1>
 </div>
 </div>
</div>

<div class="mainBox3">
 <div class="table1">
     <div class="number3">
         SEVEN
       </div>
     <div class="con1">
    <h1>7 x 1 = 7</h1>
    <h1>7 x 2 = 14</h1>
    <h1>7 x 3 = 21</h1>
    <h1>7 x 4 = 28</h1>
    <h1>7 x 5 = 35</h1>
    <h1>7 x 6 = 42</h1>
    <h1>7 x 7 = 49</h1>
    <h1>7 x 8 = 56</h1>
    <h1>7 x 9 = 63</h1>
    <h1>7 x 10 = 70</h1>
    <h1>7 x 11 = 77</h1>
    <h1>7 x 12 = 84</h1>
 </div>
 </div>
</div>
<div class="mainBox4">
 <div class="table1">
     <div class="number4">
         EIGHT
       </div>
     <div class="con1">
    <h1>8 x 1 = 8</h1>
    <h1>8 x 2 = 16</h1>
    <h1>8 x 3 = 24</h1>
    <h1>8 x 4 = 32</h1>
    <h1>8 x 5 = 40</h1>
    <h1>8 x 6 = 48</h1>
    <h1>8 x 7 = 56</h1>
    <h1>8 x 8 = 64</h1>
    <h1>8 x 9 = 72</h1>
    <h1>8 x 10 = 80</h1>
    <h1>8 x 11 = 88</h1>
    <h1>8 x 12 = 96</h1>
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
        background-color: black;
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
        background-color: black;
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
        background-color: black;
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
<h1>9 x 1 =  9</h1>
<h1>9 x 2 =  18</h1>
<h1>9 x 3 =  27</h1>
<h1>9 x 4 =  36</h1>
<h1>9 x 5 =  45</h1>
<h1>9 x 6 =  54</h1>
<h1>9 x 7 =  63</h1>
<h1>9 x 8 =  72</h1>
<h1>9 x 9 =  81</h1>
<h1>9 x 10 = 90</h1>
<h1>9 x 11 = 99</h1>
<h1>9 x 12 = 108</h1>
</div>
</div>
 
</div>
<div class="mainBox2">
 <div class="table1">
     <div class="number2">
         TEN
       </div>
     <div class="con1">
    <h1>10 x 1 = 10</h1>
    <h1>10 x 2 = 10</h1>
    <h1>10 x 3 = 30</h1>
    <h1>10 x 4 = 40</h1>
    <h1>10 x 5 = 50</h1>
    <h1>10 x 6 = 60</h1>
    <h1>10 x 7 = 70</h1>
    <h1>10 x 8 = 80</h1>
    <h1>10 x 9 = 90</h1>
    <h1>10 x 10 = 100</h1>
    <h1>10 x 11 = 110</h1>
    <h1>10 x 12 = 120</h1>
 </div>
 </div>
</div>

<div class="mainBox3">
 <div class="table1">
     <div class="number3">
         ELEVEN
       </div>
     <div class="con1">
    <h1>11 x 1 = 11</h1>
    <h1>11 x 2 = 22</h1>
    <h1>11 x 3 = 33</h1>
    <h1>11 x 4 = 44</h1>
    <h1>11 x 5 = 55</h1>
    <h1>11 x 6 = 66</h1>
    <h1>11 x 7 = 77</h1>
    <h1>11 x 8 = 88</h1>
    <h1>11 x 9 = 99</h1>
    <h1>11 x 10 = 110</h1>
    <h1>11 x 11 = 121</h1>
    <h1>11 x 12 = 132</h1>
 </div>
 </div>
</div>
<div class="mainBox4">
 <div class="table1">
     <div class="number4">
         TWELEVE
       </div>
     <div class="con1">
    <h1>12 x 1 = 12</h1>
    <h1>12 x 2 = 24</h1>
    <h1>12 x 3 = 36</h1>
    <h1>12 x 4 = 48</h1>
    <h1>12 x 5 = 60</h1>
    <h1>12 x 6 = 72</h1>
    <h1>12 x 7 = 84</h1>
    <h1>12 x 8 = 96</h1>
    <h1>12 x 9 = 108</h1>
    <h1>12 x 10 = 120</h1>
    <h1>12 x 11 = 132</h1>
    <h1>12 x 12 = 144</h1>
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



