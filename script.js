// Tæl markerede punkter på tjeklisten
const punkter = document.querySelectorAll('.ting');
const statusTekst = document.getElementById('status');
function opdater() {
    let antal = 0;
    punkter.forEach(function(punkt) { if (punkt.checked) antal++; });
    if (statusTekst) statusTekst.textContent = antal + ' af ' + punkter.length + ' punkter markeret';
}
punkter.forEach(function(punkt) { punkt.addEventListener('change', opdater); });
const nulstil = document.getElementById('nulstil');
if (nulstil) nulstil.addEventListener('click', function() {
    punkter.forEach(function(punkt) { punkt.checked = false; });
    opdater();
});
opdater();
