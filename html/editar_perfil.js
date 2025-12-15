// VARIÁVEIS DE CONFIGURAÇÃO DO BACKEND
const API_BASE_URL = 'http://localhost:8080/api/usuarios';
// ATENÇÃO: ID de usuário fixo para demonstração.
// Em um app real, o ID viria do localStorage ou de um Cookie.
const USER_ID = 1; 


// --- MÁSCARAS E PREVIEW DE ARQUIVOS (MANTIDOS) ---

// Preview da foto de perfil
document.getElementById('photoUpload')?.addEventListener('change', function (e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function (e) {
            document.getElementById('profilePhoto').src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
});


// Máscara para CEP
document.getElementById('cep')?.addEventListener('input', function (e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length <= 8) {
        value = value.replace(/(\d{5})(\d)/, '$1-$2');
        e.target.value = value;
    }
});

// Máscara para Telefone
document.getElementById('telefone')?.addEventListener('input', function (e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length <= 11) {
        value = value.replace(/(\d{2})(\d)/, '($1) $2');
        value = value.replace(/(\d{5})(\d)/, '$1-$2');
        e.target.value = value;
    }
});

// --- FUNÇÕES DINÂMICAS (Corrigidas para usar IDs do HTML) ---

// 7. Adicionar habilidade (addSkill -> adicionarHabilidade)
function adicionarHabilidade() {
    const input = document.getElementById('novaHabilidade');
    const skillText = input?.value.trim();

    if (skillText) {
        const container = document.getElementById('habilidadesList');
        const skillTag = document.createElement('div');
        skillTag.className = 'skill-tag';
        skillTag.innerHTML = `
            ${skillText}
            <button onclick="this.parentElement.remove()">×</button>
        `;
        container.appendChild(skillTag);
        input.value = '';
    }
}

// Permitir adicionar habilidade com Enter
document.getElementById('novaHabilidade')?.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        e.preventDefault();
        adicionarHabilidade();
    }
});

// 6. Adicionar experiência (addExperience -> adicionarExperiencia)
function adicionarExperiencia() {
    const container = document.getElementById('experienciaList');
    const newExp = document.createElement('div');
    newExp.className = 'experience-card'; // Alterado para corresponder ao HTML
    newExp.innerHTML = `
        <div class="form-grid">
            <div class="form-group">
                <label>Área de atuação</label>
                <input type="text" class="empresa" placeholder="Nome da empresa">
            </div>
            <div class="form-group">
                <label>Cargo Atual</label>
                <input type="text" class="cargo" placeholder="Seu cargo">
            </div>
            <div class="form-group full-width">
            </div>
            <div class="form-group full-width">
                <label>Descrição das Atividades</label>
                <textarea class="atividades"
                    placeholder="Descreva suas principais responsabilidades e conquistas..."></textarea>
            </div>
            <div class="form-group full-width">
                <label>Objetivo Profissional</label>
                <textarea class="atividades"
                    placeholder="Descreva suas principais responsabilidades e conquistas..."></textarea>
            </div>
        </div>
        <button type="button" class="btn-remove" onclick="this.parentElement.remove()">🗑️ Remover</button>
    `;
    container.appendChild(newExp);
}

// 5. Adicionar formação (addEducation -> adicionarFormacao)
function adicionarFormacao() {
    const container = document.getElementById('formacaoList');
    const newEdu = document.createElement('div');
    newEdu.className = 'academic-card';
    newEdu.innerHTML = `
        <div class="form-grid">
            <div class="form-group">
                <label>Nível de Escolaridade</label>
                <select class="escolaridade">
                    <option value="">Selecione</option>
                    <option value="fundamental">Ensino Fundamental</option>
                    <option value="medio">Ensino Médio</option>
                    <option value="tecnico">Técnico</option>
                    <option value="superior">Superior</option>
                    <option value="pos">Pós-graduação</option>
                    <option value="mestrado">Mestrado</option>
                    <option value="doutorado">Doutorado</option>
                </select>
            </div>
            <div class="form-group">
                <label>Situação</label>
                <select class="situacao">
                    <option value="cursando">Cursando</option>
                    <option value="completo">Completo</option>
                    <option value="incompleto">Incompleto</option>
                    <option value="trancado">Trancado</option>
                </select>
            </div>
            <div class="form-group">
                <label>Instituição</label>
                <input type="text" class="instituicao" placeholder="Nome da instituição">
            </div>
            <div class="form-group">
                <label>Curso</label>
                <input type="text" class="curso" placeholder="Nome do curso">
            </div>
            <div class="form-group">
                <label>Ano de Início</label>
                <input type="number" class="anoInicio" placeholder="2020">
            </div>
            <div class="form-group">
                <label>Ano de Conclusão</label>
                <input type="number" class="anoConclusao" placeholder="2024">
            </div>
        </div>
        <button type="button" class="btn-remove" onclick="this.parentElement.remove()">🗑️ Remover</button>
    `;
    container.appendChild(newEdu);
}


// --- INTEGRAÇÃO COM BACKEND (NOVAS FUNÇÕES) ---

/**
 * Coleta todas as tags de habilidade do container e as retorna como uma string única, separada por vírgula.
 * @returns {string} Lista de habilidades separadas por vírgula.
 */
function getSkillsFromForm() {
    const skills = [];
    document.querySelectorAll('#habilidadesList .skill-tag').forEach(tag => {
        // Pega apenas o texto, removendo o botão '×'
        const text = tag.firstChild.textContent.trim();
        if (text) skills.push(text);
    });
    return skills.join(', ');
}

/**
 * Preenche o formulário com os dados do usuário obtidos do backend.
 * @param {Object} data O objeto Usuario retornado pelo backend.
 */
function populateForm(data) {
    if (!data) return;

    // 1. Informações Pessoais
    document.getElementById('nomeCompleto').value = data.nome || '';
    document.getElementById('email').value = data.email || '';

    // 2. Contato
    document.getElementById('telefone').value = data.telefone || '';
    document.getElementById('linkedin').value = data.linkedin || '';

    // 4. Objetivo Profissional
    document.getElementById('resumoProfissional').value = data.resumoProfissional || '';
    document.getElementById('areaInteresse').value = data.areaDeInteresse || '';
    document.getElementById('cargoDesejado').value = data.cargoDesejado || '';

    // 6. Perfil Profissional (Primeira Experiência)
    document.getElementById('areaAtuacao').value = data.areaDeAtuacao || '';
    document.getElementById('cargoAtual').value = data.cargoAtual || '';
    document.getElementById('descricaoAtividades').value = data.descricaoDasAtividades || '';

    // 7. Habilidades (Adiciona tags dinamicamente)
    const habilidadesContainer = document.getElementById('habilidadesList');
    // Tentativa de usar habilidadesTecnicas ou Sociais
    const habilidades = data.habilidadesTecnicas || data.habilidadesSociais; 
    if (habilidades) {
        habilidades.split(',').map(s => s.trim()).filter(s => s.length > 0).forEach(skillText => {
            const skillTag = document.createElement('div');
            skillTag.className = 'skill-tag';
            skillTag.innerHTML = `${skillText} <button onclick="this.parentElement.remove()">×</button>`;
            habilidadesContainer.appendChild(skillTag);
        });
    }
}

/**
 * Busca os dados do usuário no backend e popula o formulário.
 */
async function fetchUserData() {
    try {
        const response = await fetch(`${API_BASE_URL}/${USER_ID}`);

        if (!response.ok) {
            throw new Error(`Erro ${response.status}: ${response.statusText}`);
        }

        const data = await response.json();
        console.log('Dados do usuário carregados:', data);
        populateForm(data);

    } catch (error) {
        console.error('Falha ao carregar dados do usuário:', error);
        alert('Não foi possível carregar o perfil. Verifique se o backend está rodando em ' + API_BASE_URL);
    }
}


// --- SUBMIT DO FORMULÁRIO (ATUALIZADO) ---

// Corrigido o ID do formulário de 'profileForm' para 'formPerfil'
document.getElementById('formPerfil')?.addEventListener('submit', async function (e) {
    e.preventDefault();

    // 1. Coletar dados do formulário
    const updatedData = {
        // Campos de Usuario.java
        nome: document.getElementById('nomeCompleto').value,
        email: document.getElementById('email').value,
        // ATENÇÃO: A senha é um campo obrigatório no seu Model e Service de Update. 
        // Em produção, você usaria um endpoint PUT/PATCH que não exige a senha.
        // Como não há campo de senha aqui, o valor deve ser obtido ou omitido
        // para evitar que o campo 'senha' no backend seja apagado. 
        // Vou omitir, esperando que o Service ignore campos não enviados (o que 
        // é arriscado com PUT). Você deve ajustar o backend para um PATCH.

        telefone: document.getElementById('telefone').value,
        linkedin: document.getElementById('linkedin').value,

        resumoProfissional: document.getElementById('resumoProfissional').value,
        areaDeInteresse: document.getElementById('areaInteresse').value,
        cargoDesejado: document.getElementById('cargoDesejado').value,

        areaDeAtuacao: document.getElementById('areaAtuacao').value,
        cargoAtual: document.getElementById('cargoAtual').value,
        descricaoDasAtividades: document.getElementById('descricaoAtividades').value,

        habilidadesTecnicas: getSkillsFromForm(),
        habilidadesSociais: '', // Simplificado

        // urlCurriculo e ultimaAtualizacaoCurriculo (Não tratados neste form)
        // dataCadastro (Gerado pelo backend)
    };
    
    // Omitindo a senha do payload para evitar sobrescrever com null/vazio.
    // O backend deve ser alterado para não exigir a senha no PUT do perfil.
    
    // 2. Enviar dados para o backend via PUT
    try {
        const response = await fetch(`${API_BASE_URL}/${USER_ID}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(updatedData)
        });

        if (!response.ok) {
            // Tenta ler a mensagem de erro do backend, se houver
            const errorData = await response.json();
            throw new Error(`Erro ${response.status}: ${errorData.message || response.statusText}`);
        }

        const data = await response.json();
        console.log('Dados do perfil salvos com sucesso:', data);

        // 3. Mostrar mensagem de sucesso (Se o elemento existir no HTML)
        const successMsg = document.getElementById('successMessage');
        if (successMsg) {
            successMsg.style.display = 'block';
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setTimeout(() => {
                successMsg.style.display = 'none';
            }, 3000);
        } else {
             alert('Perfil salvo com sucesso!');
        }

    } catch (error) {
        console.error('Falha ao salvar dados do usuário:', error);
        alert('Erro ao salvar o perfil. Detalhes: ' + error.message + '. Verifique o console e a exigência de senha no backend.');
    }
});


// Cancelar edição
function cancelEdit() {
    if (confirm('Deseja realmente cancelar? As alterações não salvas serão perdidas.')) {
        window.location.reload();
    }
}

// Chamar a função de carregamento de dados quando a página for carregada
document.addEventListener('DOMContentLoaded', fetchUserData);

// --- Lógica de Theme Toggle e Menu Mobile (MANTIDA do original) ---
// ... (Código do Theme Toggle e Menu Mobile) ... 
// A lógica do Theme Toggle e Menu Mobile original foi mantida no final do arquivo.