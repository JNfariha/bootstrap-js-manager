//date & time 
function showDate(){
  const now = new Date();
  document.getElementById("date-time").innerHTML = now.toLocaleString();
  
}
showDate(); 
  setInterval(showDate, 1000);

  // Quote Generator

  const quotes = [
    "Believe in yourself!",
  "Every day is a new beginning.",
  "Hard work beats talent when talent doesn’t work hard.",
  "Stay positive, work hard, make it happen.",
  "Dream big and dare to fail.",
  "Success is not final, failure is not fatal."
];
function showQuote(){
  const randomIndex = Math.floor(Math.random() * quotes.length);
  document.getElementById('quote').innerHTML = quotes[randomIndex];
}
showQuote();

// light-control

function lightOn(){
  document.getElementById('lightBulb').src="img/on.gif";
}
function lightOff(){
  document.getElementById('lightBulb').src="img/off.gif";
}
