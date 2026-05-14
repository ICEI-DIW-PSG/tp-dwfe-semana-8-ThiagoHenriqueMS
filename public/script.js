function carregarDados() {

    const catalogo = {
        "itens": [
            {
                "id": 1,
                "titulo": "Prison Break",
                "tipo": "série",
                "ano": 2005,
                "generos": ["crime", "ação", "drama", "suspense"],
                "nota": 9,
                "assistido": true
            },
            {
                "id": 2,
                "titulo": "Breaking Bad",
                "tipo": "série",
                "ano": 2008,
                "generos": ["drama", "suspense", "crime"],
                "nota": 9.8,
                "assistido": true
            },
            {
                "id": 3,
                "titulo": "Dark",
                "tipo": "série",
                "ano": 2005,
                "generos": ["ficção científica", "drama", "suspense"],
                "nota": 10,
                "assistido": true

            },
            {
                "id": 4,
                "titulo": "Godzilla Minus One",
                "tipo": "filme",
                "ano": 2023,
                "generos": ["terror", "ação", "drama", "aventura", "ficção científica"],
                "nota": 9.5,
                "assistido": false

            },
            {
                "id": 5,
                "titulo": "Senhor dos Anéis",
                "tipo": "filme",
                "ano": 2003,
                "generos": ["fantasia", "ação", "aventura"],
                "nota": 9,
                "assistido": false
            },
            {
                "id": 6,
                "titulo": "La casa de papel",
                "tipo": "série",
                "ano": 2017,
                "generos": ["Assalto", "drama", "ação", "suspense", "aventura", "ficção policial"],
                "nota": 8.5,
                "assistido": false
            }
        ]
    }

    console.log(catalogo);
    console.log(catalogo.itens[0].titulo);
    console.log(catalogo.itens[4].ano);
    if (catalogo.itens[2].generos.length >= 2)
        console.log(catalogo.itens[2].generos[1]);

    var divOutput = document.getElementById("output");
    divOutput.innerHTML += `<h2>O total de itens é: ${catalogo.itens.length}</h2>`;
    var contFilme = 0;
    var contSerie = 0;
    for (let i = 0; i < catalogo.itens.length; i++) {

        if (catalogo.itens[i].tipo == "filme")
            contFilme++;
        else
            contSerie++
    }
    divOutput.innerHTML += `<h2> O total de filmes é: ${contFilme}</h2>`;
    divOutput.innerHTML += `<h2> O total de séries é: ${contSerie}</h2>`;

    var contNãoAssistidos = 0;
    for (let i = 0; i < catalogo.itens.length; i++) {
        if (catalogo.itens[i].assistido == false)
            contNãoAssistidos++;
    }
    divOutput.innerHTML += `<h2> O total de não assistidos é: ${contNãoAssistidos}`;
    var soma = 0;
    var media;
    for (let i = 0; i < catalogo.itens.length; i++) {
        soma += catalogo.itens[i].nota;
    }
    media = soma / catalogo.itens.length;
    divOutput.innerHTML += `<h2> A média das notas é: ${media.toFixed("2")}`;
    var maior1 = 0;
    var maior2 = 0;
    var maior3 = 0;
    var tituloMaior1;
    var tituloMaior2;
    var tituloMaior3;

    for (let i = 0; i < catalogo.itens.length; i++) {
        if (catalogo.itens[i].nota > maior1) {
            maior1 = catalogo.itens[i].nota;
            tituloMaior1 = catalogo.itens[i].titulo;
        }
        for (let i = 0; i < catalogo.itens.length; i++) {

            if (catalogo.itens[i].nota > maior2 && catalogo.itens[i].nota < maior1) {
                maior2 = catalogo.itens[i].nota;
                tituloMaior2 = catalogo.itens[i].titulo;
            }
        }
        for (let i = 0; i < catalogo.itens.length; i++) {

            if (catalogo.itens[i].nota > maior3 && catalogo.itens[i].nota < maior2) {
                maior3 = catalogo.itens[i].nota;
                tituloMaior3 = catalogo.itens[i].titulo;
            }
        }

    }
    divOutput.innerHTML += `<h2> 1º ${tituloMaior1} - ${maior1}`;
    divOutput.innerHTML += `<h2> 2º ${tituloMaior2} - ${maior2}`;
    divOutput.innerHTML += `<h2> 3º ${tituloMaior3} - ${maior3}`;

    for (let i = 0; i < catalogo.itens.length; i++) {
        console.log(catalogo.itens[i].titulo);  
    }
    console.log(media);


}

