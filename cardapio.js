
var nome;

alert("Seja bem-vindo!");
nome = prompt("Qual seu nome?");

var opcao, tamanho, valor;
valor = 0;

opcao = parseInt(prompt(`Escolha o tamanho da pizza:
    1 - Pequena (R$ 30,00)
    2 - Média (R$ 45,00)
    3 - Grande (R$ 60,00)
    4 - Família (R$ 80,00)`));

switch (opcao) {
    case 1:
        alert("Você escolheu a pizza pequena");
        tamanho = "Pequena";
        valor += 30;
        break;

    case 2:
        alert("Você escolheu a pizza média");
        tamanho = "Média";
        valor += 45;
        break;

    case 3:
        alert("Você escolheu a pizza grande");
        tamanho = "Grande";
        valor += 60;
        break;

    case 4:
        alert("Você escolheu a pizza tamanho família");
        tamanho = "Família";
        valor += 80;
        break;

    default:
        alert("Opção inválida, tente novamente");
}

var sabor;

sabor = parseInt(prompt(`Escolha o sabor da pizza:
    1 - Mussarela + R$ 0,00
    2 - Calabresa + R$ 0,00
    3 - Frango com catupiry + R$ 5,00
    4 - Portuguesa + R$ 8,00`));

switch (sabor) {
    case 1:
        alert("Você escolheu a pizza de mussarela");
        sabor = "Mussarela";
        break;

    case 2:
        alert("Você escolheu a pizza de calabresa");
        sabor = "Calabresa";
        break;

    case 3:
        alert("Você escolheu a pizza de frango com catupiry");
        sabor = "Frango com catupiry";
        valor += 5;
        break;

    case 4:
        alert("Você escolheu a pizza portuguesa");
        sabor = "Portuguesa";
        valor += 8;
        break;

    default:
        alert("Opção inválida, tente novamente");
}

var adicionais, borda, refrigerante;
adicionais = 0;

if (confirm("Deseja adicionar refrigerante (R$ 8,00)?")) {
    alert("Refrigerante adicionado ao pedido");
    adicionais += 8;
    refrigerante="Sim";
} else {
    alert("Refrigerante não foi adicionado ao pedido");
    refrigerante="Não";
}

if (confirm("Deseja adicionar borda recheada (R$ 10,00)?")) {
    alert("Borda recheada adicionada ao pedido");
    adicionais += 10;
    borda="Sim";
} else {
    alert("Borda recheada não foi adicionada ao pedido");
    borda="Não";
}

var entrega_valor, endereço, entrega;
entrega = parseInt(prompt(`Qual será a forma de entrega:
    1 - Entrega a domicílio (R$ 7,00)
    2 - Retirada no estabelecimento (R$ 0,00)`));

switch (entrega) {
    case 1:
        alert("A entrega será feita a domicílio");
        entrega_valor = 7;
        entrega="Domicílio"
        endereço=prompt("Qual seu endereço")
        break;

    case 2:
        alert("Você deverá retirar a pizza em nosso estabelecimento aproximadamente 45 minutos após o pedido");
        entrega="Retirar no estabelecimento"
        endereço="Pizzaria Pirinpinpinbles"
        entrega_valor = 0;
        break;

    default:
        alert("Opção inválida");
        entrega = 0;
}

var subtotal, total;
subtotal = valor + adicionais + entrega_valor;
total=subtotal;

var pagamento, tipo_pagamento, desconto;

pagamento = parseInt(prompt(`Qual será a forma de pagamento:
    1 - PIX (10% de desconto)
    2 - Dinheiro (5% de desconto)
    3 - Cartão de débito (sem alteração)
    4 - Cartão de crédito (3% de acréscimo)`));

switch (pagamento) {
    case 1:
        alert("Pagamento via PIX: 10% de desconto");
        desconto = total * 0.10;
        total = total * 0.90;
        tipo_pagamento="PIX";
        break;

    case 2:
        alert("Pagamento em dinheiro: 5% de desconto");
        desconto = total * 0.05;
        total = total * 0.95;
        tipo_pagamento="Dinheiro";
        break;

    case 3:
        alert("Pagamento no cartão de débito");
        desconto = "Não há desconto"
        tipo_pagamento="Cartão de débito";
        break;

    case 4:
        alert("Pagamento no cartão de crédito: 3% de acréscimo");
        desconto = total * 0.03;
        desconto = "Haverá um acrescimo de R$"+desconto;
        total = total * 1.03;
        tipo_pagamento="Cartão de crédito";
        break;

    default:
        alert("Forma de pagamento inválida");
}


if (confirm("Seu pedido: \n Cliente: "+ nome +"\n Tamanho: "+tamanho+"\n Sabor: "+sabor+"\n Borda recheada: "+borda+"\n Refrigerante: "+refrigerante+"\n Recebimento: "+entrega+"\n endereço: "+endereco+"\n Pagamento: "+tipo_pagamento+"\n Subtotal: "+subtotal+"\n Desconto: "+desconto+"\n Total: "+total+"\n Deseja confirmar o pedido?")){
        alert("Pedido realizado")
    }else{
        alert("Pedido cancelado")
    }
