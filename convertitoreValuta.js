
function creaConvertitoreValuta(tassoCambio) {

    function converti(importo) {
        return importo * tassoCambio;
    }

    return converti;
}

const euroInDollari = creaConvertitoreValuta(0.92);

const risultato1 = euroInDollari(100);
const risultato2 = euroInDollari(200);
const risultato3 = euroInDollari(50);

const risultatiConvertitore = document.getElementById("risultatiConvertitore");

risultatiConvertitore.innerHTML = `
    <p>100 € = ${risultato1} $</p>
    <p>200 € = ${risultato2} $</p>
    <p>50 € = ${risultato3} $</p>
`;
