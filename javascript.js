document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Destaque Visual no Menu de Links ao clicar
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            // Remove o efeito ativo de todos os links
            navItems.forEach(link => link.classList.remove('active'));
            // Aplica apenas no link clicado
            this.classList.add('active');
        });
    });

    // 2. Interação Dinâmica com a Rolagem da Página (Sombra no Menu)
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.menu-header');
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 4px 10px rgba(0,0,0,0.3)';
        } else {
            header.style.boxShadow = 'none';
        }
    });

    // 3. Interação de Escolha de Planos com Redirecionamento de WhatsApp
    const botoesPlanos = document.querySelectorAll('.btn-plano');
    
    botoesPlanos.forEach(botao => {
        botao.addEventListener('click', function() {
            // Captura o nome do plano direto do atributo customizado do card HTML
            const card = this.closest('.card-plano');
            const nomePlano = card.getAttribute('data-plano');
            
            // Mensagem informativa ao usuário
            alert(`Ótima escolha! Você selecionou o "${nomePlano}". Estamos abrindo o seu WhatsApp para finalizar o seu atendimento.`);
            
            // Prepara o texto e redireciona direto para o contato com a mensagem certa
            const textoMensagem = encodeURIComponent(`Olá Pedro Felipe, gostaria de saber mais informações sobre o ${nomePlano} do Agro Forte e Sustentável.`);
            window.open(`https://wa.me{textoMensagem}`, '_blank');
        });
    });
});
