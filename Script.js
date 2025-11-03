// -----------------------------------
// KONFIGURACJA - ZMIEŃ TE DATY!
// -----------------------------------

// Ustaw datę, od której liczymy Wasz związek (DATA, KIEDY POWIEDZIAŁA "TAK")
// WAŻNE: Format "YYYY-MM-DDTHH:MM:SS"
const relationshipStartDate = "2023-03-23T10:00:00"; // <--- ZMIEŃ NA TWOJĄ DATĘ ROZPOCZĘCIA ZWIĄZKU!

// Ustaw poprawną datę urodzenia do odblokowania (Format "RRRR-MM-DD")
const correctBirthday = "2008-11-07"; // POPRAWNA DATA URODZENIA: 2008-11-07


// -----------------------------------
// LOGIKA EKRANU LOGOWANIA I PRZEŁĄCZANIE WIDOKÓW
// -----------------------------------
const loginScreen = document.getElementById('login-screen');
const mainContent = document.getElementById('main-content');
const birthdayForm = document.getElementById('birthday-form');
const birthdayInput = document.getElementById('birthday-input');
const errorMessage = document.getElementById('error-message');

birthdayForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const enteredDate = birthdayInput.value.trim();

    if (enteredDate === correctBirthday) {
        // Poprawna data: Przełącz widok z efektem fade
        loginScreen.style.opacity = '0';
        setTimeout(() => {
            loginScreen.classList.add('hidden');
            mainContent.classList.remove('hidden');
            mainContent.style.opacity = '1';
        }, 500); // Czekaj 0.5s na animację
        
        // Uruchomienie licznika po odblokowaniu
        updateCountdown();
        setInterval(updateCountdown, 1000);

        window.scrollTo(0, 0); 
    } else {
        // Niepoprawna data
        errorMessage.innerText = 'Nieprawidłowa data! Spróbuj ponownie. Pamiętaj o formacie RRRR-MM-DD.';
        birthdayInput.value = ''; 
    }
});


// -----------------------------------
// LOGIKA LICZNIKA CZASU
// -----------------------------------
function updateCountdown() {
    const targetTime = new Date(relationshipStartDate).getTime();
    const now = new Date().getTime();
    const distance = now - targetTime;

    // Definicje czasowe (w milisekundach)
    const second = 1000;
    const minute = second * 60;
    const hour = minute * 60;
    const day = hour * 24;

    // Obliczenia
    const days = Math.floor(distance / day);
    const hours = Math.floor((distance % day) / hour);
    const minutes = Math.floor((distance % hour) / minute);
    const seconds = Math.floor((distance % minute) / second);

    // Wyświetlanie wyników
    const daysEl = document.getElementById("days");
    if (daysEl) daysEl.innerText = days;
    
    const hoursEl = document.getElementById("hours");
    if (hoursEl) hoursEl.innerText = hours;

    const minutesEl = document.getElementById("minutes");
    if (minutesEl) minutesEl.innerText = minutes;

    const secondsEl = document.getElementById("seconds");
    if (secondsEl) secondsEl.innerText = seconds;
}