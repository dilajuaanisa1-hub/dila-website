// Tombol buka undangan
document.getElementById("openBtn").addEventListener("click", function(){

  document.getElementById("content").scrollIntoView({
    behavior:"smooth"
  });

  // play musik
  document.getElementById("music").play();
});


// COUNTDOWN
const targetDate = new Date("December 12, 2026 08:00:00").getTime();

const countdown = setInterval(function(){

  const now = new Date().getTime();

  const distance = targetDate - now;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));

  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24))
    / (1000 * 60 * 60)
  );

  const minutes = Math.floor(
    (distance % (1000 * 60 * 60))
    / (1000 * 60)
  );

  const seconds = Math.floor(
    (distance % (1000 * 60))
    / 1000
  );

  document.getElementById("days").innerHTML = days;
  document.getElementById("hours").innerHTML = hours;
  document.getElementById("minutes").innerHTML = minutes;
  document.getElementById("seconds").innerHTML = seconds;

}, 1000);


// RSVP
document.getElementById("rsvpForm")
.addEventListener("submit", function(e){

  e.preventDefault();

  const name = document.getElementById("name").value;

  const attendance =
    document.getElementById("attendance").value;

  const message =
    document.getElementById("message").value;

  const result =
    document.getElementById("result");

  const card = document.createElement("div");

  card.innerHTML = `
    <div style="
      background:white;
      padding:20px;
      border-radius:15px;
      margin-top:15px;
      box-shadow:0 4px 10px rgba(0,0,0,0.1);
    ">
      <h3>${name}</h3>
      <p>Status: ${attendance}</p>
      <p>${message}</p>
    </div>
  `;

  result.prepend(card);

  document.getElementById("rsvpForm").reset();

});