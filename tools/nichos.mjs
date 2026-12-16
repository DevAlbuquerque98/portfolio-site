/* ==========================================================================
   CONTEÚDO DAS PÁGINAS DE SOLUÇÃO POR SEGMENTO (/solucoes/<slug>/)
   Edite aqui e rode:  node tools/gerar-paginas.mjs
   ========================================================================== */

const FAQ_DADOS = ['O sistema e os dados são meus?', 'Sim. O sistema é feito para a sua empresa e os dados são seus. Se um dia você quiser sair, leva tudo com você.'];

export const NICHOS = [
  {
    slug: 'incorporadoras', diag: 'incorporadora', nome: 'Incorporadoras e construtoras', curto: 'incorporadoras',
    title: 'Sistema de gestão para incorporadoras e construtoras no DF',
    desc: 'Gestão integrada sob medida para incorporadoras e construtoras do DF: financeiro por empreendimento, obras, insumos, vendas, documentos, pós-obra e site do empreendimento numa base só.',
    h1: 'Sistema de gestão para incorporadoras e construtoras no DF.',
    lead: 'Financeiro de cada empreendimento, obras, insumos, vendas, documentos e pós-obra numa base só, no lugar de várias assinaturas que não conversam entre si.',
    wa: 'Olá, Matheus! Vi a página de incorporadoras e quero entender como ficaria a gestão integrada aqui.',
    sinais: [
      'Cada função tem uma assinatura diferente e nenhuma conversa com a outra.',
      'Você só descobre a margem real do empreendimento quando a obra acaba.',
      'Compra de insumo acontece sem regra clara de aprovação.',
      'Documentos, alvarás e chamados de pós-obra ficam espalhados.'
    ],
    ganhos: [
      ['Margem de cada obra à vista', 'Custos e receitas ligados ao empreendimento certo, em tempo real.'],
      ['Compra dentro do orçamento', 'Pedido de insumo pelo celular, com aprovação por valor e responsável.'],
      ['Uma base única de informações', 'Financeiro, obras, comercial e documentos falando a mesma língua.'],
      ['Site do empreendimento incluso', 'Divulgação, espelho de vendas e leads ligados ao sistema.']
    ],
    prova: {
      titulo: 'Feito por quem já trabalhou dentro de uma incorporadora.',
      texto: ['Antes de vender sistemas, trabalhei como engenheiro de software dentro de uma incorporadora do DF, automatizando a gestão de obras, finanças e projetos. Conheço o dia a dia do canteiro e do escritório por dentro.', 'Hoje desenvolvo sistemas de abrangência nacional no Exército Brasileiro.'],
      nums: [['Obras', 'cronograma, medição e diário no celular'], ['Financeiro', 'por empreendimento e por CNPJ'], ['Vendas', 'site, espelho e leads integrados']],
      link: null
    },
    faq: [
      ['Quanto custa um sistema sob medida para incorporadora?', 'Depende dos setores que entram na primeira fase. Depois de uma conversa de 20 minutos e do mapeamento dos processos, você recebe uma proposta com valor fechado, sem surpresa no meio do caminho.'],
      ['Preciso parar o que uso hoje para implantar?', 'Não. Começamos pelo setor que mais pesa, normalmente o financeiro por empreendimento, e os outros entram por etapas, sem parar a operação.'],
      FAQ_DADOS
    ]
  },
  {
    slug: 'restaurantes', diag: 'restaurante', nome: 'Restaurantes e hamburguerias', curto: 'restaurantes',
    title: 'Totem de autoatendimento e cardápio digital para restaurantes no DF',
    desc: 'Software de autoatendimento para restaurantes e hamburguerias do DF: o cliente pede sozinho no totem ou no QR Code, o pedido vai direto para a cozinha e o ticket médio sobe.',
    h1: 'Autoatendimento para restaurantes vender mais no DF.',
    lead: 'O cliente pede sozinho no totem ou pelo QR Code, o pedido cai direto na cozinha e o sistema oferece adicionais em todo pedido. Mais pedidos por hora e ticket médio maior.',
    wa: 'Olá, Matheus! Vi a página de autoatendimento para restaurantes e quero entender como funcionaria aqui.',
    sinais: [
      'No horário de pico, a fila trava e tem cliente que desiste.',
      'Adicional e combo dependem de alguém lembrar de oferecer.',
      'Pedido reescrito para a cozinha às vezes sai trocado.',
      'Vendas do salão, delivery e balcão não fecham num número só.'
    ],
    ganhos: [
      ['Mais pedidos por hora', 'A fila anda no pico e o cliente pede no próprio ritmo.'],
      ['Ticket médio maior', 'O totem sugere adicional e combo em todo pedido.'],
      ['Atendimento mais rápido', 'Pedido certo na cozinha, na ordem, sem reescrever.'],
      ['Venda do dia na hora', 'Salão, totem e delivery somados numa tela.']
    ],
    extra: 'Eu entrego o software: sistema no ar, configuração e suporte. O tablet ou totem você compra onde preferir, e a nota fiscal e a maquininha continuam com quem já cuida disso para você.',
    prova: {
      titulo: 'Sistema em tempo real que não para.',
      texto: ['Desenvolvi uma plataforma de competição que recebe notas de 3 árbitros ao vivo, mostra o resultado na hora num telão e funciona até sem internet. O mesmo cuidado vai para o pedido que sai do totem e chega na cozinha.'],
      nums: [['Tempo real', 'do pedido à tela da cozinha'], ['Offline', 'não para se a internet cair'], ['1.000+', 'testes automatizados no projeto de referência']],
      link: ['/cases/sisjogos/', 'Ver o case SISJOGOS']
    },
    faq: [
      ['Preciso comprar o totem com você?', 'Não. Eu entrego só o software. O tablet ou totem é do restaurante, e eu configuro o sistema nele. Tablet costuma sair bem mais barato que um totem pronto.'],
      ['Quanto custa?', 'Você paga o software uma vez, conforme as funcionalidades, e uma mensalidade que cobre hospedagem, manutenção e suporte. O valor fechado sai depois de uma conversa rápida sobre a sua operação.'],
      FAQ_DADOS
    ]
  },
  {
    slug: 'provedores-de-internet', diag: 'provedor', nome: 'Provedores de internet', curto: 'provedores',
    title: 'Sistema de gestão para provedores de internet (SCM)',
    desc: 'Gestão integrada para provedores de internet: cobrança e inadimplência, vendas e viabilidade, suporte e técnicos, rede e estoque. Também responsável técnico, projeto FTTH e site para provedores novos.',
    h1: 'Gestão integrada para provedores de internet.',
    lead: 'Cobrança, vendas, instalação, suporte, técnicos e estoque de equipamentos ligados ao contrato de cada assinante. Para provedores novos, também responsável técnico, projeto FTTH e site.',
    wa: 'Olá, Matheus! Vi a página para provedores de internet e quero conversar.',
    sinais: [
      'Contrato num sistema, boleto em outro e chamado no WhatsApp.',
      'Bloqueio e liberação de cliente ainda são feitos à mão.',
      'Ninguém sabe ao certo onde a rede tem porta livre para vender.',
      'ONU e roteador saem do estoque sem registro.'
    ],
    ganhos: [
      ['Inadimplência menor', 'Régua de cobrança, Pix com baixa automática e bloqueio no automático.'],
      ['Só vende onde atende', 'Viabilidade pelo endereço na hora da venda.'],
      ['Técnico resolve de primeira', 'Ordem de serviço com histórico e rota no celular.'],
      ['Equipamento rastreado', 'Estoque e comodato ligados à OS e ao contrato.']
    ],
    extra: 'Provedor começando agora? Também atuo como responsável técnico (técnico em telecomunicações), com projeto de rede FTTH e site do provedor.',
    prova: {
      titulo: 'Experiência dentro do setor de telecom.',
      texto: ['Participei da modernização de uma consultoria de engenharia e telecom de Brasília que atende provedores: processos mapeados, base única de dados e indicadores de todos os setores.'],
      nums: [['47', 'processos mapeados'], ['25', 'indicadores com meta'], ['Fase a fase', 'funil de vendas medido']],
      link: ['/cases/scm-gestao-integrada/', 'Ver o case de gestão integrada']
    },
    faq: [
      ['Vocês substituem o sistema que já uso?', 'Não precisa ser tudo de uma vez. Dá para integrar o que já funciona e cobrir o que falta, começando pelo setor que mais dói, normalmente cobrança ou suporte.'],
      ['O que é o serviço de responsável técnico?', 'Para provedores SCM que precisam de responsável técnico, assino como técnico em telecomunicações e posso incluir o projeto de rede FTTH e o site do provedor.'],
      FAQ_DADOS
    ]
  },
  {
    slug: 'imobiliarias', diag: 'imobiliaria', nome: 'Imobiliárias', curto: 'imobiliárias',
    title: 'Sistema para imobiliárias em Brasília e no DF',
    desc: 'Sistema de gestão sob medida para imobiliárias do DF: leads dos portais, visitas, contratos de locação, reajustes, cobrança de aluguel, repasses e comissões numa base só.',
    h1: 'Sistema para imobiliárias em Brasília e no DF.',
    lead: 'Leads de todos os portais, visitas, contratos, reajustes, cobrança de aluguel, repasse ao proprietário e comissão do corretor numa base só.',
    wa: 'Olá, Matheus! Vi a página de imobiliárias e quero entender como ficaria aqui.',
    sinais: [
      'Leads dos portais chegam em vários e-mails e alguns ficam sem resposta.',
      'Repasse ao proprietário e comissão do corretor saem de planilhas.',
      'Fim de contrato e reajuste são descobertos em cima da hora.',
      'Você paga vários sistemas e ainda assim faz parte do trabalho à mão.'
    ],
    ganhos: [
      ['Resposta ao lead em minutos', 'Todos os portais num funil, com distribuição por corretor.'],
      ['Proprietário em dia', 'Cobrança, baixa automática e repasse calculado.'],
      ['Menos imóvel vago', 'Renovação e reajuste com alerta antecipado.'],
      ['Sabe qual anúncio vende', 'Negócios fechados por origem do lead.']
    ],
    prova: {
      titulo: 'Gestão integrada já rodando em empresa de serviço de Brasília.',
      texto: ['Implantei CRM com funil medido fase a fase, contratos, financeiro e indicadores numa empresa de Brasília que operava com arquivos soltos. É o mesmo desenho que uma imobiliária precisa: comercial, contratos e financeiro no mesmo lugar.'],
      nums: [['Fase a fase', 'funil medido do lead à assinatura'], ['25', 'indicadores com meta'], ['1 base', 'sem planilhas paralelas']],
      link: ['/cases/scm-gestao-integrada/', 'Ver o case de gestão integrada']
    },
    faq: [
      ['Funciona junto com os portais que já uso?', 'Sim. Os leads dos portais e do seu site entram num funil só. O objetivo é responder mais rápido e saber de onde vêm os negócios.'],
      ['Quanto custa?', 'Depende dos setores da primeira fase. Depois de uma conversa de 20 minutos você recebe uma proposta com valor fechado.'],
      FAQ_DADOS
    ]
  },
  {
    slug: 'clinicas-odontologicas', diag: 'odonto', nome: 'Clínicas odontológicas', curto: 'clínicas odontológicas',
    title: 'Sistema de gestão para clínicas odontológicas no DF',
    desc: 'Gestão integrada para clínicas odontológicas do DF: agenda com confirmação automática, orçamentos, tratamentos, repasse de dentistas, financeiro e retorno de pacientes.',
    h1: 'Gestão integrada para clínicas odontológicas no DF.',
    lead: 'Agenda com confirmação automática, orçamentos que viram parcelas, repasse de cada dentista e lembrete de revisão, tudo ligado ao mesmo paciente.',
    wa: 'Olá, Matheus! Vi a página de clínicas odontológicas e quero entender como ficaria aqui.',
    sinais: [
      'A recepção passa a manhã confirmando consulta por telefone.',
      'Orçamento entregue sem retorno vira "vou pensar".',
      'O repasse de cada dentista é calculado à mão no fim do mês.',
      'Paciente da revisão de 6 meses some e não volta.'
    ],
    ganhos: [
      ['Menos faltas', 'Confirmação automática e lista de espera para horário vago.'],
      ['Mais orçamentos aprovados', 'Orçamento claro e retorno automático.'],
      ['Repasse sem discussão', 'Calculado por procedimento realizado.'],
      ['Paciente que volta', 'Lembrete de revisão no momento certo.']
    ],
    prova: {
      titulo: 'Agenda, acesso controlado e dados protegidos.',
      texto: ['Desenvolvi para o Arquivo Histórico do Itamaraty um sistema de agendamento online com controle de disponibilidade da sala e acesso por nível de sigilo, com rastreabilidade de quem consultou o quê. Dados de paciente pedem o mesmo cuidado.'],
      nums: [['Agenda online', 'com controle de disponibilidade'], ['Rastreável', 'quem acessou o quê e quando'], ['LGPD', 'dados pessoais protegidos']],
      link: ['/cases/arquivo-historico-itamaraty/', 'Ver o case do Itamaraty']
    },
    faq: [
      ['Serve para clínica com mais de uma unidade?', 'Sim. Agenda por cadeira e profissional, resultado por unidade e por especialidade.'],
      ['Os dados dos pacientes ficam seguros?', 'Sim. Acesso por perfil, registro de quem consultou cada ficha e cópia de segurança automática, seguindo a LGPD.'],
      FAQ_DADOS
    ]
  },
  {
    slug: 'consultorias-de-telecom', diag: 'consultoria', nome: 'Consultorias de telecom', curto: 'consultorias de telecom',
    title: 'Sistema de gestão para consultorias de telecom e regulatório',
    desc: 'Gestão integrada para consultorias de telecom: processos de outorga e licenciamento com prazos da Anatel, clientes, contratos recorrentes, propostas e financeiro numa base só.',
    h1: 'Gestão integrada para consultorias de telecom.',
    lead: 'Outorgas, licenciamentos e obrigações da Anatel de cada cliente com etapa, prazo e responsável, ligados ao contrato e ao financeiro.',
    wa: 'Olá, Matheus! Vi a página para consultorias de telecom e quero conversar.',
    sinais: [
      'Os processos dos clientes são acompanhados em planilha.',
      'Prazos da Anatel dependem da memória de alguém.',
      'O cliente liga toda semana para saber o status.',
      'Serviço avulso é faturado só quando alguém lembra.'
    ],
    ganhos: [
      ['Zero prazo perdido', 'Alerta antes de cada obrigação e exigência.'],
      ['Menos ligações', 'Portal do cliente com o andamento de cada processo.'],
      ['Recorrência garantida', 'Contrato mensal gera a cobrança sozinho.'],
      ['Empresa que não depende de uma pessoa', 'Processo documentado e histórico registrado.']
    ],
    prova: {
      titulo: 'Já roda numa consultoria de telecom de Brasília.',
      texto: ['Participei da implantação de uma gestão integrada numa consultoria de telecom de Brasília: clientes, comercial, regulamentação, projetos, jurídico e financeiro numa base única, com indicadores por setor.'],
      nums: [['47', 'processos mapeados'], ['25', 'indicadores com meta'], ['1 base', 'para todos os setores']],
      link: null
    },
    faq: [
      ['Serve para consultoria pequena?', 'Sim. A primeira fase pode ter só clientes, prazos, comercial e financeiro. Os outros módulos entram quando a equipe cresce.'],
      ['Quanto custa?', 'Depende dos módulos da primeira fase. Depois de uma conversa curta você recebe uma proposta com valor fechado.'],
      FAQ_DADOS
    ]
  },
  {
    slug: 'confeitarias', diag: 'confeitaria', nome: 'Confeitarias e cafés', curto: 'confeitarias',
    title: 'Site de encomendas e gestão para confeitarias em Brasília',
    desc: 'Site com cardápio e encomendas online para confeitarias e cafés do DF: o cliente monta o pedido, paga o sinal no Pix e tudo cai num painel com produção, estoque e financeiro.',
    h1: 'Site de encomendas e gestão para confeitarias em Brasília.',
    lead: 'Seu cardápio num site que aparece no Google. O cliente monta a encomenda, paga o sinal no Pix e tudo cai num painel com produção, estoque e financeiro.',
    wa: 'Olá, Matheus! Vi a página de confeitarias e quero entender como funcionaria aqui.',
    sinais: [
      'Cada encomenda vira uma conversa longa no WhatsApp.',
      'O cardápio está só num PDF no Instagram.',
      'Nas datas fortes, a produção estoura e falta ingrediente.',
      'Você não guarda o contato de quem compra.'
    ],
    ganhos: [
      ['Vende enquanto você dorme', 'Site com cardápio e encomenda online a qualquer hora.'],
      ['Só produz o que está pago', 'Sinal no Pix antes de entrar na produção.'],
      ['Datas fortes sob controle', 'Limite de encomendas por dia e lista de produção.'],
      ['Cliente que volta', 'Cadastro e lembrete de aniversário.']
    ],
    prova: {
      titulo: 'Modelo pronto para você ver funcionando.',
      texto: ['Já tenho um modelo completo de site com montagem do pedido, sinal no Pix e painel com encomendas, produção, estoque e financeiro. Numa conversa de 15 minutos eu mostro como ficaria com a sua marca.'],
      nums: [['Site', 'cardápio e encomenda online'], ['Pix', 'sinal antes da produção'], ['Painel', 'produção, estoque e financeiro']],
      link: null
    },
    faq: [
      ['Preciso entender de tecnologia?', 'Não. Eu deixo tudo configurado com o seu cardápio, e o painel é simples de usar no celular.'],
      ['Quanto custa?', 'Tem uma versão só com site e encomendas e uma versão completa com produção, estoque e financeiro. O valor de cada uma eu passo numa conversa rápida.'],
      FAQ_DADOS
    ]
  },
  {
    slug: 'engenharia-e-arquitetura', diag: 'engenharia', nome: 'Escritórios de engenharia e arquitetura', curto: 'escritórios de engenharia e arquitetura',
    title: 'Sistema para escritórios de engenharia e arquitetura no DF',
    desc: 'Gestão integrada para escritórios de engenharia e arquitetura do DF: projetos e processos de aprovação com prazos e exigências, propostas, honorários por etapa e documentos.',
    h1: 'Sistema para escritórios de engenharia e arquitetura no DF.',
    lead: 'Projetos e processos de aprovação com etapa, prazo e exigência; proposta no mesmo dia; e cada etapa entregue virando cobrança.',
    wa: 'Olá, Matheus! Vi a página de escritórios de engenharia e arquitetura e quero entender como ficaria aqui.',
    sinais: [
      'Os processos de aprovação são acompanhados em planilha, um por um.',
      'Exigência do órgão é descoberta perto do prazo.',
      'Honorário parcelado é cobrado quando alguém lembra.',
      'Arquivos e versões de projeto ficam em pastas soltas.'
    ],
    ganhos: [
      ['Nenhum prazo perdido', 'Exigências e validades com alerta.'],
      ['Menos ligações de cliente', 'Portal com o andamento de cada processo.'],
      ['Recebe na hora certa', 'Etapa entregue libera a cobrança.'],
      ['Sempre a versão certa', 'Arquivos por projeto, com histórico.']
    ],
    prova: {
      titulo: 'Gestão integrada numa consultoria de engenharia de Brasília.',
      texto: ['Participei da reestruturação de uma consultoria de engenharia de Brasília que vivia de prazos de órgão público: processos mapeados, base única, contratos, jurídico e financeiro integrados, e indicadores por setor.'],
      nums: [['47', 'processos mapeados'], ['25', 'indicadores com meta'], ['1 base', 'sem planilhas paralelas']],
      link: ['/cases/scm-gestao-integrada/', 'Ver o case de gestão integrada']
    },
    faq: [
      ['Serve para escritório pequeno?', 'Sim. A primeira fase pode ter só clientes, processos e prazos, documentos e financeiro. O resto entra quando fizer sentido.'],
      ['Quanto custa?', 'Depende dos módulos da primeira fase. Depois de um Raio-X de 20 minutos do escritório você recebe uma proposta com valor fechado.'],
      FAQ_DADOS
    ]
  },
  {
    slug: 'outros-segmentos', diag: 'outro', nome: 'Outros segmentos', curto: 'qualquer tipo de empresa', outro: true,
    title: 'Sistema de gestão sob medida para qualquer tipo de empresa no DF',
    desc: 'Gestão integrada sob medida para empresas de qualquer segmento no DF: comércio, serviços ou indústria. Financeiro, comercial, operação, equipe e documentos numa base só, desenhados a partir dos seus processos.',
    h1: 'Sistema sob medida para qualquer tipo de empresa.',
    lead: 'Não importa o seu ramo: eu mapeio como a sua empresa funciona e entrego financeiro, comercial, operação e documentos numa base só, do jeito que você trabalha.',
    wa: 'Olá, Matheus! Minha empresa é de outro segmento e quero entender como ficaria a gestão integrada aqui.',
    sinais: [
      'Cada setor usa uma ferramenta diferente e nenhuma conversa com a outra.',
      'Informação importante vive em planilhas e grupos de WhatsApp.',
      'Para saber como a empresa está, você precisa perguntar a alguém.',
      'Sistema pronto não se encaixa no jeito que a sua empresa trabalha.'
    ],
    ganhos: [
      ['Feito para o seu processo', 'O sistema se adapta à empresa, não o contrário.'],
      ['Uma base única de informações', 'Financeiro, comercial, operação e documentos falando a mesma língua.'],
      ['Decisão com número', 'Painel com caixa, vendas e operação atualizado em tempo real.'],
      ['Empresa com autonomia', 'Processos registrados, sem depender da memória de ninguém.']
    ],
    extra: 'Já atendi incorporadoras, consultorias, restaurantes e órgãos públicos. O método é o mesmo para qualquer ramo: primeiro entendo e mapeio os processos, depois desenvolvo o sistema por etapas, começando pelo setor que mais pesa.',
    prova: {
      titulo: 'Método testado em empresas de ramos diferentes.',
      texto: ['Trabalhei dentro de uma incorporadora do DF automatizando obras, finanças e projetos, participei da gestão integrada de uma consultoria de Brasília e hoje desenvolvo sistemas de abrangência nacional no Exército Brasileiro.', 'O que muda de um ramo para outro são os processos. É por isso que tudo começa pelo mapeamento.'],
      nums: [['47', 'processos mapeados numa só empresa'], ['1 base', 'para todos os setores'], ['Por etapas', 'sem parar a operação']],
      link: ['/cases/', 'Ver os cases']
    },
    faq: [
      ['Vocês atendem o meu segmento?', 'Muito provavelmente sim. O sistema é feito sob medida a partir do mapeamento dos seus processos, então serve para comércio, serviços ou indústria.'],
      ['Preciso trocar tudo de uma vez?', 'Não. Começamos pelo setor que mais pesa hoje e os outros entram por etapas, sem parar a operação.'],
      FAQ_DADOS
    ]
  }
];

/* Perguntas gerais (página /perguntas-frequentes/) */
export const FAQ_GERAL = [
  ['O que é gestão integrada?', 'É ter os setores da empresa (financeiro, comercial, operação, documentos) num sistema só, com uma base única de informações. O que acontece num setor já aparece nos outros, sem redigitar e sem planilhas paralelas.'],
  ['Vocês vendem sistema pronto ou sob medida?', 'Sob medida. Primeiro eu entendo como a sua empresa funciona e mapeio os processos; depois desenho e desenvolvo o sistema para esse jeito de trabalhar.'],
  ['Quanto custa um sistema sob medida?', 'Depende dos setores que entram na primeira fase. Depois de uma conversa de 20 minutos e do mapeamento, você recebe uma proposta com valor fechado. Para alguns segmentos, como confeitarias e restaurantes, existem versões padronizadas com preço mais acessível.'],
  ['Quanto tempo leva?', 'O prazo sai na proposta, depois do mapeamento. Começamos pelo setor que mais pesa, para você sentir o ganho cedo, e os outros entram por etapas, sem parar a operação.'],
  FAQ_DADOS,
  ['Como começo?', 'Faça o diagnóstico de gestão integrada no site ou chame no WhatsApp. Numa conversa de 20 minutos eu mostro o que dá para resolver e por onde começar.']
];
