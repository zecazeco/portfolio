// Banco único de projetos. A home lista nesta ordem, e os filtros
// (src/data/areas.ts) mostram só os projetos de cada área.
// Capa e galeria vêm da pasta public/midia/<slug>/ (ver media.ts).

export type Area = "xr" | "web3d" | "frontend" | "games" | "visuals";

export type CaseStudy = {
  /** Para projetos próprios, que nascem de uma ideia e não de um problema */
  ideia?: string;
  contexto?: string;
  papel?: string;
  desafio?: string;
  solucao?: string;
  comoFunciona?: string;
  resultado?: string;
};

export type Project = {
  slug: string;
  title: string;
  /** Uma frase para o card */
  summary: string;
  year: string;
  areas: Area[];
  stack: string[];
  clients?: string[];
  /** Destaque curto (prêmio, status) mostrado no card */
  badge?: string;
  /** Sob NDA: aparece só em texto, sem imagens nem vídeos */
  nda?: boolean;
  links?: { label: string; href: string }[];
  caseStudy?: CaseStudy;
  /** Rascunho: fica fora do site até ter conteúdo */
  draft?: boolean;
};

export const projects: Project[] = [
  {
    slug: "meta-xr-hackathon-2021",
    title: "BoDyGame",
    summary: "Jogo de dança em realidade aumentada, controlado pelo corpo. Vencedor do Meta XR Hackathon 2021.",
    year: "2021",
    areas: ["xr"],
    stack: ["Meta Spark AR"],
    badge: "Vencedor · América Latina",
    caseStudy: {
      contexto:
        "O Meta XR Hackathon desafiou criadores do mundo todo a usar a ferramenta de realidade aumentada da Meta para criar experiências imersivas e efeitos interativos. O BoDyGame concorreu na trilha de Hand & Body Tracking, voltada a experiências controladas só pelos movimentos do corpo ou pelos gestos das mãos.",
      solucao:
        "Um jogo de dança em que cada passo é uma pose definida por pontos na tela. Para pontuar, o jogador se move até que os pontos do corpo rastreados pela câmera coincidam com os da pose.",
      resultado: "Vencedor do hackathon, eleito o melhor filtro de realidade aumentada da América Latina.",
    },
    links: [
      { label: "Instagram", href: "https://www.instagram.com/zeco.lab/" },
    ], 
  },
  {
    slug: "meta-storytelling-ar-2023",
    title: "Reality Explorer",
    summary: "Efeito de AR narrativo em que um robô mostra a pessoa em realidades paralelas. 2º lugar geral no Meta Storytelling with AR Hackathon 2023.",
    year: "2023",
    areas: ["xr"],
    stack: ["Meta Spark AR"],
    badge: "2º lugar geral",
    caseStudy: {
      contexto:
        "Desafio de efeitos de AR narrativos, realizado em 2023 pela Lenslist com a Meta Spark: contar uma história completa no Meta Spark, com objetos 3D interativos e pelo menos três cenas.",
      papel:
        "Efeito criado em parceria com @sarahramos.ar, responsável pelo 3D e pela narração. Fiquei com a programação, a lógica, os shaders e a arquitetura do efeito.",
      solucao:
        "Um robô que mostra à pessoa como seriam as realidades paralelas dela: uma TV exibe mundos diferentes, todos com o rosto de quem está usando o efeito.",
      resultado: "2º lugar geral no hackathon.",
    },
    links: [
      { label: "Instagram", href: "https://www.instagram.com/zeco.lab/" },
    ],    
  },
  {
    slug: "ancap-vr-treinamento",
    title: "Treinamento em VR — Ancap",
    summary: "Treinamento em realidade virtual para os colaboradores dos postos da Ancap, no Uruguai, feito em Unity para Meta Quest.",
    year: "2023",
    areas: ["xr"],
    stack: ["Unity", "C#", "Meta Quest"],
    clients: ["Ancap"],
    caseStudy: {
      contexto:
        "Projeto da Govak Reality para a Ancap, rede de postos de combustível do Uruguai, que precisava treinar os colaboradores nas situações do dia a dia dos postos.",
      papel: "Fiquei com a programação, as interações e a arquitetura da experiência. Os modelos 3D foram feitos por outra pessoa da equipe.",
      solucao:
        "Uma experiência em VR, criada em Unity para Meta Quest, que simula essas situações de forma prática e interativa, para o colaborador aprender fazendo. O foco não foi o realismo extremo dos gráficos, e sim a clareza, a usabilidade e a eficiência em transmitir o conteúdo.",
    },
  },  
  {
    slug: "formula-e-gen3",
    title: "Quiz 3D Gen3 — Formula E",
    summary: "Jogo 3D com quiz no navegador para apresentar o carro Gen3 da Formula E ao público dos autódromos.",
    year: "2023",
    areas: ["web3d", "games"],
    stack: ["Three.js", "Vue", "Vite", "GSAP"],
    clients: ["Formula E"],
    caseStudy: {
      contexto:
        "Projeto da Govak Reality para a Formula E: apresentar o Gen3, a nova geração do carro, ao público nos autódromos. A experiência premiava os participantes com prêmios exclusivos, produtos autografados e até viagens para corridas futuras.",
      papel: "Fiquei com a programação e as interações.",
      solucao:
        "Um jogo 3D com quiz, feito em Three.js com Vue e Vite, que roda direto no navegador com renderização de alta qualidade, sem precisar baixar nada.",
    },
  },  
  {
    slug: "word-fleet",
    title: "Word Fleet",
    summary: "Batalha naval encontra Wordle: game multiplayer em tempo real no navegador, sem cadastro — é só mandar o link.",
    year: "2026",
    areas: ["games", "frontend"],
    stack: ["Vue", "Firebase"], 
    badge: "Beta",
    caseStudy: {
      ideia:
        "Planejei e comecei o Word Fleet há dois anos, para testar a sincronização em tempo real do Firestore do Firebase. Agora, com a ajuda de IA, terminei o jogo e lancei pela VanGrog, o meu estúdio independente.",
      comoFunciona:
        "Cada jogador esconde três palavras secretas, de 3, 4 e 5 letras, num tabuleiro de 10×10. Na sua vez, escolhe uma casa e uma letra, e a cor da resposta (verde, amarelo, roxo ou cinza) serve de pista. Vence quem encontrar primeiro as 12 letras do adversário. Não há servidor nem funções na nuvem: os dois navegadores sincronizam a partida direto pelo Firestore, e para convidar alguém basta mandar o link, sem criar conta.",
    },
    links: [
      { label: "Jogar", href: "https://wordfleet.vangrog.com/" },
      { label: "Página do jogo", href: "https://vangrog.com/games/word-fleet/" },
    ],
  },
  {
    slug: "mapas-nova-petropolis",
    title: "Mapas de Risco de Nova Petrópolis",
    summary: "Mapas interativos feitos com imagens de satélite que mostram onde o terreno pode deslizar, como a cidade cresce e o que acontece com a mata.",
    year: "2026",
    areas: ["frontend", "web3d"],
    stack: ["MapLibre GL", "JavaScript", "HTML/CSS", "Sentinel-2", "Landsat", "Google Earth Engine"],
    badge: "Open source",
    caseStudy: {
      ideia:
        "Em maio de 2024, as chuvas extremas no Rio Grande do Sul provocaram centenas de deslizamentos em Nova Petrópolis. Olhando as imagens de satélite, muitos deles aconteceram em lugares parecidos: encostas íngremes, terrenos côncavos que juntam água, beiras de estrada e áreas onde a mata tinha sido cortada. A ideia foi usar essas pistas, que já eram visíveis antes do desastre, para apontar quais outras encostas do município têm as mesmas características, e mostrar isso num site simples, que um morador, a Defesa Civil ou quem passa pelas rodovias consiga entender sem saber nada de geoprocessamento.",
      comoFunciona:
        "Primeiro, o município foi dividido numa grade de pontos de 30 m. Para cada ponto, juntei dados gratuitos de satélite: o relevo (inclinação, forma da encosta e por onde a água escorre), o que cobre o solo hoje e como a mata mudou desde os anos 1980. Depois, um modelo estatístico comparou os pontos que deslizaram em 2024 com os que não deslizaram e aprendeu quais combinações de características aparecem mais nos deslizamentos. Com isso, ele dá uma nota de atenção a cada encosta do município, e as notas mais altas viram as cores do mapa. Para saber se o modelo acerta de verdade, e não só decora, cada parte do município foi avaliada por um modelo que não tinha visto os deslizamentos daquela parte. A mesma lógica gera os outros três mapas: os trechos da BR-116 e da RS-235 mais sujeitos a queda de barreira, o crescimento da cidade desde 1985 com a tendência para os próximos 10 anos, e a mata e as plantações desde 2001. Tudo é publicado como um site estático em MapLibre GL, sem servidor: dá para trocar entre satélite e mapa, ver em 3D com o relevo, animar os anos e buscar uma localidade.",
      resultado:
        "As encostas marcadas ocupam 16% do município e reuniram 73% dos 335 deslizamentos de 2024 mapeados pelo Serviço Geológico do Brasil, testados em áreas que o modelo não tinha visto. Nas áreas de atenção muito alta houve 7 vezes mais deslizamentos que a média. A tendência de crescimento, testada no passado, acertou a região de 60% do que virou cidade de 2016 a 2021.",
    },
    links: [
      { label: "Ver mapas", href: "https://zecazeco.github.io/mapas-nova-petropolis/" },
      { label: "GitHub", href: "https://github.com/zecazeco/mapas-nova-petropolis" },
    ],
  },
  {
    slug: "earth-jukebox",
    title: "Earth Jukebox",
    summary: "App web que transforma o mapa de temperatura da NASA em música: você escolhe uma cidade e ouve o clima dela mudar de 1950 a 2023.",
    year: "2026",
    areas: ["frontend", "visuals"],
    stack: ["JavaScript", "HTML/CSS", "Tone.js", "d3", "NASA POWER API"],
    badge: "NASA Space Apps 2026",
    caseStudy: {
      contexto:
        "Projeto em equipe para o NASA Space Apps Challenge 2026, no desafio \"The Earth Information Jukebox\", que pedia para transformar dados da NASA sobre a Terra em som. O app foi pensado para pessoas cegas e com baixa visão, mas é aberto a todos: tudo o que o mapa e o gráfico mostram também pode ser ouvido.",
      papel:
        "Equipe de quatro pessoas. Além de conceber a ideia, fiquei com a programação e o mapeamento dos dados para o som.",
      solucao:
        "Um app web pensado primeiro para o celular. A pessoa escolhe uma cidade pelo GPS ou pelo nome e ouve os anos de 1950 a 2023 em cerca de 2 minutos e 40 segundos. O que toca é quanto cada ano foi mais quente ou mais frio que a média de 1951 a 1980 daquele mesmo lugar. O piano acompanha a temperatura. Um órgão grave e cordas vão se somando conforme o CO₂ aumenta, e uma kalimba toca a chuva. Anos recordes e secas ganham um card e um destaque no som.",
      comoFunciona:
        "O site traz uma imagem por ano do mapa de anomalias de temperatura da NASA (GISTEMP v4). No navegador, a latitude e a longitude da cidade viram um pixel do mapa. A cor desse ponto é comparada com a legenda do próprio mapa e vira um número, com precisão de cerca de 0,1 °C. Esses valores escolhem quais loops gravados tocam em cada ano. A chuva vem ao vivo da API NASA POWER, e o CO₂ vem da série histórica da NOAA. Na acessibilidade, tudo funciona pelo teclado e um leitor de tela anuncia a cidade, o ano e os eventos. Voltar no tempo funciona como rebobinar uma fita: a música toca ao contrário. O código foi desenvolvido com apoio de IA, e o conceito, o mapeamento musical e o design foram definidos pela equipe.",
    },
    links: [
      { label: "Ouvir", href: "https://zecazeco.github.io/NASAspaceappschallenge/" },
      { label: "GitHub", href: "https://github.com/zecazeco/NASAspaceappschallenge" },
    ],
  },
  {
    slug: "pinterest-cats-crochet-hats",
    title: "Cats in Crochet Hats — Pinterest UK",
    summary: "Filtro de AR para Instagram e TikTok que coloca gatinhos com touquinhas de crochê na câmera, para uma campanha do Pinterest UK.",
    year: "2024",
    areas: ["xr"],
    stack: ["Meta Spark AR", "Effect House"],
    clients: ["Pinterest UK"],
    caseStudy: {
      contexto:
        "Projeto da Govak Reality para o Pinterest UK: um filtro de AR para uma campanha de marketing, com versões para Instagram e TikTok.",
      papel:
        "Fiquei com a programação e a montagem do efeito nas duas plataformas, incluindo a animação dos modelos. Os modelos 3D foram feitos por outra pessoa da equipe.",
      solucao:
        "Um efeito que coloca gatinhos com touquinhas de crochê direto na câmera de quem usa. A animação dos gatos é procedural: os bones dos modelos 3D são movidos por código, sem animações prontas.",
    },
  },
  {
    slug: "rayhelper",
    title: "RayHelper",
    summary: "Protótipo em AR que ajuda pessoas com deficiência visual a se locomover, com um aviso sonoro quando há um obstáculo no caminho.",
    year: "2022",
    areas: ["xr"],
    stack: ["Unity", "C#", "Niantic Lightship"],
    badge: "Protótipo",
    caseStudy: {
      ideia:
        "Um protótipo de ferramenta para ajudar pessoas com algum tipo de deficiência visual a se locomover, avisando quando um obstáculo entra no caminho.",
      comoFunciona:
        "O Real Time Meshing do Lightship cria as malhas 3D do ambiente em tempo real: basta apontar a câmera para os objetos. Sobre essas malhas, raycasts na Unity rastreiam nove posições ao redor da câmera, e um sinal sonoro avisa quando algum obstáculo entra no caminho da pessoa.",
    },
  },
  {
    slug: "john-deere-vr-lancamento",
    title: "Lançamento em VR — John Deere",
    summary: "Experiência em VR para o lançamento de um novo produto da John Deere em uma feira, com a máquina trabalhando no meio da plantação.",
    year: "2026",
    areas: ["xr"],
    stack: ["Unity", "C#", "Meta Quest"],
    clients: ["John Deere"],
    nda: true,
    caseStudy: {
      contexto: "Projeto da Govak Reality para a John Deere: o lançamento de um novo produto em uma feira.",
      papel: "Fiquei com a programação e as interações da experiência. Os modelos 3D foram feitos por outra pessoa da equipe.",
      solucao:
        "Uma experiência em VR, criada em Unity para Meta Quest, que coloca o visitante no meio de uma plantação com o novo produto trabalhando. Animações, destaques e cards explicativos apresentam cada melhoria do produto.",
    },
  },  
  {
    slug: "guided-by-nothing",
    title: "Guided by Nothing",
    summary: "Jogo de exploração para PC: sem mapa, sem guia, ninguém dizendo para onde ir.",
    year: "2026",
    areas: ["games"],
    stack: ["Unity", "C#"],
    badge: "Em desenvolvimento",
    caseStudy: {
      ideia:
        "Um jogo sobre caminhar e lembrar. O jogador é um viajante solitário que atravessa um mundo silencioso, guiado só pelo rumo e pelas próprias sensações, sem mapa e sem destino final.",
    },
    links: [{ label: "Página do jogo", href: "https://vangrog.com/games/guided-by-nothing/" }],
  },
  {
    slug: "troca-criptos",
    title: "Troca Criptos",
    summary: "Compara criptomoedas com o bitcoin e o ethereum ao longo do tempo para mostrar o melhor momento de troca.",
    year: "2022",
    areas: ["frontend"],
    stack: ["React", "TypeScript", "Vite", "Recharts", "Vitest"],
    caseStudy: {
      ideia:
        "Eu tinha algumas criptomoedas menores e queria saber quando valia mais a pena trocá-las por bitcoin ou ethereum. Para isso, o que importa não é o preço em dólar, e sim quanto cada moeda vale em BTC ou ETH comparado com o próprio histórico. A primeira versão foi um app em React Native com Firebase, em 2022; em 2026 refiz o projeto como aplicação web em React e Vite.",
      comoFunciona:
        "Para cada moeda, o app mostra quanto ela vale hoje em BTC e em ETH e em quantos % dos dias do período ela valia menos do que hoje. Quando esse percentil passa do limite escolhido, aparece o sinal de bom momento para trocar. Os dados vêm das APIs públicas da Binance e da CoinGecko, com cache no navegador, e a lista de moedas fica salva só no navegador, sem servidor nem login. Os cálculos têm testes com Vitest. O sinal é só uma comparação com o histórico, não uma recomendação de investimento.",
    },
    links: [
      { label: "Ver demo", href: "https://zecazeco.github.io/troca-criptos/" },
      { label: "GitHub", href: "https://github.com/zecazeco/troca-criptos" },
    ],
  },
  {
    slug: "app-controle-de-vendas",
    title: "App de controle de vendas",
    summary: "App Android de controle de caixa para uma padaria, em uso diário desde 2021 sem precisar de manutenção.",
    year: "2021",
    areas: ["frontend"],
    stack: ["Angular", "Ionic", "Firebase"],
    nda: true,
    caseStudy: {
      contexto:
        "Uma padaria precisava de um registro simples do caixa: quanto entrava a cada dia e quanto saía em pagamentos a fornecedores.",
      solucao:
        "Um app Android, feito em Angular e Ionic, em que os operadores lançam as entradas do caixa e as compras de produtos. Os lançamentos ficam salvos no Firebase, e o dono passa a ter um histórico de todo o movimento.",
      resultado: "Em uso diário desde 2021, sem precisar de manutenção.",
    },
  },  
  {
    slug: "lista-campeonatos",
    title: "Lista de campeonatos",
    summary: "Aplicação em React e TypeScript que lista campeonatos, times e confrontos, com testes por componente.",
    year: "2021",
    areas: ["frontend"],
    stack: ["React", "TypeScript", "React Router", "Jest", "Testing Library"],
    caseStudy: {
      ideia:
        "Começou em 2021 como um estudo de React e TypeScript: uma aplicação que lista campeonatos, os times de cada um e os confrontos entre eles. Em 2026 voltei ao projeto: a API original tinha saído do ar, então troquei por um backend simulado, refiz o layout com CSS próprio no lugar do Material UI e coloquei a demo de volta no ar.",
      comoFunciona:
        "São três telas com React Router: campeonatos, confrontos e times de cada campeonato. Os dados passam por um hook genérico, o useApi, que cuida dos estados de carregando, erro e lista vazia. O backend simulado responde às mesmas rotas da API antiga, com um pequeno atraso, e as telas funcionam como se falassem com um servidor de verdade. Cada componente tem testes com Jest e Testing Library, e a demo é publicada no GitHub Pages.",
    },
    links: [
      { label: "Ver demo", href: "https://zecazeco.github.io/lista-campeonatos/" },
      { label: "GitHub", href: "https://github.com/zecazeco/lista-campeonatos" },
    ],
  },  
  {
    slug: "formigas-musica",
    title: "Formigas podem fazer música?",
    summary: "Sonificação de uma trilha de formigas: o movimento delas vira notas, e cada cor de folha toca um instrumento.",
    year: "2026",
    areas: ["visuals"],
    stack: ["TouchDesigner"],
    caseStudy: {
      ideia:
        "Uma pergunta simples: dá para transformar o movimento das formigas em música? Foi também a minha primeira experiência com TouchDesigner.",
      comoFunciona:
        "Peguei o vídeo de uma trilha de formigas e isolei as formigas e as folhas na imagem. O movimento delas vira notas, e cada cor de folha foi associada a um instrumento diferente. O resultado é uma pequena sonificação do movimento das formigas.",
    },
  },
  {
    slug: "portfolio",
    title: "Este portfólio",
    summary: "Site estático em Next.js com um banco único de projetos, uma vitrine para cada área e um shader de curvas de nível no topo.",
    year: "2026",
    areas: ["frontend", "web3d"],
    stack: ["Next.js", "React", "TypeScript", "Three.js"],
    caseStudy: {
      ideia:
        "Um portfólio que se adapta à vaga. Cada projeto é cadastrado uma vez, com as áreas a que pertence, e a lista pode ser filtrada por área: XR, games, WebGL, front-end e visuals. O filtro vai junto no link, como em vangrog.com/jlhaas/?front, e cada vaga recebe um link focado no que importa para ela. Desenvolvido com apoio de IA, com a arquitetura e as decisões de design definidas por mim.",
      comoFunciona:
        "O site é gerado como HTML estático em Next.js e TypeScript e publicado na Netlify, em vangrog.com/jlhaas. No topo, um shader em Three.js desenha curvas de nível que se curvam em volta do mouse. Ele roda a no máximo 30 fps, só enquanto está visível na tela, e mostra um quadro parado em celulares ou para quem prefere menos movimento. As imagens e vídeos de cada projeto são lidos sozinhos da pasta dele, e cada projeto tem a própria prévia ao ser compartilhado. Projetos sob NDA aparecem só em texto, com uma capa padrão.",
    },
    links: [{ label: "GitHub", href: "https://github.com/zecazeco/portfolio" }],
  }, 
  {
    slug: "jovem-guerreiro",
    title: "Aventura Solo — Jovem Guerreiro",
    draft: true, // fora do portfólio por enquanto; a página fica em vangrog.com
    summary: "Aventura em texto escrita aos 14 anos, virou jogo web com motor open source para criar novas aventuras.",
    year: "2021",
    areas: ["games", "frontend"],
    stack: ["JavaScript", "HTML/CSS"],
    badge: "Open source",
    caseStudy: {
      ideia:
        "Aventura solo em texto escrita em 1999, quando eu tinha 14 anos, e publicada sem edições. Por trás do jogo há um sistema simples e de código aberto, feito só com HTML, CSS e JavaScript. Basta copiar o projeto e escrever suas cenas e escolhas em um único arquivo.",
    },    
    links: [
      { label: "Página do jogo", href: "https://vangrog.com/games/jovem-guerreiro/" },
      { label: "GitHub", href: "https://github.com/zecazeco/aventura-solo-jovem-guerreiro" },
      { label: "Jogar", href: "https://zecazeco.github.io/aventura-solo-jovem-guerreiro/" },
    ],
  },   
];

export const publishedProjects = projects.filter((p) => !p.draft);

export function getProject(slug: string) {
  return publishedProjects.find((p) => p.slug === slug);
}
