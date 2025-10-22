class contato {
    constructor(nome, email, telefone, tipo, mensagem) {
        this.nome = nome;
        this.email = email;
        this.telefone = telefone;
        this.tipo = tipo;
        this.mensagem = mensagem;
    }

}

function Post(formOrEvent) {
    let form;

    if (formOrEvent && formOrEvent.target && formOrEvent.preventDefault) {
        formOrEvent.preventDefault();
        form = formOrEvent.target;
    } else {
        form = formOrEvent;
    }

    if (!form || !form.elements) {
        console.error('Post: invalid form or event target', formOrEvent);
        return false;
    }

    const get = name => {
        const el = form.elements.namedItem(name);
        return el ? el.value : '';
    };

    let data = new contato(
        get('nome'),
        get('email'),
        get('telefone'),
        get('contato') || get('tipo'),
        get('mensagem')
    );

    console.log('Dados do formulário:', data);

    const contatoTipo = data.tipo || 'contato';
    alert(`Obrigado, sr(a) ${data.nome || 'cliente'}! Sua mensagem foi enviada com sucesso.`);

    form.reset();

    return false;
}

window.Post = Post;