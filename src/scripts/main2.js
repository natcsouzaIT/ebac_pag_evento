const dataFesta = new Date("Dec 14, 2025 12:00:00"); 
const timeStampFesta = dataFesta.getTime();

const contaHoras = setInterval(function() {
    const agora = new Date();
    const timeStampAtual = agora.getTime(); 

    const distanciaAteFesta = timeStampFesta - timeStampAtual;

    const diasEMMs = 1000 * 60 * 60 * 24;
    const horasEMMs = 1000 * 60 * 60;
    const minutosEMMs = 1000 * 60;

    const diasAteFesta = Math.floor(distanciaAteFesta / diasEMMs);
    const horasAteFesta = Math.floor((distanciaAteFesta % diasEMMs) / horasEMMs);
    const minutosAteFesta = Math.floor((distanciaAteFesta % horasEMMs) / minutosEMMs);
    const segundosAteFesta = Math.floor((distanciaAteFesta % minutosEMMs) / 1000);

    document.getElementById("contador").innerHTML = `${diasAteFesta}d ${horasAteFesta}h ${minutosAteFesta}m ${segundosAteFesta}s`;
}, 1000);