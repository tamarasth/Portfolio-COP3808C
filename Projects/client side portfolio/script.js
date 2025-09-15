function generateNavigation(currentPage) {
  const pages = [
    ['mypage.html', 'Home Page'],
    ['aboutme.html', 'About Me'],
    ['gallery.html', 'Gallery'],
    ['contactme.html', 'Contact Me'],
  ];

  const navigationContainer = document.getElementById('navigation');
  navigationContainer.innerHTML = pages.map(([url, title]) =>
    url === currentPage
      ? `<span class='current'>${title}</span>`
      : `<a href='${url}'>${title}</a>`
  ).join(' | ');
}

function changeImage(newSrc) {
  document.getElementById('profileImage').src = newSrc;
}
function restoreImage(originalSrc) {
  document.getElementById('profileImage').src = originalSrc;
}

function generateFooter() {
  const footerHTML = `
    <footer>
      <p>&copy; 2025 Tamara St Helen Portfolio.</p>
      <p>
        <a href="wireframes.html">Wireframes</a> |
        <a href="comments.html">Comments</a>
      </p>
      <div class="clear-storage-container">
        <button id="clearStorage">Clear Storage</button>
      </div>  
    </footer>
  `;

  document.body.insertAdjacentHTML('beforeend', footerHTML);

  const buttonContainer = document.querySelector('.clear-storage-container');
  buttonContainer.style.display = 'flex';
  buttonContainer.style.justifyContent = 'center';
  buttonContainer.style.marginTop = '10px';
}


document.addEventListener('DOMContentLoaded', () => {
  const currentPage = window.location.pathname.split('/').pop();
  generateNavigation(currentPage);
  generateFooter();  

  
  const userName = localStorage.getItem('userName');
  const visitCount = parseInt(localStorage.getItem('visitCount'), 10) || 0;

  if (!userName) {
    const name = prompt("Please enter your name:");
    if (name) {
      localStorage.setItem('userName', name);
      localStorage.setItem('visitCount', 1); 
      document.querySelector('main p').textContent = `Welcome, ${name}! This is your first visit.`;
    }
  } else {
    localStorage.setItem('visitCount', visitCount + 1);
    document.querySelector('main p').textContent = `Welcome back, ${userName}! You've visited this page ${visitCount + 1} times.`;
  }

  
const clearButton = document.getElementById('clearStorage');
if (clearButton) {
  clearButton.addEventListener('click', () => {
    localStorage.removeItem('userName');
    localStorage.removeItem('visitCount');
    alert('Local storage has been cleared!');
    location.reload();
  });
}

  setupGallery();
});


function setupGallery() {
  for (let section = 1; section <= 4; section++) {
    const images = document.querySelectorAll(`#section${section} .gallery-image`);
    const nextButton = document.getElementById(`nextBtn${section}`);
    const prevButton = document.getElementById(`prevBtn${section}`);

    images.forEach(img => img.style.display = 'none');

    if (images.length > 0) {
      images[0].style.display = 'block';
    }

    setInterval(() => {
      nextImage(section);
    }, 5000);

    if (nextButton) {
      nextButton.addEventListener('click', (e) => {
        e.preventDefault(); 
        nextImage(section);
      });
    }
    if (prevButton) {
      prevButton.addEventListener('click', (e) => {
        e.preventDefault();
        prevImage(section);
      });
    }
  }
}

function nextImage(section) {
  const images = document.querySelectorAll(`#section${section} .gallery-image`);
  let currentIndex = Array.from(images).findIndex(img => img.style.display === 'block');
  images[currentIndex].style.display = 'none'; 
  const nextIndex = (currentIndex + 1) % images.length;
  images[nextIndex].style.display = 'block'; 
}


function prevImage(section) {
  const images = document.querySelectorAll(`#section${section} .gallery-image`);
  let currentIndex = Array.from(images).findIndex(img => img.style.display === 'block');
  images[currentIndex].style.display = 'none';
  const prevIndex = (currentIndex - 1 + images.length) % images.length;
  images[prevIndex].style.display = 'block'; 
}


$(document).ready(function() {
  $('#date').datepicker({ dateFormat: 'mm/dd/yy' });
});


const passwordInput = document.getElementById('password');
const passwordStrength = document.getElementById('passwordStrength');
passwordInput.addEventListener('input', function() {
  const value = passwordInput.value;
  let strength = 0;


  if (value.length >= 8) strength++;
  if (/[a-z]/.test(value)) strength++;
  if (/[A-Z]/.test(value)) strength++;
  if (/[0-9]/.test(value)) strength++;
  if (/[^a-zA-Z0-9]/.test(value)) strength++;


  let strengthText = '';
  let strengthColor = '';
  switch (strength) {
    case 0:
    case 1:
      strengthText = 'Weak';
      strengthColor = 'red';
      break;
    case 2:
    case 3:
      strengthText = 'Moderate';
      strengthColor = 'orange';
      break;
    case 4:
    case 5:
      strengthText = 'Strong';
      strengthColor = 'green';
      break;
  }
  passwordStrength.textContent = `Strength: ${strengthText}`;
  passwordStrength.style.color = strengthColor;
});


const commentsBox = document.getElementById('comments');
const charCountDisplay = document.getElementById('charCount');
commentsBox.addEventListener('input', function() {
  const charCount = commentsBox.value.length;
  charCountDisplay.textContent = `${charCount}/500 characters`;
});
