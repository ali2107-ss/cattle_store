<?php
session_start();
$code = '';
$chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
for($i=0;$i<5;$i++){
    $code .= $chars[rand(0,strlen($chars)-1)];
}
$_SESSION['captcha'] = $code;

$img = imagecreate(100, 40);
$bg = imagecolorallocate($img, 255, 255, 255);
$color = imagecolorallocate($img, 0, 0, 0);
imagestring($img, 5, 10, 10, $code, $color);
header('Content-type: image/png');
imagepng($img);
imagedestroy($img);
?>
