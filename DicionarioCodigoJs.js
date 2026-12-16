// DICIONARIO DE JAVASCRIPT
// Referencia pratica dos principais recursos da linguagem JavaScript e das APIs
// mais comuns do navegador. Os itens estao em ordem alfabetica por nome.
// Cada exemplo fica comentado para este arquivo nao executar dialogs nem alterar paginas.
// Nao existe uma lista finita com literalmente todos os codigos: a linguagem,
// os navegadores, o Node.js e as bibliotecas possuem APIs diferentes e extensas.
//
// Para testar um exemplo, copie o trecho desejado para um arquivo ou pagina apropriada
// e retire // do inicio das linhas de codigo.

// AbortController
// O que faz: permite cancelar operacoes compativeis, como uma requisicao fetch.
// Como usar: crie um controller, passe o signal para a operacao e chame abort().
// Exemplo:
// const controller = new AbortController();
// fetch("/dados", { signal: controller.signal });
// controller.abort();

// Array.from(valor)
// O que faz: cria um array a partir de um iteravel ou objeto parecido com array.
// Como usar: passe uma string, NodeList ou outro valor iteravel.
// Exemplo:
// const letras = Array.from("abc"); // ["a", "b", "c"]

// Array.isArray(valor)
// O que faz: verifica se um valor e um array.
// Como usar: passe o valor; o resultado e true ou false.
// Exemplo:
// Array.isArray([1, 2]); // true

// Array.prototype.at(indice)
// O que faz: retorna o item no indice indicado; aceita indice negativo a partir do fim.
// Como usar: chame no array e informe o indice.
// Exemplo:
// const ultimo = ["a", "b", "c"].at(-1); // "c"

// Array.prototype.concat(array)
// O que faz: combina arrays e retorna um novo array.
// Como usar: chame no primeiro array e passe os outros valores para combinar.
// Exemplo:
// const combinado = [1, 2].concat([3, 4]); // [1, 2, 3, 4]

// Array.prototype.filter(funcao)
// O que faz: cria um array com os itens que atendem a uma condicao.
// Como usar: a funcao recebe cada item e deve retornar true para mante-lo.
// Exemplo:
// const pares = [1, 2, 3, 4].filter(numero => numero % 2 === 0);

// Array.prototype.find(funcao)
// O que faz: retorna o primeiro item que atende a uma condicao, ou undefined.
// Como usar: passe uma funcao que retorne true para o item procurado.
// Exemplo:
// const encontrado = [4, 7, 9].find(numero => numero > 5); // 7

// Array.prototype.forEach(funcao)
// O que faz: executa uma funcao para cada item do array.
// Como usar: passe uma funcao que recebe o item e, opcionalmente, o indice.
// Exemplo:
// ["Ana", "Bia"].forEach(nome => console.log(nome));

// Array.prototype.includes(valor)
// O que faz: verifica se o array contem determinado valor.
// Como usar: passe o valor que deseja procurar; retorna true ou false.
// Exemplo:
// [1, 2, 3].includes(2); // true

// Array.prototype.join(separador)
// O que faz: transforma os itens de um array em uma string.
// Como usar: informe opcionalmente o separador entre os itens.
// Exemplo:
// ["HTML", "CSS", "JS"].join(", "); // "HTML, CSS, JS"

// Array.prototype.map(funcao)
// O que faz: cria um novo array transformando cada item do original.
// Como usar: passe uma funcao que retorna o novo valor de cada item.
// Exemplo:
// const dobrados = [1, 2, 3].map(numero => numero * 2); // [2, 4, 6]

// Array.prototype.pop()
// O que faz: remove e retorna o ultimo item do array original.
// Como usar: chame sem argumentos no array que deseja alterar.
// Exemplo:
// const letras = ["a", "b"];
// const ultima = letras.pop(); // "b"

// Array.prototype.push(valor)
// O que faz: adiciona um ou mais itens ao final do array original.
// Como usar: passe os itens que deseja adicionar.
// Exemplo:
// const numeros = [1, 2];
// numeros.push(3); // [1, 2, 3]

// Array.prototype.reduce(funcao, valorInicial)
// O que faz: acumula os itens do array em um unico resultado.
// Como usar: a funcao recebe acumulador e item; e recomendavel fornecer valor inicial.
// Exemplo:
// const total = [2, 3, 4].reduce((soma, numero) => soma + numero, 0); // 9

// Array.prototype.shift()
// O que faz: remove e retorna o primeiro item do array original.
// Como usar: chame sem argumentos no array que deseja alterar.
// Exemplo:
// const fila = ["primeiro", "segundo"];
// const item = fila.shift(); // "primeiro"

// Array.prototype.slice(inicio, fim)
// O que faz: copia uma parte do array sem alterar o original.
// Como usar: informe o indice inicial e, opcionalmente, o indice final (nao incluido).
// Exemplo:
// const parte = [10, 20, 30, 40].slice(1, 3); // [20, 30]

// Array.prototype.some(funcao)
// O que faz: verifica se pelo menos um item atende a uma condicao.
// Como usar: passe uma funcao que retorna true ou false.
// Exemplo:
// [1, 3, 4].some(numero => numero % 2 === 0); // true

// Array.prototype.sort(funcao)
// O que faz: ordena os itens do array original.
// Como usar: forneca uma funcao comparadora para ordenar numeros corretamente.
// Exemplo:
// const numeros = [10, 2, 30];
// numeros.sort((a, b) => a - b); // [2, 10, 30]

// Array.prototype.splice(inicio, quantidade, itens)
// O que faz: remove, substitui ou insere itens no array original.
// Como usar: informe indice inicial, quantidade a remover e, opcionalmente, itens novos.
// Exemplo:
// const letras = ["a", "c"];
// letras.splice(1, 0, "b"); // ["a", "b", "c"]

// Array.prototype.unshift(valor)
// O que faz: adiciona itens no inicio do array original.
// Como usar: passe os valores que deseja inserir.
// Exemplo:
// const numeros = [2, 3];
// numeros.unshift(1); // [1, 2, 3]

// async
// O que faz: declara uma funcao assincrona, que sempre retorna uma Promise.
// Como usar: escreva async antes de function ou de uma funcao seta.
// Exemplo:
// async function carregar() {
//     return "Pronto";
// }

// await
// O que faz: espera uma Promise terminar e devolve seu resultado.
// Como usar: use dentro de uma funcao async ou em modulo que suporte top-level await.
// Exemplo:
// async function exemplo() {
//     const resposta = await fetch("/dados");
// }

// Boolean(valor)
// O que faz: converte um valor para true ou false.
// Como usar: passe o valor entre parenteses; valores como 0, "", null e undefined viram false.
// Exemplo:
// Boolean("ola"); // true

// break
// O que faz: encerra imediatamente o loop ou switch mais proximo.
// Como usar: escreva dentro de um loop ou switch quando quiser sair dele.
// Exemplo:
// for (const numero of [1, 2, 3]) {
//     if (numero === 2) break;
// }

// callback
// O que faz: e uma funcao passada para outra funcao para ser chamada depois.
// Como usar: passe a funcao como argumento.
// Exemplo:
// function cumprimentar(nome, aoFinal) {
//     console.log(`Ola, ${nome}`);
//     aoFinal();
// }
// cumprimentar("Ana", () => console.log("Concluido"));

// case
// O que faz: define uma opcao dentro de uma estrutura switch.
// Como usar: escreva case seguido do valor e dos comandos daquela opcao.
// Exemplo:
// switch (cor) {
//     case "azul":
//         console.log("Cor escolhida");
//         break;
// }

// catch
// O que faz: recebe e permite tratar um erro capturado por try.
// Como usar: escreva catch (erro) depois do bloco try.
// Exemplo:
// try {
//     JSON.parse("texto invalido");
// } catch (erro) {
//     console.log("Nao foi possivel ler o JSON");
// }

// class
// O que faz: define uma classe, usada como molde para criar objetos.
// Como usar: declare propriedades e metodos; crie objetos com new.
// Exemplo:
// class Pessoa {
//     constructor(nome) {
//         this.nome = nome;
//     }
// }
// const pessoa = new Pessoa("Lia");

// Comentarios
// O que faz: adiciona anotacoes que o JavaScript nao executa.
// Como usar: // para uma linha; /* ... */ para varias linhas.
// Exemplo:
// // Comentario de uma linha
// /* Comentario
//    de varias linhas */

// console.log(valor)
// O que faz: escreve informacoes no console do navegador ou do Node.js.
// Como usar: passe um ou mais valores; e muito usado para testes e depuracao.
// Exemplo:
// console.log("O resultado e", 42);

// const
// O que faz: declara uma variavel que nao pode receber outra atribuicao.
// Como usar: declare e atribua um valor; objetos e arrays declarados com const ainda podem ser alterados.
// Exemplo:
// const cidade = "Recife";

// continue
// O que faz: pula para a proxima repeticao de um loop.
// Como usar: escreva dentro de um loop quando quiser ignorar o restante da repeticao atual.
// Exemplo:
// for (const numero of [1, 2, 3]) {
//     if (numero === 2) continue;
//     console.log(numero);
// }

// Dados e tipos primitivos
// O que fazem: representam valores simples: string, number, bigint, boolean, undefined, symbol e null.
// Como usar: crie valores diretamente e consulte tipos com typeof (com a ressalva de null).
// Exemplo:
// const nome = "Ana"; // string
// const idade = 20; // number
// const ativo = true; // boolean

// Date
// O que faz: cria e consulta datas e horarios.
// Como usar: use new Date() para a data atual ou passe uma data reconhecida.
// Exemplo:
// const agora = new Date();
// const ano = agora.getFullYear();

// Desestruturacao de array
// O que faz: copia itens de um array para variaveis.
// Como usar: coloque variaveis entre colchetes no lado esquerdo da atribuicao.
// Exemplo:
// const [primeiro, segundo] = ["A", "B"];

// Desestruturacao de objeto
// O que faz: copia propriedades de um objeto para variaveis.
// Como usar: coloque os nomes das propriedades entre chaves.
// Exemplo:
// const pessoa = { nome: "Ana", idade: 20 };
// const { nome, idade } = pessoa;

// document.createElement(nomeDaTag)
// O que faz: cria um elemento HTML em memoria.
// Como usar: passe a tag e depois adicione o elemento a pagina.
// Exemplo:
// const paragrafo = document.createElement("p");
// paragrafo.textContent = "Ola!";
// document.body.append(paragrafo);

// document.getElementById(id)
// O que faz: busca o elemento HTML com o id informado.
// Como usar: passe o id como texto, sem #; pode retornar null se nao encontrar.
// Exemplo:
// const titulo = document.getElementById("titulo");

// document.querySelector(seletor)
// O que faz: retorna o primeiro elemento que corresponde a um seletor CSS.
// Como usar: passe um seletor como "#titulo", ".item" ou "p".
// Exemplo:
// const titulo = document.querySelector("#titulo");

// document.querySelectorAll(seletor)
// O que faz: retorna uma lista estatica de todos os elementos que correspondem ao seletor CSS.
// Como usar: passe o seletor e percorra os elementos retornados.
// Exemplo:
// document.querySelectorAll(".item").forEach(item => console.log(item.textContent));

// document.write(conteudo)
// O que faz: escreve conteudo no documento HTML.
// Como usar: passe o texto desejado. Evite apos o carregamento, pois pode substituir a pagina.
// Exemplo:
// document.write("Ola, mundo!");

// do...while
// O que faz: executa um bloco ao menos uma vez e repete enquanto a condicao for verdadeira.
// Como usar: coloque a condicao depois do bloco.
// Exemplo:
// let tentativas = 0;
// do {
//     tentativas++;
// } while (tentativas < 3);

// else
// O que faz: define o caminho alternativo de uma condicao if.
// Como usar: escreva depois do bloco if.
// Exemplo:
// if (idade >= 18) {
//     console.log("Maior de idade");
// } else {
//     console.log("Menor de idade");
// }

// Error
// O que faz: cria um objeto que representa um erro.
// Como usar: use new Error(mensagem) e lance-o com throw.
// Exemplo:
// throw new Error("Ocorreu um problema");

// Event listener: addEventListener(tipo, funcao)
// O que faz: executa uma funcao quando um evento acontece em um elemento.
// Como usar: selecione o elemento, informe o evento e passe a funcao.
// Exemplo:
// document.querySelector("button").addEventListener("click", () => {
//     console.log("Botao clicado");
// });

// event.preventDefault()
// O que faz: impede a acao padrao de um evento, como enviar um formulario.
// Como usar: chame dentro da funcao que trata o evento.
// Exemplo:
// formulario.addEventListener("submit", evento => {
//     evento.preventDefault();
// });

// fetch(url)
// O que faz: inicia uma requisicao HTTP e retorna uma Promise com a resposta.
// Como usar: use await ou .then(); verifique response.ok e leia o corpo, por exemplo com .json().
// Exemplo:
// async function carregarDados() {
//     const resposta = await fetch("/dados.json");
//     if (!resposta.ok) throw new Error("Falha na requisicao");
//     return await resposta.json();
// }

// finally
// O que faz: executa um bloco ao final de try/catch, tenha ocorrido erro ou nao.
// Como usar: escreva finally depois de catch ou diretamente depois de try.
// Exemplo:
// try {
//     console.log("Executando");
// } finally {
//     console.log("Sempre executa");
// }

// for
// O que faz: repete um bloco de codigo, normalmente com contador.
// Como usar: informe inicializacao, condicao e atualizacao.
// Exemplo:
// for (let i = 0; i < 3; i++) {
//     console.log(i);
// }

// for...in
// O que faz: percorre as chaves enumeraveis de um objeto.
// Como usar: use para propriedades de objetos; para arrays, prefira for...of.
// Exemplo:
// const pessoa = { nome: "Ana", idade: 20 };
// for (const chave in pessoa) {
//     console.log(chave, pessoa[chave]);
// }

// for...of
// O que faz: percorre os valores de um iteravel, como array ou string.
// Como usar: declare uma variavel depois de const ou let.
// Exemplo:
// for (const letra of "JS") {
//     console.log(letra);
// }

// Funcao seta (arrow function)
// O que faz: cria uma funcao usando a sintaxe =>.
// Como usar: informe parametros antes de => e o resultado ou bloco depois.
// Exemplo:
// const dobrar = numero => numero * 2;

// function
// O que faz: declara uma funcao reutilizavel.
// Como usar: defina parametros entre parenteses e comandos entre chaves; use return para devolver um valor.
// Exemplo:
// function somar(a, b) {
//     return a + b;
// }

// globalThis
// O que faz: fornece acesso ao objeto global do ambiente atual.
// Como usar: consulte propriedades globais; em navegador, window e globalThis apontam para o global.
// Exemplo:
// console.log(globalThis);

// if...else
// O que faz: executa blocos diferentes conforme uma condicao verdadeira ou falsa.
// Como usar: escreva a condicao entre parenteses e os blocos entre chaves.
// Exemplo:
// if (temperatura > 30) {
//     console.log("Quente");
// } else {
//     console.log("Agradavel ou frio");
// }

// import e export
// O que faz: compartilha codigo entre modulos JavaScript.
// Como usar: exporte valores de um arquivo e importe-os em outro modulo.
// Exemplo:
// // arquivo matematica.js:
// export const dobro = numero => numero * 2;
// // outro arquivo:
// import { dobro } from "./matematica.js";

// instanceof
// O que faz: verifica se um objeto foi criado por determinada classe ou construtor.
// Como usar: escreva objeto instanceof Classe; retorna true ou false.
// Exemplo:
// const data = new Date();
// data instanceof Date; // true

// JSON.parse(texto)
// O que faz: converte uma string JSON em valor JavaScript.
// Como usar: passe uma string JSON valida; trate SyntaxError se o texto puder ser invalido.
// Exemplo:
// const pessoa = JSON.parse('{"nome":"Ana"}');

// JSON.stringify(valor)
// O que faz: converte um valor JavaScript compativel em texto JSON.
// Como usar: passe o objeto, array ou valor que deseja serializar.
// Exemplo:
// const texto = JSON.stringify({ nome: "Ana" }); // '{"nome":"Ana"}'

// let
// O que faz: declara uma variavel cujo valor pode ser reatribuido.
// Como usar: use quando o valor precisara mudar; seu escopo e limitado ao bloco.
// Exemplo:
// let pontos = 0;
// pontos = pontos + 1;

// length
// O que faz: informa o tamanho de uma string ou a quantidade de itens de um array.
// Como usar: consulte a propriedade .length.
// Exemplo:
// "JavaScript".length; // 10
// [10, 20, 30].length; // 3

// localStorage
// O que faz: guarda texto no navegador, persistindo depois de fechar a aba.
// Como usar: use setItem, getItem e removeItem; nao guarde dados secretos.
// Exemplo:
// localStorage.setItem("tema", "escuro");
// const tema = localStorage.getItem("tema");

// Map
// O que faz: armazena pares de chave e valor; as chaves podem ser de qualquer tipo.
// Como usar: use set, get, has e delete.
// Exemplo:
// const mapa = new Map();
// mapa.set("nome", "Ana");
// mapa.get("nome"); // "Ana"

// Math
// O que faz: oferece constantes e funcoes matematicas.
// Como usar: chame metodos como round, floor, ceil, max, min e random.
// Exemplo:
// Math.round(4.6); // 5
// Math.max(3, 8); // 8

// NaN
// O que faz: representa um resultado numerico invalido.
// Como usar: verifique com Number.isNaN(valor), nao com valor === NaN.
// Exemplo:
// Number.isNaN(Number("abc")); // true

// new
// O que faz: cria uma instancia de uma classe ou funcao construtora.
// Como usar: escreva new seguido do construtor e dos argumentos.
// Exemplo:
// const data = new Date();

// null
// O que faz: representa intencionalmente a ausencia de um valor.
// Como usar: atribua null quando quiser indicar que nao ha valor definido.
// Exemplo:
// let selecao = null;

// Number(valor)
// O que faz: converte um valor para o tipo numerico Number.
// Como usar: passe o valor entre parenteses; texto invalido resulta em NaN.
// Exemplo:
// Number("42"); // 42

// Number.isFinite(valor)
// O que faz: verifica se o valor e um numero finito, sem converter tipos.
// Como usar: passe o valor; retorna true ou false.
// Exemplo:
// Number.isFinite(10); // true
// Number.isFinite("10"); // false

// Number.isNaN(valor)
// O que faz: verifica se o valor e exatamente o valor especial NaN.
// Como usar: use para testar resultados de conversoes numericas invalidas.
// Exemplo:
// Number.isNaN(Number("abc")); // true

// Number.parseFloat(texto)
// O que faz: converte o inicio de um texto em numero decimal.
// Como usar: passe o texto; retorna NaN se nao iniciar com numero valido.
// Exemplo:
// Number.parseFloat("12.5 reais"); // 12.5

// Number.parseInt(texto, base)
// O que faz: converte o inicio de um texto em numero inteiro.
// Como usar: informe o texto e, normalmente, a base 10.
// Exemplo:
// Number.parseInt("42", 10); // 42

// Number.prototype.toFixed(casas)
// O que faz: retorna o numero com quantidade fixa de casas decimais.
// Como usar: informe o numero de casas; o resultado e uma string.
// Exemplo:
// (5.5).toFixed(2); // "5.50"

// Number.prototype.toLocaleString(localidade, opcoes)
// O que faz: formata numero conforme uma localidade e opcoes, como moeda.
// Como usar: para moeda, use style: "currency" e o codigo da moeda.
// Exemplo:
// (1234.5).toLocaleString("pt-BR", {
//     style: "currency",
//     currency: "BRL"
// }); // "R$ 1.234,50"

// Object.keys(objeto)
// O que faz: retorna um array com as chaves enumeraveis proprias do objeto.
// Como usar: passe o objeto que deseja consultar.
// Exemplo:
// Object.keys({ nome: "Ana", idade: 20 }); // ["nome", "idade"]

// Object.values(objeto)
// O que faz: retorna um array com os valores enumeraveis proprios do objeto.
// Como usar: passe o objeto que deseja consultar.
// Exemplo:
// Object.values({ nome: "Ana", idade: 20 }); // ["Ana", 20]

// Operadores aritmeticos
// O que fazem: realizam calculos: +, -, *, /, %, **.
// Como usar: coloque os operadores entre valores numericos.
// Exemplo:
// const resultado = 10 + 3 * 2; // 16

// Operador de atribuicao (=)
// O que faz: atribui um valor a uma variavel.
// Como usar: coloque a variavel a esquerda e o valor a direita.
// Exemplo:
// let pontos = 10;

// Operador de coalescencia nula (??)
// O que faz: usa um valor alternativo apenas quando o da esquerda e null ou undefined.
// Como usar: escreva ?? entre o valor opcional e o valor padrao.
// Exemplo:
// const nomeExibido = nome ?? "Sem nome";

// Operador de comparacao
// O que faz: compara valores e retorna true ou false.
// Como usar: use === e !== para comparacao sem conversao implicita; tambem existem >, <, >= e <=.
// Exemplo:
// 5 === 5; // true
// 5 !== "5"; // true

// Operador condicional (ternario)
// O que faz: escolhe entre dois valores com base em uma condicao.
// Como usar: condicao ? valorSeTrue : valorSeFalse.
// Exemplo:
// const situacao = idade >= 18 ? "adulto" : "menor";

// Operador de encadeamento opcional (?.)
// O que faz: acessa uma propriedade ou chama um metodo sem erro se o valor for null ou undefined.
// Como usar: coloque ?. antes do acesso que pode nao existir.
// Exemplo:
// const cidade = pessoa.endereco?.cidade;

// Operadores logicos
// O que fazem: combinam ou invertem condicoes com && (E), || (OU) e ! (NAO).
// Como usar: combine expressoes booleanas.
// Exemplo:
// idade >= 18 && temDocumento;

// Operador typeof
// O que faz: retorna uma string indicando o tipo basico de um valor.
// Como usar: escreva typeof antes do valor ou variavel.
// Exemplo:
// typeof "texto"; // "string"
// typeof 10; // "number"

// Promise
// O que faz: representa o resultado futuro de uma operacao assincrona.
// Como usar: trate o resultado com .then/.catch ou use await dentro de async.
// Exemplo:
// Promise.resolve("pronto").then(resultado => console.log(resultado));

// return
// O que faz: encerra uma funcao e opcionalmente devolve um valor.
// Como usar: escreva seguido do valor que a funcao deve retornar.
// Exemplo:
// function quadrado(numero) {
//     return numero * numero;
// }

// Set
// O que faz: armazena valores unicos, sem repeticoes.
// Como usar: use add para inserir e has para verificar.
// Exemplo:
// const numerosUnicos = new Set([1, 1, 2]);
// numerosUnicos.add(3);

// setInterval(funcao, intervalo)
// O que faz: executa uma funcao repetidamente a cada intervalo aproximado em milissegundos.
// Como usar: guarde o identificador retornado e cancele com clearInterval quando nao precisar mais.
// Exemplo:
// const identificador = setInterval(() => console.log("Repetindo"), 1000);
// clearInterval(identificador);

// setTimeout(funcao, atraso)
// O que faz: agenda uma funcao para executar uma vez apos um atraso aproximado em milissegundos.
// Como usar: guarde o identificador retornado; cancele com clearTimeout se necessario.
// Exemplo:
// const identificador = setTimeout(() => console.log("Executou"), 1000);
// clearTimeout(identificador);

// sessionStorage
// O que faz: guarda texto no navegador durante a sessao da aba.
// Como usar: use setItem, getItem e removeItem; os valores sao strings.
// Exemplo:
// sessionStorage.setItem("etapa", "1");
// const etapa = sessionStorage.getItem("etapa");

// Spread (...)
// O que faz: expande itens de um iteravel ou propriedades enumeraveis de um objeto.
// Como usar: escreva ... antes do array ou objeto em outro array, objeto ou chamada.
// Exemplo:
// const copia = [...[1, 2, 3]];
// const pessoaAtualizada = { ...pessoa, ativa: true };

// String(valor)
// O que faz: converte um valor para texto.
// Como usar: passe o valor entre parenteses.
// Exemplo:
// String(25); // "25"

// String.prototype.includes(texto)
// O que faz: verifica se uma string contem outra.
// Como usar: passe o trecho procurado; retorna true ou false.
// Exemplo:
// "JavaScript".includes("Script"); // true

// String.prototype.replace(valorAntigo, valorNovo)
// O que faz: substitui a primeira ocorrencia encontrada e retorna uma nova string.
// Como usar: informe o trecho antigo e o novo.
// Exemplo:
// (5.5).toFixed(2).replace(".", ","); // "5,50"

// String.prototype.slice(inicio, fim)
// O que faz: retorna uma parte da string sem alterar a original.
// Como usar: informe o indice inicial e, opcionalmente, o final (nao incluido).
// Exemplo:
// "JavaScript".slice(0, 4); // "Java"

// String.prototype.toLowerCase()
// O que faz: retorna uma nova string com letras minusculas.
// Como usar: chame o metodo depois de uma string.
// Exemplo:
// "OLA".toLowerCase(); // "ola"

// String.prototype.toUpperCase()
// O que faz: retorna uma nova string com letras maiusculas.
// Como usar: chame o metodo depois de uma string.
// Exemplo:
// "bom dia".toUpperCase(); // "BOM DIA"

// switch
// O que faz: escolhe entre varios caminhos conforme o valor de uma expressao.
// Como usar: crie casos com case; use break para nao continuar no proximo caso sem querer.
// Exemplo:
// switch (opcao) {
//     case "A":
//         console.log("Escolheu A");
//         break;
//     default:
//         console.log("Opcao desconhecida");
// }

// Symbol
// O que faz: cria um identificador unico, usado principalmente como chave especial de objeto.
// Como usar: crie com Symbol() e use como chave entre colchetes.
// Exemplo:
// const identificador = Symbol("id");
// const objeto = { [identificador]: 123 };

// Template literal
// O que faz: cria strings com interpolacao e suporte a varias linhas.
// Como usar: envolva o texto em crases e insira valores com ${expressao}.
// Exemplo:
// const nome = "Ana";
// const mensagem = `Ola, ${nome}!`;

// this
// O que faz: referencia um contexto cujo valor depende de como a funcao e chamada.
// Como usar: em metodos de objeto, this normalmente aponta para o objeto que chamou o metodo.
// Exemplo:
// const pessoa = {
//     nome: "Ana",
//     apresentar() {
//         return this.nome;
//     }
// };

// throw
// O que faz: lanca um erro ou outro valor e interrompe o fluxo normal.
// Como usar: lance normalmente um objeto Error; trate-o com try/catch.
// Exemplo:
// throw new Error("Entrada invalida");

// try...catch
// O que faz: tenta executar codigo e trata erros lancados durante a execucao.
// Como usar: coloque o codigo em try e o tratamento em catch.
// Exemplo:
// try {
//     JSON.parse("invalido");
// } catch (erro) {
//     console.log("JSON invalido");
// }

// undefined
// O que faz: representa um valor que ainda nao foi definido.
// Como usar: aparece, por exemplo, ao consultar uma propriedade inexistente; evite atribui-lo sem necessidade.
// Exemplo:
// let resultado;
// console.log(resultado); // undefined

// var
// O que faz: declara variavel com escopo de funcao, uma forma antiga de declaracao.
// Como usar: prefira const ou let em codigo novo.
// Exemplo:
// var nomeAntigo = "Exemplo";

// Variaveis
// O que fazem: guardam valores para serem usados e atualizados no programa.
// Como usar: prefira const quando nao reatribuir; use let quando precisar reatribuir.
// Exemplo:
// const nome = "Bia";
// let pontos = 0;
// pontos = pontos + 1;

// while
// O que faz: repete um bloco enquanto a condicao for verdadeira.
// Como usar: garanta que alguma acao altere a condicao para evitar loop infinito.
// Exemplo:
// let contador = 0;
// while (contador < 3) {
//     contador++;
// }

// window.alert(mensagem)
// O que faz: mostra uma mensagem em uma caixa de alerta do navegador.
// Como usar: passe o valor que deseja exibir.
// Exemplo:
// window.alert("Ola!");

// window.confirm(mensagem)
// O que faz: mostra uma confirmacao com OK e Cancelar.
// Como usar: o retorno e true para OK e false para Cancelar.
// Exemplo:
// const confirmou = window.confirm("Deseja continuar?");

// window.prompt(mensagem)
// O que faz: solicita um valor digitado no navegador.
// Como usar: guarde o retorno em uma variavel; retorna string ou null.
// Exemplo:
// const nome = window.prompt("Nome:");
