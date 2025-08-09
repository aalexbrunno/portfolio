document.addEventListener('DOMContentLoaded', () => {
  console.log('Página carregada!');

  // Adicione aqui qualquer script adicional, como animações sutis ou manipulação do DOM
  const navLinks = document.querySelectorAll('nav a');

  navLinks.forEach(link => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const targetId = link.getAttribute('href');
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 50, // Ajuste para a altura do cabeçalho fixo
          behavior: 'smooth'
        });
      }
    });
  });

  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', async (event) => {
      event.preventDefault();

      const formData = new FormData(contactForm);

      try {
        // Substitua pela sua API de envio de email ou serviço de backend
        const response = await fetch('https://formsubmit.co/ajax/aalexbrunnowork@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(Object.fromEntries(formData)),
        });

        if (response.ok) {
          alert('Mensagem enviada com sucesso!');
          contactForm.reset();
        } else {
          alert('Erro ao enviar mensagem. Por favor, tente novamente.');
        }
      } catch (error) {
        console.error('Erro:', error);
        alert('Erro ao enviar mensagem. Por favor, tente novamente.');
      }
    });
  }
});

