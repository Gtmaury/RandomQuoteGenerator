const quotes = [
  {
    text: "Code is like humor. When you have to explain it, it’s bad.",
    author: "Cory House"
  },
  {
    text: "Fix the cause, not the symptom.",
    author: "Steve Maguire"
  },
  {
    text: "Simplicity is the soul of efficiency.",
    author: "Austin Freeman"
  },
  {
    text: "Before software can be reusable it first has to be usable.",
    author: "Ralph Johnson"
  }
];
const quoteText = document.getElementById("quote-text");
const quoteBtn = document.getElementById("new-quote-btn");


function getNewQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  const selectedQuote = quotes[randomIndex];

  quoteText.textContent = `"${selectedQuote.text}"`;
  quoteAuthor.textContent = `- ${selectedQuote.author}`;
}


quoteBtn.addEventListener("click", getNewQuote);


getNewquote();