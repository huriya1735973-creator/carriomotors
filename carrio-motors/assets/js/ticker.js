(function(){
  'use strict';
  const $=window.jQuery;
  function update(){const d=new Date();$('#tickerDate').text(d.toLocaleDateString(undefined,{weekday:'short',year:'numeric',month:'short',day:'numeric'}));$('#tickerTime').text(d.toLocaleTimeString());}
  function share(){const el=$('#tickerLocation');if(!navigator.geolocation){el.text('Location: geolocation unsupported');return;}el.text('Location: requesting permission…');navigator.geolocation.getCurrentPosition(p=>el.text(`Location: ${p.coords.latitude.toFixed(3)}, ${p.coords.longitude.toFixed(3)} (not transmitted)`),err=>{el.text(err.code===1?'Location: permission denied':'Location: unavailable');},{enableHighAccuracy:false,timeout:8000,maximumAge:300000});}
  $(document).ready(function(){update();setInterval(update,1000);$('#shareLocation').on('click',share);});
})();