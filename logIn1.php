<?php
$host = "localhost";
$username = "root";
$password = "patricioMed";
$database = "myDatabase";
$connections = new mysqli($host, $username, $password, $database);

$sql = "SELECT * FROM student_data";
$users = $connections -> query($sql) or die ($connections -> connect_error);
$row = $users -> fetch_assoc();

if(isset($_POST['submit'])){
   $pangalan  = $_POST['pangalan']; // name="user_firstName"
   $baitang  = $_POST['baitang'];
   $edad  = $_POST['edad'];

$sql = "INSERT INTO `student_data`(`pangalan`, `baitang`, `edad`)           

VALUES ('$pangalan',' $baitang','$edad')"; // table: student_data

$connections -> query($sql) or die ($connections -> error);
echo header("Location: optionsButtons.html ");
}

?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="stylesheet" href="logIn2.css">

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Patrick+Hand+SC&display=swap" rel="stylesheet">
    <title>MMM</title>
    <link rel="icon" href="pictures/webLogo/test7.png" type="image/x-icon">

</head>
<body>

<div class="outerContainer">

<div class="innerContainer">
<div class="leftSide">
    <div class="boxBtnUp">               
    </div>
</div> <!-- endHeader -->



<div class="rightSide">
    
    <div class="innerRightside">
<div class="text">
<form action="" method="post">
    
<div class="textPart">
    <h1 class="allText">Panglan :</h1>
    <h1 class="allText">Baitang :</h1>
    <h1 class="allText">Edad : </h1>
    </div>
    </div> <!-- innerRightside" -->
    
</div>

<div class="innerLeftside">
    <div class="fieldPart">
    <input class="textField" id="username" type="text" name="pangalan" >
    <input class="textField" id="password" type="text" name="baitang" >
    <input class="textField" id="age" type="text" name="edad" >
    <input  class="signIn-Button" type="submit" id="submitBtn" name="submit" value="Submit">
    </div>
</div>

</div>


    <script src="logIn.js"></script>





<!-- <div class="button">
<div class="btn">
<input  class="signIn-Button" type="submit" id="submitBtn" name="submit" value="Submit">
</div>
</div> -->


</div>
</form>

<!--     
<div class="container">
    <div class="text">Hello Screen!</div>
</div> -->

<div id="size"></div>
<div id="sizee"></div>
</body>
<script src="index.js" ></script>
</html>