document.querySelectorAll('.ba').forEach(function(b){
  var i=b.querySelector('input');
  function set(){b.style.setProperty('--p',i.value+'%')}
  i.addEventListener('input',set);set();
});
var y=document.getElementById('y');if(y)y.textContent=new Date().getFullYear();
