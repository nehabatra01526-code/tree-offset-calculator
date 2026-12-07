const $=i=>document.getElementById(i);
function calc(){const kg=$('car').value*12*0.17+$('fl').value*90;$('r').textContent=Math.ceil(kg/21)+' trees';$('d').textContent=Math.round(kg)+' kg CO₂ per year'}
['car','fl'].forEach(i=>$(i).oninput=calc);calc();
