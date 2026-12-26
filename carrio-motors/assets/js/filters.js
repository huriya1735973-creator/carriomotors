(function(){
  'use strict';
  const $=window.jQuery; let all=[],filtered=[],visible=12;
  function unique(key){return [...new Set(all.map(v=>v[key]).filter(Boolean))].sort();}
  function initFilters(){
    $('#brandFilter').html('<option value="all">All brands</option>'+unique('brand').map(v=>`<option>${$('<div>').text(v).html()}</option>`).join('')); 
    $('#fuelFilter').html('<option value="all">All</option>'+unique('fuelType').map(v=>`<option>${$('<div>').text(v).html()}</option>`).join(''));
    $('#transmissionFilter').html('<option value="all">All</option>'+unique('transmission').map(v=>`<option>${$('<div>').text(v).html()}</option>`).join(''));
    $('#bodyFilter').html('<option value="all">All</option>'+unique('category').map(v=>`<option>${$('<div>').text(v).html()}</option>`).join(''));
    $('#performanceFilter').html('<option value="all">All categories</option>'+unique('performanceCategory').map(v=>`<option>${$('<div>').text(v).html()}</option>`).join(''));
  }
  function apply(){
    const search=$('#searchVehicle').val().trim().toLowerCase(),brand=$('#brandFilter').val(),fuel=$('#fuelFilter').val(),trans=$('#transmissionFilter').val(),body=$('#bodyFilter').val(),perf=$('#performanceFilter').val(),max=Number($('#priceFilter').val()),sort=$('#sortVehicles').val();
    filtered=all.filter(v=>(!search||(`${v.brand} ${v.model}`).toLowerCase().includes(search))&&(brand==='all'||v.brand===brand)&&(fuel==='all'||v.fuelType===fuel)&&(trans==='all'||v.transmission===trans)&&(body==='all'||v.category===body)&&(perf==='all'||v.performanceCategory===perf)&&v.price<=max);
    if(sort==='priceAsc')filtered.sort((a,b)=>a.price-b.price); if(sort==='priceDesc')filtered.sort((a,b)=>b.price-a.price); if(sort==='nameAsc')filtered.sort((a,b)=>(`${a.brand} ${a.model}`).localeCompare(`${b.brand} ${b.model}`)); if(sort==='yearDesc')filtered.sort((a,b)=>b.modelYear-a.modelYear);
    visible=12;render();
  }
  function render(){
    const rows=filtered.slice(0,visible);$('#vehicleResults').html(rows.map(CarrioVehicles.card).join(''));$('#emptyVehicles').toggleClass('d-none',filtered.length>0);$('#loadMoreVehicles').toggleClass('d-none',rows.length>=filtered.length);$('#inventoryControls').removeClass('d-none');
  }
  $('#inventoryLoading').remove();
  window.CarrioFilters={init:function(list){all=list||[];initFilters();apply();},apply,setBrand:function(brand){$('#brandFilter').val(brand);apply();},setPerformance:function(perf){$('#performanceFilter').val(perf);apply();}};
  $(document).ready(function(){
    $('#searchVehicle,#brandFilter,#fuelFilter,#transmissionFilter,#bodyFilter,#performanceFilter,#sortVehicles').on('input change',apply);
    $('#priceFilter').on('input',function(){visible=12;$('#priceOutput').text('$'+Number(this.value).toLocaleString());apply();});
    $('#resetFilters').on('click',function(){document.querySelectorAll('#inventoryControls select').forEach(s=>s.value='all');$('#sortVehicles').val('featured');$('#searchVehicle').val('');$('#priceFilter').val('250000');$('#priceOutput').text('$250,000');apply();});
    $('#loadMoreVehicles').on('click',function(){visible+=12;render();});
  });
})();