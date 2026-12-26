(function(){
  'use strict';
  const cache={};
  function load(path){
    if(cache[path]) return $.Deferred().resolve(cache[path]).promise();
    return $.ajax({url:path,method:'GET',dataType:'json',cache:true}).done(function(data){cache[path]=data;});
  }
  window.CarrioData={load,clearCache:function(){Object.keys(cache).forEach(k=>delete cache[k]);}};
})();