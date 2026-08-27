const quotes = [
  "Shoutout to Balaji Sir, Kovela Mam, and Divya Mam for making this learning journey incredible!",
  "A great mentor leads the way, a great coordinator keeps us moving, and a great TA makes sure no one gets left behind.",
  "Thank you to our Masai team for pushing us beyond our limits every single day!",
  "Knowledge increases by sharing, but inspiration increases by leading—thank you mentors!"
];

let quoteIndex = 0;

function changeQuote() {
  quoteIndex = (quoteIndex + 1) % quotes.length;
  document.getElementById('dynamic-quote').innerText = `"${quotes[quoteIndex]}"`;
}

function triggerConfetti() {
  confetti({
    particleCount: 150,
    spread: 80,
    origin: { y: 0.6 },
    colors: ['#ED0331', '#F59E0B', '#38BDF8', '#FFFFFF']
  });
}