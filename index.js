// Smooth scroll for internal anchors
    document.querySelectorAll('a[href^="#"]').forEach(a=>{
      a.addEventListener('click', e=>{
        const href = a.getAttribute('href');
        if(href.length>1){
          e.preventDefault();
          document.querySelector(href).scrollIntoView({behavior:'smooth',block:'start'});
          history.pushState(null,'',href);
        }
      });
    });

    // GSAP hero entrance
    gsap.from('.avatar',{y:30,autoAlpha:0,duration:.9,ease:'power3.out'});
    gsap.from('.title',{y:18,autoAlpha:0,duration:.9,delay:.15,ease:'power3.out'});
    gsap.from('.lead',{y:8,autoAlpha:0,duration:.9,delay:.28});
    gsap.from('.cta .btn',{y:6,autoAlpha:0,duration:.9,delay:.4,stagger:.08});

    // ScrollReveal for sections
    ScrollReveal().reveal('.projects .project-card',{distance:'30px',duration:700,interval:100,scale:.98,origin:'bottom'});
    ScrollReveal().reveal('.experience .exp-item',{distance:'20px',duration:700,interval:80,origin:'left'});

    // keyboard focus styling for project cards - subtle lift
    document.querySelectorAll('.project-card').forEach(card=>{
      card.addEventListener('focus',()=>card.classList.add('focused'));
      card.addEventListener('blur',()=>card.classList.remove('focused'));
    });

    // small animation loop for floating circle
    gsap.to('svg circle',{x:-20,y:-10,repeat:-1,yoyo:true,ease:'sine.inOut',duration:6});