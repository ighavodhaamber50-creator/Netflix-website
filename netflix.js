document.addEventListener('DOMContentLoaded', () => {
  // ==========================
  // 1️⃣ EMAIL FORM FUNCTIONALITY
  // ==========================
  const emailForm = document.querySelector('.email-form');
  if(emailForm) {
      const emailInput = emailForm.querySelector('input[type="email"]');

      const message = document.createElement('p');
      message.style.marginTop = '15px';
      message.style.fontSize = '16px';
      message.style.fontWeight = '500';
      message.style.textAlign = 'center';
      emailForm.appendChild(message);

      emailForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const email = emailInput.value.trim();
          if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
              message.textContent = `Success! Welcome, ${email}`;
              message.style.color = '#00ff00';
              emailInput.value = '';
          } else {
              message.textContent = 'Please enter a valid email address.';
              message.style.color = '#ff4d4d';
          }
      });
  }

  // ==========================
  // 2️⃣ MOVIE DATA & MODAL
  // ==========================
  const movieData = {
      "The ShawShank Redemption": {
          genre: "Action | Drama",
          age: "18+",
          duration: "2h 10min",
          description: "Convicted of murdering his wife and her lover, a quiet banker tries to survive prison by clinging to hope — and befriending a fellow lifer named Red."
      },
      "Wonder-Woman": {
          genre: "Action | Adventure Movie",
          age: "13+",
          duration: "1h 20min",
          description: "A warrior princess leaves the relative safety of her sheltered island home in hopes of putting an end to a devastating war in the outside world."
      },
      "AD ASTRA": {
          genre: "Sci-Fi | Thriller | Action",
          age: "13+",
          duration: "1h 45min",
          description: "Astronaut Roy McBride undertakes a mission across an unforgiving solar system to uncover the truth about his missing father and his doomed expedition that now, 30 years later, threatens the universe."
      },
      "Doctor Strange": {
          genre: "Action | Adventure Movie",
          age: "13+",
          duration: "1h 30min",
          description: "After a debilitating accident, a brilliant but arrogant neurosurgeon hopes to heal by learning the magical arts from an ancient mystic."
      },
      "Cruella": {
          genre: "Comedy | Drama",
          age: "13+",
          duration: "1h 40min",
          description: "During the 1970s London punk rock revolution, young grifter Estella transforms herself into the raucous, revenge-bent Cruella de Vil."
      }
  };

  // Create the modal dynamically
  const modal = document.createElement('div');
  modal.id = 'movieModal';
  modal.className = 'modal';
  modal.innerHTML = `
      <div class="modal-content">
          <span class="close">&times;</span>
          <h2 id="modalTitle">Title</h2>
          <p id="modalDetails">Genre | Age | Duration</p>
          <p id="modalDescription">Description</p>
      </div>
  `;
  document.body.appendChild(modal);

  const modalTitle = modal.querySelector('#modalTitle');
  const modalDetails = modal.querySelector('#modalDetails');
  const modalDescription = modal.querySelector('#modalDescription');
  const closeBtn = modal.querySelector('.close');

  // Show modal when movie clicked
  const movies = document.querySelectorAll('.movie img');
  movies.forEach(movie => {
      movie.addEventListener('click', () => {
          const data = movieData[movie.alt];
          if(data) {
              modalTitle.textContent = movie.alt;
              modalDetails.textContent = `${data.genre} | ${data.age} | ${data.duration}`;
              modalDescription.textContent = data.description;
              modal.style.display = 'block';
          }
      });
  });

  // Close modal
  closeBtn.addEventListener('click', () => modal.style.display = 'none');
  window.addEventListener('click', (e) => {
      if(e.target === modal) modal.style.display = 'none';
  });

  // ==========================
  // 3️⃣ SCROLL BUTTONS & SWIPE
  // ==========================
  const movieRow = document.querySelector('.movie-row');
  const leftBtn = document.querySelector('.scroll-btn.left');
  const rightBtn = document.querySelector('.scroll-btn.right');

  if(movieRow) {
      if(leftBtn && rightBtn) {
          leftBtn.addEventListener('click', () => movieRow.scrollBy({ left: -300, behavior: 'smooth' }));
          rightBtn.addEventListener('click', () => movieRow.scrollBy({ left: 300, behavior: 'smooth' }));
      }

      // Drag functionality
      let isDown = false, startX, scrollLeft;
      movieRow.addEventListener('mousedown', e => {
          isDown = true;
          startX = e.pageX - movieRow.offsetLeft;
          scrollLeft = movieRow.scrollLeft;
      });
      movieRow.addEventListener('mouseleave', () => isDown = false);
      movieRow.addEventListener('mouseup', () => isDown = false);
      movieRow.addEventListener('mousemove', e => {
          if(!isDown) return;
          e.preventDefault();
          const x = e.pageX - movieRow.offsetLeft;
          const walk = (x - startX) * 2;
          movieRow.scrollLeft = scrollLeft - walk;
      });

      // Touch support
      let touchStartX = 0, touchScrollLeft = 0;
      movieRow.addEventListener('touchstart', e => {
          touchStartX = e.touches[0].pageX;
          touchScrollLeft = movieRow.scrollLeft;
      });
      movieRow.addEventListener('touchmove', e => {
          const x = e.touches[0].pageX;
          const walk = (x - touchStartX) * 2;
          movieRow.scrollLeft = touchScrollLeft - walk;
      });
  }
});
