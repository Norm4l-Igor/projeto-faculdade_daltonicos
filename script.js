document.addEventListener("DOMContentLoaded", () => {
  // Homepage search functionality
  const searchInput = document.getElementById("searchInput");
  const subjectsGrid = document.getElementById("subjectsGrid");

  if (searchInput && subjectsGrid) {
    searchInput.addEventListener("input", (e) => {
      const searchTerm = e.target.value.toLowerCase();
      const subjectCards = subjectsGrid.querySelectorAll(".subject-card");

      subjectCards.forEach((card) => {
        const title = card
          .querySelector(".subject-title")
          .textContent.toLowerCase();
        const description = card
          .querySelector(".subject-description")
          .textContent.toLowerCase();

        if (title.includes(searchTerm) || description.includes(searchTerm)) {
          card.style.display = "flex";
        } else {
          card.style.display = "none";
        }
      });
    });
  }

  // Subject pages functionality
  const masonryGrid = document.getElementById("masonryGrid");
  const imageSearch = document.getElementById("imageSearch");
  const filterButtons = document.querySelectorAll(".filter-button");

  /**
   * Banco de dados de imagens ATUALIZADO.
   * Agora cada imagem tem 3 versões: normal, coloradd, e preto_e_branco.
   * Estou usando seus links reais para 'normal' e placeholders para os outros.
   */
  const subjectImages = {
    matematica: [
      {
        title: "Teorema de Pitágoras",
        category: "geometria",
        tags: ["geometria", "triângulos"],
        imageUrl_normal: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgGsNg6fKLPop1zTKiL_MVeK7rstkiQ6bun3_F0jz28msXhttB8WuPuYeH5J7GokUGmj6ZAdvhyb1rJ5y3vbEXYZlzpf1LKJNeOeVKmHDDhCOscUF2tCmhlkZTZaYir9_MHm8bVPpXPvJAX-ZtuCKpye74MK0W1tZlNZU2kumWyY88u6H9R9cGBB9pL97E/s752/teorema-pitagoras-em-3-dimensoes-o-baricentro-da-mente-kleber-kilhian.png",
        imageUrl_coloradd: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSB3bkTcH6XuUWYJDjrZ0qQXTRleJ4AID5-qg&s",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x300.png?text=Pitágoras+(P&B)",
      },
      {
        title: "Gráfico de Equação Linear",
        category: "algebra",
        tags: ["álgebra", "gráficos"],
        imageUrl_normal: "https://s4.static.brasilescola.uol.com.br/be/2023/08/segundo-exemplo-grafico-funcao-linear.jpg",
        imageUrl_coloradd: "https://via.placeholder.com/400x450.png?text=Equação+Linear+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x450.png?text=Equação+Linear+(P&B)",
      },
      {
        title: "Geometria do Círculo",
        category: "geometria",
        tags: ["geometria", "círculos"],
        imageUrl_normal: "https://images.educamaisbrasil.com.br/content/banco_de_imagens/guia-de-estudo/d/circulo-area-perimetro-matematica.jpg",
        imageUrl_coloradd: "https://via.placeholder.com/400x350.png?text=Círculo+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x350.png?text=Círculo+(P&B)",
      },
      {
        title: "Gráfico de Barras Estatísticas",
        category: "estatistica",
        tags: ["estatística", "dados"],
        imageUrl_normal: "https://educa.ibge.gov.br/images/educa/jovens/materiais-estudo/2018_10_26_exemplo_graf-barras_animacao.gif",
        imageUrl_coloradd: "https://via.placeholder.com/400x380.png?text=Gráfico+Barras+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x380.png?text=Gráfico+Barras+(P&B)",
      },
      {
        title: "Função Quadrática",
        category: "algebra",
        tags: ["álgebra", "gráficos"],
        imageUrl_normal: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpufU8e1S5ZJWsJsDkVDCdlhPlSQ7s-aTqTg&s",
        imageUrl_coloradd: "https://via.placeholder.com/400x500.png?text=Função+Quadrática+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x500.png?text=Função+Quadrática+(P&B)",
      },
      {
        title: "Medidas de Ângulos",
        category: "geometria",
        tags: ["geometria", "ângulos"],
        imageUrl_normal: "https://static.mundoeducacao.uol.com.br/mundoeducacao/2024/08/diferentes-tipos-de-angulos.jpg",
        imageUrl_coloradd: "https://via.placeholder.com/400x320.png?text=Ângulos+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x320.png?text=Ângulos+(P&B)",
      },
      {
        title: "Gráfico de Pizza",
        category: "estatistica",
        tags: ["estatística", "gráficos"],
        imageUrl_normal: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsh1Z3VO5lcy0vUzV2x2ZkcbgdPI0xbsKXEQ&s",
        imageUrl_coloradd: "https://via.placeholder.com/400x400.png?text=Gráfico+Pizza+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x400.png?text=Gráfico+Pizza+(P&B)",
      },
      {
        title: "Plano Cartesiano",
        category: "graficos",
        tags: ["gráficos", "coordenadas"],
        imageUrl_normal: "https://static.todamateria.com.br/upload/57/e4/57e41f0218b6f-plano-cartesiano.jpg",
        imageUrl_coloradd: "https://via.placeholder.com/400x420.png?text=Plano+Cartesiano+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x420.png?text=Plano+Cartesiano+(P&B)",
      },
    ],
    geografia: [
      {
        title: "Mapa do Brasil Acessível",
        category: "mapas",
        tags: ["brasil", "mapas"],
        imageUrl_normal: "https://via.placeholder.com/400x400.png?text=Mapa+do+Brasil",
        imageUrl_coloradd: "https://via.placeholder.com/400x400.png?text=Mapa+Brasil+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x400.png?text=Mapa+Brasil+(P&B)",
      },
      {
        title: "Relevo Brasileiro",
        category: "relevo",
        tags: ["brasil", "relevo"],
        imageUrl_normal: "https://via.placeholder.com/400x350.png?text=Relevo+Brasileiro",
        imageUrl_coloradd: "https://via.placeholder.com/400x350.png?text=Relevo+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x350.png?text=Relevo+(P&B)",
      },
      {
        title: "Climas do Mundo",
        category: "clima",
        tags: ["clima", "mundial"],
        imageUrl_normal: "https://via.placeholder.com/400x300.png?text=Climas+do+Mundo",
        imageUrl_coloradd: "https://via.placeholder.com/400x300.png?text=Climas+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x300.png?text=Climas+(P&B)",
      },
      {
        title: "Placas Tectônicas",
        category: "relevo",
        tags: ["geologia", "placas"],
        imageUrl_normal: "https://via.placeholder.com/400x380.png?text=Placas+Tectônicas",
        imageUrl_coloradd: "https://via.placeholder.com/400x380.png?text=Placas+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x380.png?text=Placas+(P&B)",
      },
      {
        title: "Ciclo da Água",
        category: "clima",
        tags: ["água", "ciclo"],
        imageUrl_normal: "https://via.placeholder.com/400x450.png?text=Ciclo+da+Água",
        imageUrl_coloradd: "https://via.placeholder.com/400x450.png?text=Ciclo+Água+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x450.png?text=Ciclo+Água+(P&B)",
      },
      {
        title: "Biomas Brasileiros",
        category: "mapas",
        tags: ["brasil", "biomas"],
        imageUrl_normal: "https://via.placeholder.com/400x420.png?text=Biomas+Brasileiros",
        imageUrl_coloradd: "https://via.placeholder.com/400x420.png?text=Biomas+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x420.png?text=Biomas+(P&B)",
      },
    ],
    ciencias: [
      {
        title: "Sistema Solar Acessível",
        category: "natureza",
        tags: ["astronomia", "planetas"],
        imageUrl_normal: "https://i.ibb.co/N7Bmd1V/accessible-solar-system.png",
        imageUrl_coloradd: "https://via.placeholder.com/400x300.png?text=Sistema+Solar+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x300.png?text=Sistema+Solar+(P&B)",
      },
      {
        title: "Cadeia Alimentar",
        category: "natureza",
        tags: ["ecologia", "animais"],
        imageUrl_normal: "https://i.ibb.co/2d1H3G1/accessible-food-chain.png",
        imageUrl_coloradd: "https://via.placeholder.com/400x450.png?text=Cadeia+Alimentar+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x450.png?text=Cadeia+Alimentar+(P&B)",
      },
      {
        title: "Estados da Matéria",
        category: "experimentos",
        tags: ["física", "matéria"],
        imageUrl_normal: "https://i.ibb.co/yYg0g0c/accessible-states-of-matter.png",
        imageUrl_coloradd: "https://via.placeholder.com/400x350.png?text=Estados+Matéria+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x350.png?text=Estados+Matéria+(P&B)",
      },
      {
        title: "Fotossíntese",
        category: "natureza",
        tags: ["plantas", "biologia"],
        imageUrl_normal: "https://i.ibb.co/hK7JtP9/accessible-photosynthesis.png",
        imageUrl_coloradd: "https://via.placeholder.com/400x400.png?text=Fotossíntese+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x400.png?text=Fotossíntese+(P&B)",
      },
      {
        title: "Camadas da Terra",
        category: "natureza",
        tags: ["geologia", "terra"],
        imageUrl_normal: "https://i.ibb.co/4JYfTq4/accessible-earth-layers.png",
        imageUrl_coloradd: "https://via.placeholder.com/400x420.png?text=Camadas+Terra+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x420.png?text=Camadas+Terra+(P&B)",
      },
      {
        title: "Energia Renovável",
        category: "energia",
        tags: ["energia", "sustentabilidade"],
        imageUrl_normal: "https://i.ibb.co/Rpj5g8V/accessible-renewable-energy.png",
        imageUrl_coloradd: "https://via.placeholder.com/400x380.png?text=Energia+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x380.png?text=Energia+(P&B)",
      },
    ],
    historia: [
      {
        title: "Descobrimento do Brasil",
        category: "brasil",
        tags: ["brasil", "colonial"],
        imageUrl_normal: "https://i.ibb.co/8DBVtzR/accessible-discovery-brazil.png",
        imageUrl_coloradd: "https://via.placeholder.com/400x350.png?text=Descobrimento+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x350.png?text=Descobrimento+(P&B)",
      },
      {
        title: "Revolução Industrial",
        category: "mundial",
        tags: ["mundial", "revolução"],
        imageUrl_normal: "https://i.ibb.co/XzB3sHj/accessible-industrial-revolution.png",
        imageUrl_coloradd: "https://via.placeholder.com/400x450.png?text=Revolução+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x450.png?text=Revolução+(P&B)",
      },
      {
        title: "Civilizações Antigas",
        category: "mundial",
        tags: ["mundial", "antigas"],
        imageUrl_normal: "https://i.ibb.co/Bf4g4Jd/accessible-ancient-civilizations.png",
        imageUrl_coloradd: "https://via.placeholder.com/400x300.png?text=Civilizações+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x300.png?text=Civilizações+(P&B)",
      },
      {
        title: "Primeira Guerra Mundial",
        category: "mundial",
        tags: ["guerra", "mundial"],
        imageUrl_normal: "https://i.ibb.co/tZ5M6f2/accessible-ww1-map.png",
        imageUrl_coloradd: "https://via.placeholder.com/400x380.png?text=1ª+Guerra+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x380.png?text=1ª+Guerra+(P&B)",
      },
      {
        title: "Revolução Francesa",
        category: "mundial",
        tags: ["frança", "revolução"],
        imageUrl_normal: "https://i.ibb.co/Jq0tK7M/accessible-french-revolution.png",
        imageUrl_coloradd: "https://via.placeholder.com/400x420.png?text=Revolução+Francesa+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x420.png?text=Revolução+Francesa+(P&B)",
      },
    ],
    "lingua-portuguesa": [
      {
        title: "Classes Gramaticais",
        category: "gramatica",
        tags: ["gramática", "classes"],
        imageUrl_normal: "https://i.ibb.co/L6V6w3b/accessible-grammar-classes.png",
        imageUrl_coloradd: "https://via.placeholder.com/400x400.png?text=Classes+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x400.png?text=Classes+(P&B)",
      },
      {
        title: "Figuras de Linguagem",
        category: "literatura",
        tags: ["literatura", "figuras"],
        imageUrl_normal: "https://i.ibb.co/GvxjsbC/accessible-figures-of-speech.png",
        imageUrl_coloradd: "https://via.placeholder.com/400x350.png?text=Figuras+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x350.png?text=Figuras+(P&B)",
      },
      {
        title: "Estrutura Textual",
        category: "redacao",
        tags: ["redação", "estrutura"],
        imageUrl_normal: "https://i.ibb.co/nDjL1b3/accessible-text-structure.png",
        imageUrl_coloradd: "https://via.placeholder.com/400x450.png?text=Estrutura+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x450.png?text=Estrutura+(P&B)",
      },
      {
        title: "Pontuação",
        category: "gramatica",
        tags: ["gramática", "pontuação"],
        imageUrl_normal: "https://i.ibb.co/d0jBqv6/accessible-punctuation.png",
        imageUrl_coloradd: "https://via.placeholder.com/400x300.png?text=Pontuação+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x300.png?text=Pontuação+(P&B)",
      },
    ],
    biologia: [
      {
        title: "Célula Animal",
        category: "celulas",
        tags: ["células", "animal"],
        imageUrl_normal: "https://i.ibb.co/yQnZk5v/accessible-animal-cell.png",
        imageUrl_coloradd: "https://via.placeholder.com/400x400.png?text=Célula+Animal+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x400.png?text=Célula+Animal+(P&B)",
      },
      {
        title: "Célula Vegetal",
        category: "celulas",
        tags: ["células", "vegetal"],
        imageUrl_normal: "https://i.ibb.co/D8G3k3S/accessible-plant-cell.png",
        imageUrl_coloradd: "https://via.placeholder.com/400x420.png?text=Célula+Vegetal+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x420.png?text=Célula+Vegetal+(P&B)",
      },
      {
        title: "Sistema Digestório",
        category: "anatomia",
        tags: ["anatomia", "digestão"],
        imageUrl_normal: "https://i.ibb.co/zVvjKj4/accessible-digestive-system.png",
        imageUrl_coloradd: "https://via.placeholder.com/400x500.png?text=Digestório+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x500.png?text=Digestório+(P&B)",
      },
      {
        title: "DNA e Genética",
        category: "genetica",
        tags: ["genética", "DNA"],
        imageUrl_normal: "https://i.ibb.co/fQ1v4Tj/accessible-dna-structure.png",
        imageUrl_coloradd: "https://via.placeholder.com/400x350.png?text=DNA+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x350.png?text=DNA+(P&B)",
      },
      {
        title: "Sistema Circulatório",
        category: "anatomia",
        tags: ["anatomia", "circulação"],
        imageUrl_normal: "https://i.ibb.co/RpwNXtQ/accessible-circulatory-system.png",
        imageUrl_coloradd: "https://via.placeholder.com/400x480.png?text=Circulatório+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x480.png?text=Circulatório+(P&B)",
      },
      {
        title: "Sistema Respiratório",
        category: "anatomia",
        tags: ["anatomia", "respiração"],
        imageUrl_normal: "https://i.ibb.co/71bQh6w/accessible-respiratory-system.png",
        imageUrl_coloradd: "https://via.placeholder.com/400x460.png?text=Respiratório+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x460.png?text=Respiratório+(P&B)",
      },
    ],
    quimica: [
      {
        title: "Tabela Periódica Acessível",
        category: "tabela",
        tags: ["elementos", "tabela"],
        imageUrl_normal: "https://i.ibb.co/8g3d517/accessible-periodic-table.png",
        imageUrl_coloradd: "https://via.placeholder.com/400x300.png?text=Tabela+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x300.png?text=Tabela+(P&B)",
      },
      {
        title: "Ligações Químicas",
        category: "moleculas",
        tags: ["moléculas", "ligações"],
        imageUrl_normal: "https://i.ibb.co/gVwmyS8/accessible-chemical-bonds.png",
        imageUrl_coloradd: "https://via.placeholder.com/400x350.png?text=Ligações+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x350.png?text=Ligações+(P&B)",
      },
      {
        title: "Estrutura Atômica",
        category: "moleculas",
        tags: ["átomos", "estrutura"],
        imageUrl_normal: "https://i.ibb.co/X3Y5B4t/accessible-atomic-structure.png",
        imageUrl_coloradd: "https://via.placeholder.com/400x400.png?text=Átomo+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x400.png?text=Átomo+(P&B)",
      },
      {
        title: "pH e Indicadores",
        category: "reacoes",
        tags: ["pH", "ácidos"],
        imageUrl_normal: "https://i.ibb.co/yRFgGqg/accessible-ph-scale.png",
        imageUrl_coloradd: "https://via.placeholder.com/400x320.png?text=pH+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x320.png?text=pH+(P&B)",
      },
      {
        title: "Estados Físicos da Matéria",
        category: "reacoes",
        tags: ["matéria", "estados"],
        imageUrl_normal: "https://i.ibb.co/yYg0g0c/accessible-states-of-matter.png",
        imageUrl_coloradd: "https://via.placeholder.com/400x380.png?text=Matéria+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x380.png?text=Matéria+(P&B)",
      },
    ],
    fisica: [
      {
        title: "Leis de Newton",
        category: "mecanica",
        tags: ["mecânica", "forças"],
        imageUrl_normal: "https://i.ibb.co/GcLrPvt/accessible-newton-laws.png",
        imageUrl_coloradd: "https://via.placeholder.com/400x350.png?text=Leis+Newton+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x350.png?text=Leis+Newton+(P&B)",
      },
      {
        title: "Circuitos Elétricos",
        category: "eletricidade",
        tags: ["eletricidade", "circuitos"],
        imageUrl_normal: "https://i.ibb.co/fHj6NfM/accessible-electric-circuit.png",
        imageUrl_coloradd: "https://via.placeholder.com/400x400.png?text=Circuitos+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x400.png?text=Circuitos+(P&B)",
      },
      {
        title: "Ondas e Frequência",
        category: "ondas",
        tags: ["ondas", "frequência"],
        imageUrl_normal: "https://i.ibb.co/z7w9T0G/accessible-waves.png",
        imageUrl_coloradd: "https://via.placeholder.com/400x300.png?text=Ondas+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x300.png?text=Ondas+(P&B)",
      },
      {
        title: "Reflexão e Refração",
        category: "optica",
        tags: ["óptica", "luz"],
        imageUrl_normal: "https://i.ibb.co/k2qgV1m/accessible-reflection-refraction.png",
        imageUrl_coloradd: "https://via.placeholder.com/400x420.png?text=Reflexão+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x420.png?text=Reflexão+(P&B)",
      },
      {
        title: "Espectro Eletromagnético",
        category: "ondas",
        tags: ["ondas", "espectro"],
        imageUrl_normal: "https://i.ibb.co/tL8G915/accessible-electromagnetic-spectrum.png",
        imageUrl_coloradd: "https://via.placeholder.com/400x380.png?text=Espectro+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x380.png?text=Espectro+(P&B)",
      },
      {
        title: "Lentes e Espelhos",
        category: "optica",
        tags: ["óptica", "lentes"],
        imageUrl_normal: "https://i.ibb.co/yQWJp23/accessible-lenses-mirrors.png",
        imageUrl_coloradd: "https://via.placeholder.com/400x450.png?text=Lentes+(ColorAdd)",
        imageUrl_preto_e_branco: "https://via.placeholder.com/400x450.png?text=Lentes+(P&B)",
      },
    ],
  };

  function loadImages(images) {
    if (!masonryGrid) return;
    masonryGrid.innerHTML = "";

    images.forEach((image) => {
      // Renomear a propriedade para corresponder à nova estrutura
      const imageUrl = image.imageUrl_normal; 
      
      // Pular se a imagem normal não estiver definida
      if (!imageUrl) return;
      
      // Criar placeholders para as outras versões se elas não existirem
      const imgNormal = imageUrl;
      const imgColorAdd = image.imageUrl_coloradd || "https://via.placeholder.com/400x400.png?text=Versão+ColorAdd+Não+Disponível";
      const imgPreto = image.imageUrl_preto_e_branco || "https://via.placeholder.com/400x400.png?text=Versão+P&B+Não+Disponível";

      const item = document.createElement("a");
      item.className = "masonry-item";
      item.dataset.category = image.category;

      // Link para a página de detalhes com TODOS OS 3 URLs de imagem
      item.href = `image-detail.html?img_normal=${encodeURIComponent(
        imgNormal
      )}&img_coloradd=${encodeURIComponent(
        imgColorAdd
      )}&img_preto=${encodeURIComponent(
        imgPreto
      )}&title=${encodeURIComponent(image.title)}`;

      item.innerHTML = `
          <img src="${imgNormal}" alt="${image.title}">
          <div class="masonry-item-content">
              <h3 class="masonry-item-title">${image.title}</h3>
              <div class="masonry-item-tags">
                  ${image.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
              </div>
          </div>
      `;

      masonryGrid.appendChild(item);
    });
  }

  // Filter functionality
  if (filterButtons.length > 0) {
    filterButtons.forEach((button) => {
      button.addEventListener("click", (e) => {
        e.preventDefault();
        filterButtons.forEach((btn) => btn.classList.remove("active"));
        button.classList.add("active");

        const filter = button.dataset.filter;
        const subject = masonryGrid.dataset.subject;
        
        // Ajustado para checar 'imageUrl_normal'
        const allImages = (subjectImages[subject] || []).filter(
          (img) => img.imageUrl_normal 
        );

        if (filter === "all") {
          loadImages(allImages);
        } else {
          const filtered = allImages.filter((img) => img.category === filter);
          loadImages(filtered);
        }
      });
    });
  }

  // Image search functionality
  if (imageSearch) {
    imageSearch.addEventListener("input", (e) => {
      const searchTerm = e.target.value.toLowerCase();
      const allItems = masonryGrid.querySelectorAll(".masonry-item");

      allItems.forEach((item) => {
        const title = item
          .querySelector(".masonry-item-title")
          .textContent.toLowerCase();
        const tags = Array.from(item.querySelectorAll(".tag")).map((tag) =>
          tag.textContent.toLowerCase()
        );

        if (
          title.includes(searchTerm) ||
          tags.some((tag) => tag.includes(searchTerm))
        ) {
          item.style.display = "block";
        } else {
          item.style.display = "none";
        }
      });
    });
  }

  // Initialize masonry grid on subject pages
  if (masonryGrid) {
    const subject = masonryGrid.dataset.subject;
    if (subject && subjectImages[subject]) {
      const initialImages = subjectImages[subject].filter(
        (img) => img.imageUrl_normal // Ajustado para checar 'imageUrl_normal'
      );
      loadImages(initialImages);
    }
  }

  // --- Logic for the image-detail.html page ---
  const detailContainer = document.getElementById("image-detail-container");
  if (detailContainer) {
    const params = new URLSearchParams(window.location.search);
    
    // Lê os 3 novos parâmetros de URL
    const imgNormalUrl = params.get("img_normal");
    const imgColorAddUrl = params.get("img_coloradd");
    const imgPretoUrl = params.get("img_preto");
    const title = params.get("title");

    // Armazena a URL da imagem visível atualmente
    let currentVisibleUrl = imgNormalUrl;

    if (imgNormalUrl && title) {
      const detailImage = document.getElementById("detail-image");
      const detailTitle = document.getElementById("detail-title");
      const pageTitle = document.getElementById("image-page-title");
      const downloadButton = document.getElementById("download-button");
      const filterSelect = document.getElementById("image-filter-select"); // Pega o <select>

      // Carrega a imagem normal por padrão
      detailImage.src = imgNormalUrl;
      detailImage.alt = title;
      detailTitle.textContent = title;
      pageTitle.textContent = title;

      // Event Listener para o NOVO menu suspenso
      filterSelect.addEventListener("change", function() {
        const selectedValue = this.value;
        
        if (selectedValue === "normal") {
          detailImage.src = imgNormalUrl;
          currentVisibleUrl = imgNormalUrl;
        } else if (selectedValue === "coloradd") {
          detailImage.src = imgColorAddUrl;
          currentVisibleUrl = imgColorAddUrl;
        } else if (selectedValue === "preto") {
          detailImage.src = imgPretoUrl;
          currentVisibleUrl = imgPretoUrl;
        }
      });

      // Event Listener do Botão de Download (Atualizado)
      downloadButton.addEventListener("click", () => {
        // Usa a variável 'currentVisibleUrl' para baixar a imagem CERTA
        
        // **AVISO IMPORTANTE:** Como estamos usando links do `blogger.com`, `uol.com.br`, etc.,
        // o download instantâneo (fetch) VAI FALHAR por causa do CORS,
        // e vai cair no 'Plano B' (abrir em nova aba).
        // Isso é o esperado com esses links.
        fetch(currentVisibleUrl)
          .then(response => {
            if (!response.ok) {
              throw new Error('A resposta da rede não foi OK (provavelmente CORS)');
            }
            return response.blob();
          })
          .then(blob => {
            const blobUrl = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = blobUrl;
            
            const fileName =
              title
                .toLowerCase()
                .replace(/\s+/g, "-")
                .replace(/[^a-z0-9-]/g, "") + ".png";
            link.download = fileName; 
            
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(blobUrl);
          })
          .catch(err => {
            console.error("Falha no download da imagem (esperado com esses links):", err);
            // Plano B: Abrir a imagem visível em uma nova aba.
            window.open(currentVisibleUrl, '_blank');
          });
      });
    } else {
      document.getElementById("detail-title").textContent =
        "Imagem não encontrada.";
    }
  }
});