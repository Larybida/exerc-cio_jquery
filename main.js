$(document).ready(function() {

    $('form').on('submit', function(e) {
        e.preventDefault();
        const novaTarefa = $('#nova-tarefa').val();
        const novoItem = $(`<li></li>`);
        $(`
            <a href="">${novaTarefa}</a>
                <button type="reset">Excluir</button>
        `).appendTo(novoItem);
        $(novoItem).appendTo('ul');
        $('#nova-tarefa').val('');
    })

    $('.lista-de-afazeres').on('click', 'a', function(e) {
        e.preventDefault();
        $(this).toggleClass('link-riscado')
    })

    $('.lista-de-afazeres').on('click', 'button', function(e) {
        e.preventDefault();
        $(this).closest('li').remove();
    })
    
})