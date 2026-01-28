    function openModal(id) {
      document.getElementById(id).style.display = "flex";
      
      if (id === 'skillsModal') {
        setTimeout(() => {
          const skillFills = document.querySelectorAll('.skill-fill');
          skillFills.forEach(fill => {
            const width = fill.getAttribute('data-width');
            fill.style.width = width;
          });
        }, 100);
      }
    }

    function closeModal(id) {
      document.getElementById(id).style.display = "none";
      
      if (id === 'skillsModal') {
        const skillFills = document.querySelectorAll('.skill-fill');
        skillFills.forEach(fill => {
          fill.style.width = '0';
        });
      }
    }

    window.onclick = function(event) {
      if (event.target.classList.contains('modal')) {
        event.target.style.display = "none";
        
        const skillFills = document.querySelectorAll('.skill-fill');
        skillFills.forEach(fill => {
          fill.style.width = '0';
        });
      }
    }