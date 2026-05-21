document.addEventListener('DOMContentLoaded',()=>{
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  navToggle.addEventListener('click',()=>{
    if(mainNav.style.display==='flex'){
      mainNav.style.display='none';
    } else {
      mainNav.style.display='flex';
      mainNav.style.flexDirection='column';
      mainNav.style.gap='12px';
    }
  });

  const contactForm = document.getElementById('contactForm');
  contactForm.addEventListener('submit',(e)=>{
    e.preventDefault();
    const msg = document.getElementById('formMsg');
    msg.textContent = 'Thanks — request received (demo only).';
    contactForm.reset();
    setTimeout(()=>msg.textContent='',4000);
  });

  const carousel = document.getElementById('homeCarousel');
  if(carousel){
    const track = carousel.querySelector('.carousel-track');
    const slides = Array.from(carousel.querySelectorAll('.carousel-slide'));
    const buttons = carousel.querySelectorAll('.carousel-control');
    let currentIndex = 0;
    let carouselTimer;

    const updateCarousel = (index)=>{
      currentIndex = (index + slides.length) % slides.length;
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
      slides.forEach((slide,i)=>{
        slide.classList.toggle('active', i===currentIndex);
      });
    };

    const nextSlide = ()=> updateCarousel(currentIndex + 1);
    const prevSlide = ()=> updateCarousel(currentIndex - 1);
    const resetTimer = ()=>{
      clearInterval(carouselTimer);
      carouselTimer = setInterval(nextSlide, 6000);
    };

    buttons.forEach(btn=>{
      btn.addEventListener('click',()=>{
        const action = btn.dataset.action;
        if(action === 'next') nextSlide(); else prevSlide();
        resetTimer();
      });
    });

    carousel.addEventListener('mouseenter', ()=> clearInterval(carouselTimer));
    carousel.addEventListener('mouseleave', resetTimer);

    updateCarousel(0);
    resetTimer();
  }

  const authPage = document.getElementById('authPage');
  if(authPage){
    const authCard = document.querySelector('.auth-card');
    const authFormElems = document.querySelectorAll('.auth-form');
    const authMsg = document.getElementById('authMsg');
    const formNote = document.querySelector('.form-note');
    const loginBtn = document.getElementById('showLogin');
    const registerBtn = document.getElementById('showRegister');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');

    const showForm = (type) => {
      if(type === 'register'){
        loginForm.style.display = 'none';
        registerForm.style.display = 'grid';
        loginBtn.classList.remove('active');
        registerBtn.classList.add('active');
      } else {
        loginForm.style.display = 'grid';
        registerForm.style.display = 'none';
        loginBtn.classList.add('active');
        registerBtn.classList.remove('active');
      }
      authFormElems.forEach(form => form.classList.remove('active'));
      setTimeout(()=>{
        const activeForm = type === 'register' ? registerForm : loginForm;
        activeForm.classList.add('active');
      }, 10);
    };

    const setTilt = (event) => {
      const rect = authCard.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      const rotateX = (-y / rect.height) * 12;
      const rotateY = (x / rect.width) * 12;
      authCard.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    };

    authCard.addEventListener('pointermove', setTilt);
    authCard.addEventListener('pointerleave', ()=>{
      authCard.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)';
    });

    const showAuthMessage = (message) => {
      authMsg.textContent = message;
      authMsg.classList.add('visible');
      setTimeout(()=>authMsg.classList.remove('visible'),4000);
    };

    loginBtn.addEventListener('click',()=>showForm('login'));
    registerBtn.addEventListener('click',()=>showForm('register'));

    loginForm.addEventListener('submit',(e)=>{
      e.preventDefault();
      showAuthMessage('Welcome back! Your login details were accepted.');
      loginForm.reset();
    });

    registerForm.addEventListener('submit',(e)=>{
      e.preventDefault();
      showAuthMessage('Account created! Check your email for next steps.');
      registerForm.reset();
    });

    showForm('login');
    formNote.classList.add('visible');
  }
});