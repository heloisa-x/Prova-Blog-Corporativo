document.getElementById('btnEnviar').addEventListener('click', function() {
    const form = document.getElementById('formContato');
    
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const telefone = document.getElementById('telefone').value || "Não informado";
    const dataNascimento = document.getElementById('dataNascimento').value || "Não informado";
    const ondeConheceu = document.getElementById('ondeConheceu').value;
    const mensagem = document.getElementById('mensagem').value || "Sem mensagem";

    document.getElementById('confNome').innerText = nome;
    document.getElementById('confEmail').innerText = email;
    document.getElementById('confTelefone').innerText = telefone;
    document.getElementById('confData').innerText = dataNascimento;
    document.getElementById('confConheceu').innerText = ondeConheceu;
    document.getElementById('confMensagem').innerText = mensagem;

    document.getElementById('areaFormulario').style.display = 'none';
    document.getElementById('confirmacaoDados').style.display = 'block';
});

document.getElementById('btnConfirmar').addEventListener('click', function() {
    alert("Formulário enviado com sucesso para a base do Cosmos News!");
    
    document.getElementById('formContato').reset();
    document.getElementById('areaFormulario').style.display = 'block';
    document.getElementById('confirmacaoDados').style.display = 'none';
});