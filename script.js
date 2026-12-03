// ===== Configuração =====
const WHATSAPP = '559888405309';
const waLink = (mensagem) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`;

// ===== Dados dos serviços =====
const servicos = [
    {
        id: 'pia', titulo: 'Pia',
        descricao: 'Água que desce devagar ou não desce, mau cheiro e gordura acumulada.',
        sinais: ['Água parada na cuba', 'Barulho de gargarejo no ralo', 'Mau cheiro vindo da pia'],
        metodo: ['Desentupidor profissional e cabo de aço', 'Limpeza do sifão e da tubulação', 'Teste de vazão antes de finalizar']
    },
    {
        id: 'ralo', titulo: 'Ralo',
        descricao: 'Ralos de banheiro, cozinha, área de serviço e quintal entupidos por cabelo, sabão e sujeira.',
        sinais: ['Água subindo no box', 'Ralo transbordando', 'Cheiro de esgoto no banheiro'],
        metodo: ['Máquina rotativa com cabo flexível', 'Remoção da obstrução sem quebrar piso', 'Higienização do ralo']
    },
    {
        id: 'vaso', titulo: 'Vaso sanitário',
        descricao: 'Vaso que não dá descarga direito, enche ou devolve água.',
        sinais: ['Água subindo ao dar descarga', 'Descarga fraca ou lenta', 'Objeto caído dentro do vaso'],
        metodo: ['Sonda específica para vaso', 'Retirada do objeto sem danificar a louça', 'Teste de descarga completo']
    },
    {
        id: 'gordura', titulo: 'Caixa de gordura',
        descricao: 'Limpeza e desobstrução da caixa, que entope por acúmulo de gordura da cozinha.',
        sinais: ['Cheiro forte no quintal ou cozinha', 'Pia da cozinha lenta', 'Gordura endurecida na tampa'],
        metodo: ['Remoção da gordura acumulada', 'Lavagem com jato de pressão', 'Orientação para evitar novo entupimento']
    },
    {
        id: 'esgoto', titulo: 'Esgoto',
        descricao: 'Redes de esgoto de casas, condomínios e empresas, com solução completa.',
        sinais: ['Vários ralos entupindo ao mesmo tempo', 'Esgoto voltando pelos ralos', 'Caixas de inspeção cheias'],
        metodo: ['Hidrojateamento de alta pressão', 'Desobstrução da rede e caixas de inspeção', 'Relatório do que foi encontrado']
    }
];

// ===== Painel de serviços =====
const lista = document.getElementById('dashLista');
const painel = document.getElementById('dashPainel');
const $ = (id) => document.getElementById(id);
const preencherLista = (el, itens) => { el.innerHTML = itens.map(i => `<li>${i}</li>`).join(''); };

function mostrarServico(id) {
    const s = servicos.find(x => x.id === id);
    if (!s) return;

    lista.querySelectorAll('.dash-item').forEach(b => {
        const ativo = b.dataset.id === id;
        b.classList.toggle('ativo', ativo);
        b.setAttribute('aria-selected', ativo);
    });

    $('pIcone').textContent = '';
    $('pTitulo').textContent = s.titulo;
    $('pDescricao').textContent = s.descricao;
    preencherLista($('pSinais'), s.sinais);
    preencherLista($('pMetodo'), s.metodo);
    $('pBotao').href = waLink(`Olá! Preciso de ajuda com: ${s.titulo}. Pode me atender?`);

    painel.classList.remove('troca');
    void painel.offsetWidth;
    painel.classList.add('troca');
}

lista.innerHTML = servicos.map((s, i) => `
    <button class="dash-item${i === 0 ? ' ativo' : ''}" role="tab" data-id="${s.id}" aria-selected="${i === 0}">
        <span class="ico"></span>${s.titulo}
    </button>`).join('');

lista.addEventListener('click', (e) => {
    const botao = e.target.closest('.dash-item');
    if (botao) mostrarServico(botao.dataset.id);
});

mostrarServico(servicos[0].id);

// ===== Botão Único do WhatsApp =====
const btnWhatsApp = $('btnWhatsApp');
if(btnWhatsApp) {
    btnWhatsApp.href = waLink("Olá! Vim pelo site e preciso de ajuda com desentupimento.");
    btnWhatsApp.target = '_blank';
    btnWhatsApp.rel = 'noopener';
}

// ===== Menu do celular =====
const menu = $('menu');
const toggle = $('menuToggle');

const fecharMenu = () => {
    menu.classList.remove('aberto');
    toggle.setAttribute('aria-expanded', 'false');
};

toggle.addEventListener('click', () => {
    const aberto = menu.classList.toggle('aberto');
    toggle.setAttribute('aria-expanded', aberto);
});
menu.addEventListener('click', (e) => { if (e.target.closest('a')) fecharMenu(); });

// ===== Header muda ao rolar =====
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
    header.classList.toggle('rolou', window.scrollY > 40);
}, { passive: true });

// ===== Animação de Texto (Typewriter) =====
const textElement = document.getElementById('typewriter-text');
const textToType = "Sem quebrar nada.";
let index = 0;

function typeWriter() {
    if (index < textToType.length) {
        textElement.innerHTML += textToType.charAt(index);
        index++;
        setTimeout(typeWriter, 100);
    }
}
window.addEventListener('load', typeWriter);

// ===== Modais (Pop-ups) =====
const modalBtns = document.querySelectorAll('.btn-modal');
const modals = document.querySelectorAll('.modal-overlay');
const closeBtns = document.querySelectorAll('.modal-close');
let modalTimeout;

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('show');
        fecharMenu(); // Fecha o menu mobile se estiver aberto
        clearTimeout(modalTimeout);
        modalTimeout = setTimeout(() => {
            modal.classList.remove('show');
        }, 10000);
    }
}

function closeModal(modal) {
    modal.classList.remove('show');
    clearTimeout(modalTimeout);
}

modalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const modalId = btn.getAttribute('data-modal');
        openModal(modalId);
    });
});

closeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        closeModal(btn.closest('.modal-overlay'));
    });
});

modals.forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal(modal);
        }
    });
});

// ===== Aparecer ao rolar (Fade-in) =====
const revelaveis = document.querySelectorAll('.passo, .tec-card, .fade-in');
revelaveis.forEach(el => el.classList.add('reveal'));

const observador = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
            entrada.target.classList.add('visivel');
            observador.unobserve(entrada.target);
        }
    });
}, { threshold: 0.15 });

revelaveis.forEach(el => observador.observe(el));

// ===== Ano do rodapé =====
$('ano').textContent = new Date().getFullYear();
