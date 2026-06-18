
//Get Quote Button Alert
document.querySelectorAll('#get-quote-btn').forEach(function(btn) {
  btn.addEventListener('click', function() {
    alert('Thank you for your interest! We will contact you shortly with a quote.');
  });
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('.nav-bar a').forEach(function(link) {
  link.addEventListener('click', function(event) {
    event.preventDefault(); 
    const targetId = this.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);  
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Show Progress Button 

const btn = document.getElementById('show-progress-btn');
btn.addEventListener('click', showProgress);

function showProgress() {
  const progressInfo = document.getElementById('progress-info');
  progressInfo.textContent = 'The Pinnacle Tower is currently 60% complete, with the structural framework finished and interior work underway. We are on track for completion by the end of the year!';
}
