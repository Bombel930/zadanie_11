// 1. SUMA
function SUMA() {
    let a = parseInt(prompt("Podaj pierwszą liczbę całkowitą:"));
    let b = parseInt(prompt("Podaj drugą liczbę całkowitą:"));
    document.getElementById("ekran").innerHTML = "Suma: " + (a + b);
}

// 2. PODSTAWY
function PODSTAWY() {
    let a = parseFloat(prompt("Podaj pierwszą liczbę:"));
    let b = parseFloat(prompt("Podaj drugą liczbę:"));
    let iloraz = (b !== 0) ? (a / b) : "Nie można dzielić przez 0";
    document.getElementById("ekran").innerHTML = 
        `Różnica: ${a - b} <br> Iloczyn: ${a * b} <br> Iloraz: ${iloraz}`;
}

// 3. KALKULATOR
function KALKULATOR() {
    let a = parseFloat(prompt("Podaj pierwszą liczbę:"));
    let b = parseFloat(prompt("Podaj drugą liczbę:"));
    let dzialanie = prompt("Wybierz działanie (suma, różnica, iloczyn, iloraz):").toLowerCase();
    let res;

    switch (dzialanie) {
        case "suma": res = a + b; break;
        case "różnica": res = a - b; break;
        case "iloczyn": res = a * b; break;
        case "iloraz": res = (b !== 0) ? (a / b) : "Błąd: dzielenie przez 0"; break;
        default: res = "Nieznane działanie";
    }
    document.getElementById("wynik").innerHTML = "Wynik: " + res;
}

// 4. MAKS
function MAKS() {
    let a = parseFloat(prompt("Podaj 1. liczbę:"));
    let b = parseFloat(prompt("Podaj 2. liczbę:"));
    let c = parseFloat(prompt("Podaj 3. liczbę:"));
    let najwieksza = Math.max(a, b, c);
    document.getElementById("ekran").innerHTML = "Największa wartość: " + najwieksza;
}

// 5. WZROST
function WZROST() {
    let wzrost = parseFloat(prompt("Podaj swój wzrost w cm:"));
    let kat = "";
    if (wzrost < 150) kat = "niski";
    else if (wzrost > 180) kat = "wysoki";
    else kat = "średni";
    
    document.getElementById("ekran").innerHTML = "Twój wzrost jest: " + kat;
}

// 6. BMI
function BMI() {
    let wzrostCm = parseFloat(prompt("Podaj wzrost (cm):"));
    let waga = parseFloat(prompt("Podaj wagę (kg):"));
    let wzrostM = wzrostCm / 100;
    let bmi = waga / (wzrostM * wzrostM);
    let komentarz = "";

    if (bmi < 18.5) komentarz = "za mało!";
    else if (bmi > 25) komentarz = "za dużo!";
    else komentarz = "OK!";

    document.getElementById("wynik").innerHTML = `BMI: ${bmi.toFixed(2)} - ${komentarz}`;
}

// 7. STARSZY
function STARSZY() {
    let d1 = new Date(document.getElementById("data1").value);
    let d2 = new Date(document.getElementById("data2").value);

    if (isNaN(d1) || isNaN(d2)) {
        alert("Wybierz obie daty!");
        return;
    }

    if (d1 < d2) alert("Osoba 1 jest starsza.");
    else if (d2 < d1) alert("Osoba 2 jest starsza.");
    else alert("Obie osoby są w tym samym wieku.");
}

// 8. PRZESTEPNY
function PRZESTEPNY(rok) {
    if ((rok % 4 === 0 && rok % 100 !== 0) || (rok % 400 === 0)) {
        console.log(`Rok ${rok} jest przestępny.`);
    } else {
        console.log(`Rok ${rok} nie jest przestępny.`);
    }
}

// 9. SILA
function SILA() {
    let haslo = document.getElementById("haslo").value;
    let info = document.getElementById("infoHaslo");

    let maCyfre = /[0-9]/.test(haslo);
    let maDuza = /[A-ZĄĆĘŁŃÓŚŹŻ]/.test(haslo);
    let maMala = /[a-ząćęłńóśźż]/.test(haslo);
    let maSpecjalny = /[^a-zA-Z0-9ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]/.test(haslo);

    if (haslo.length <= 4 || !maCyfre || !maDuza || !maMala || !maSpecjalny) {
        info.innerHTML = "hasło słabe";
    } else if (haslo.length < 8) {
        info.innerHTML = "hasło średnie";
    } else {
        info.innerHTML = "hasło mocne";
    }
}

// 10. TROJKAT
function TROJKAT() {
    let a = parseInt(prompt("Podaj bok a:"));
    let b = parseInt(prompt("Podaj bok b:"));
    let c = parseInt(prompt("Podaj bok c:"));

    if (a + b > c && a + c > b && b + c > a) {
        console.log("Z podanych boków MOŻNA utworzyć trójkąt.");
    } else {
        console.log("Z podanych boków NIE MOŻNA utworzyć trójkąta.");
    }
}

// 11. SZYFR
function SZYFR() {
    let tekst = document.getElementById("tekstSzyfr").value;
    let wynik = "";

    for (let i = 0; i < tekst.length; i++) {
        let kod = tekst.charCodeAt(i);
        if (kod >= 97 && kod <= 122) {
            wynik += String.fromCharCode(((kod - 97 + 2) % 26) + 97);
        } else if (kod >= 65 && kod <= 90) {
            wynik += String.fromCharCode(((kod - 65 + 2) % 26) + 65);
        } else {
            wynik += tekst[i];
        }
    }
    document.getElementById("wynikSzyfr").innerHTML = wynik;
}
