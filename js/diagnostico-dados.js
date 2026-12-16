/* ==========================================================================
   DADOS DO DIAGNÓSTICO DE GESTÃO INTEGRADA
   --------------------------------------------------------------------------
   Cada NICHO tem SETORES. Cada setor tem:
   • hoje / sistema: as 5 etapas do processo  [texto, consequência]
   • kpis: 4 números do painel               [rótulo, valor, nota, 'up'|'dn'|'']
   • grafico: 6 meses, uma ou duas séries     (a = azul, b = cinza)
   • lado: barras de um recorte               [nome, info, % da barra, ruim?]
   • lista: tabela curta                      [col1, col2, col3, etiqueta, 'a'|'p'|'ok']
   • ganhos: 4 frases de ganho                [título, texto]
   • perguntas: 5 de sim/não                  [pergunta, ponto de atenção se "não"]
   Todos os números são de exemplo.
   ========================================================================== */

window.DIAG = {
  whatsapp: '5561998693512',
  meses: ['jun', 'jul', 'ago', 'set', 'out', 'nov'],

  nichos: [
    /* ------------------------------------------------------------------ */
    {
      id: 'incorporadora', nome: 'Incorporadora', sub: 'Obras e empreendimentos', sua: 'sua incorporadora', da: 'da incorporadora',
      pagina: '/solucoes/incorporadoras/',
      icone: '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4M10 10h4M10 14h4M10 18h4"/>',
      setores: [
        {
          id: 'financeiro', nome: 'Financeiro', sub: 'Pagar, receber e resultado por obra', destaque: true,
          titulo: 'Financeiro da incorporadora, integrado.',
          lead: 'Cada real ligado ao empreendimento certo, da compra do insumo ao resultado da obra.',
          hoje: [['Engenheiro pede insumo pelo WhatsApp', 'Sem registro'], ['Compra feita sem regra de aprovação', 'Gasto fora do orçamento'], ['Boleto vai para uma planilha', 'Vencimento esquecido'], ['Pagamento sem obra definida', 'Custo misturado'], ['Resultado só no fim do empreendimento', 'Surpresa no caixa']],
          sistema: [['Pedido de insumo pelo celular, na obra', 'Registrado com foto'], ['Aprovação por valor e por responsável', 'Dentro do orçamento'], ['Conta a pagar já no empreendimento certo', 'Alerta de vencimento'], ['Pagamento e baixa no mesmo lugar', 'Caixa atualizado'], ['Resultado de cada obra em tempo real', 'Decisão no dia']],
          kpis: [['Recebido em novembro', 'R$ 1,28 mi', '↑ 9% sobre outubro', 'up'], ['A receber em 30 dias', 'R$ 2,41 mi', '312 parcelas de compradores', ''], ['A pagar em 30 dias', 'R$ 1,62 mi', '87 contas, 14 aguardando aprovação', ''], ['Em atraso', 'R$ 38 mil', '9 parcelas de compradores', 'dn']],
          grafico: { titulo: 'Entradas e saídas, últimos 6 meses', a: [58, 62, 55, 70, 78, 86], b: [50, 57, 61, 59, 66, 69], la: 'Entradas', lb: 'Saídas' },
          lado: { titulo: 'Resultado por empreendimento', itens: [['Residencial Aurora', 'R$ 612 mil · margem 24%', 82], ['Edifício Vista Parque', 'R$ 418 mil · margem 19%', 62], ['Condomínio Águas Claras', 'R$ 96 mil · margem 6%', 22, true]] },
          lista: { titulo: 'Próximos vencimentos', cols: ['Conta', 'Obra', 'Valor'], linhas: [['Concreto usinado', 'Aurora', 'R$ 84.300', 'Aprovar', 'a'], ['Folha de obra', 'Vista Parque', 'R$ 61.900', 'Amanhã', 'p'], ['Esquadrias', 'Águas Claras', 'R$ 37.500', 'Aprovada', 'ok']] },
          ganhos: [['Sabe quanto cada obra dá', 'Margem real por empreendimento, sem esperar a obra acabar.'], ['Compra dentro do orçamento', 'Nenhum insumo é pago sem passar pela aprovação certa.'], ['Caixa sem surpresa', 'Entradas e saídas dos próximos 30 dias numa tela só.'], ['Uma base só', 'Financeiro, obras e vendas falando a mesma língua, sem várias assinaturas desconectadas.']],
          perguntas: [['Você sabe hoje quanto entra nos próximos 30 dias?', 'O caixa dos próximos 30 dias não está à vista: decisões de compra viram aposta.'], ['Pagar e receber ficam no mesmo lugar, sem planilhas soltas?', 'Planilhas soltas atrasam o fechamento do mês e abrem espaço para erro.'], ['Você sabe a margem de cada empreendimento separado?', 'Os custos das obras estão misturados: a margem real só aparece no fim.'], ['Toda compra passa por aprovação antes de ser paga?', 'Compra sem aprovação estoura o orçamento da obra sem ninguém ver.'], ['Você fecha o mês em menos de 2 dias?', 'Fechamento lento significa números velhos na hora de decidir.']]
        },
        {
          id: 'obras', nome: 'Obras e insumos', sub: 'Cronograma, medição e compras',
          titulo: 'Obras e insumos sob controle, do canteiro ao escritório.',
          lead: 'O que foi feito, o que foi comprado e o que está atrasado, de cada obra, sem precisar ligar para o engenheiro.',
          hoje: [['Cronograma numa planilha que ninguém atualiza', 'Atraso descoberto tarde'], ['Diário de obra no caderno ou no grupo', 'Informação perdida'], ['Medição calculada à mão', 'Pagamento errado ao empreiteiro'], ['Insumo pedido sem olhar o estoque', 'Compra em dobro'], ['Dono liga para saber como está', 'Tempo de todo mundo']],
          sistema: [['Cronograma por etapa, com % real', 'Atraso aparece no dia'], ['Diário de obra no celular, com fotos', 'Histórico completo'], ['Medição ligada ao cronograma', 'Paga o que foi feito'], ['Pedido de insumo confere estoque e orçamento', 'Sem desperdício'], ['Painel da obra aberto para o dono', 'Visão a qualquer hora']],
          kpis: [['Obras em andamento', '3', '1 com etapa atrasada', ''], ['Avanço físico médio', '64%', 'Previsto: 68%', 'dn'], ['Insumos pedidos no mês', '142', '18 aguardando aprovação', ''], ['Gasto x orçamento', '97%', 'Dentro do previsto', 'up']],
          grafico: { titulo: 'Avanço físico previsto e realizado (%)', a: [22, 31, 40, 49, 57, 64], b: [24, 33, 42, 51, 60, 68], la: 'Realizado', lb: 'Previsto' },
          lado: { titulo: 'Avanço por obra', itens: [['Residencial Aurora', 'Acabamento · 82%', 82], ['Edifício Vista Parque', 'Alvenaria · 61%', 61], ['Condomínio Águas Claras', 'Fundação · 18% (previsto 26%)', 18, true]] },
          lista: { titulo: 'Pedidos de insumo', cols: ['Insumo', 'Obra', 'Qtd.'], linhas: [['Cimento CP-II', 'Águas Claras', '320 sacos', 'Aprovar', 'a'], ['Porcelanato 60x60', 'Aurora', '410 m²', 'Cotando', 'p'], ['Aço CA-50', 'Vista Parque', '6,2 t', 'Entregue', 'ok']] },
          ganhos: [['Atraso aparece no dia', 'Cada etapa com previsto x realizado, por obra.'], ['Paga o que foi feito', 'Medição do empreiteiro ligada ao avanço real.'], ['Sem compra em dobro', 'Pedido de insumo confere estoque e orçamento antes.'], ['Obra na palma da mão', 'Diário, fotos e avanço no celular do dono.']],
          perguntas: [['Você sabe o avanço real de cada obra hoje, sem ligar para ninguém?', 'O avanço da obra depende de ligação: atraso só aparece quando já custa caro.'], ['O diário de obra fica registrado num só lugar, com fotos?', 'Diário espalhado em caderno e grupo: some quando você precisa provar algo.'], ['A medição do empreiteiro sai do avanço real?', 'Medição à mão pode pagar etapa que não foi concluída.'], ['Antes de comprar insumo, alguém confere estoque e orçamento?', 'Sem conferência, a obra compra em dobro ou fora do orçamento.'], ['Você compara previsto e realizado toda semana?', 'Sem comparar, o cronograma vira só um papel bonito.']]
        },
        {
          id: 'comercial', nome: 'Comercial e vendas', sub: 'Leads, espelho de vendas e site',
          titulo: 'Do anúncio à assinatura, cada unidade acompanhada.',
          lead: 'Site do empreendimento, leads, espelho de vendas e contratos na mesma base do financeiro.',
          hoje: [['Lead chega pelo site, Instagram e WhatsApp', 'Contato esquecido'], ['Corretor anota no próprio celular', 'Cliente sai com o corretor'], ['Espelho de vendas numa planilha', 'Unidade vendida duas vezes'], ['Proposta montada à mão', 'Demora e erro de valor'], ['Contrato assinado e parcelas digitadas de novo', 'Retrabalho no financeiro']],
          sistema: [['Site do empreendimento joga o lead no sistema', 'Nenhum contato perdido'], ['Funil com dono e próximo passo', 'Histórico fica na empresa'], ['Espelho de vendas ao vivo', 'Disponível, reservada ou vendida'], ['Proposta gerada da tabela de preços', 'Na hora e sem erro'], ['Venda gera as parcelas no financeiro', 'Zero redigitação']],
          kpis: [['Leads em novembro', '186', '↑ 22% com o site do empreendimento', 'up'], ['Visitas ao decorado', '41', 'Conversão de 22%', ''], ['Unidades vendidas', '9', 'R$ 4,7 mi em VGV', 'up'], ['Leads sem retorno há 48h', '12', 'Avisar corretores', 'dn']],
          grafico: { titulo: 'Leads e vendas por mês', a: [40, 46, 52, 61, 70, 86], b: [10, 12, 14, 15, 18, 21], la: 'Leads', lb: 'Vendas (x5)' },
          lado: { titulo: 'Espelho de vendas', itens: [['Residencial Aurora', '58 de 64 vendidas', 91], ['Edifício Vista Parque', '31 de 48 vendidas', 65], ['Condomínio Águas Claras', '6 de 40 vendidas · lançamento', 15]] },
          lista: { titulo: 'Funil de hoje', cols: ['Cliente', 'Unidade', 'Etapa'], linhas: [['Família Ribeiro', 'Vista 704', 'Proposta', 'Retornar', 'a'], ['Carlos M.', 'Aurora 1102', 'Visita', 'Sábado', 'p'], ['Ana P.', 'Aurora 303', 'Contrato', 'Assinado', 'ok']] },
          ganhos: [['Nenhum lead esquecido', 'Todo contato do site e do WhatsApp entra no funil.'], ['Unidade nunca vendida duas vezes', 'Espelho de vendas atualizado no momento da reserva.'], ['Site do empreendimento incluso', 'Divulgação ligada ao sistema, sem pagar site à parte.'], ['Venda vira parcela sozinha', 'O financeiro já nasce com o contrato.']],
          perguntas: [['Todo lead do site, Instagram e WhatsApp cai num lugar só?', 'Leads espalhados: parte deles nunca recebe retorno.'], ['O histórico do cliente fica na empresa, não no celular do corretor?', 'Se o corretor sai, o cliente vai junto.'], ['O espelho de vendas é atualizado no momento da reserva?', 'Espelho atrasado pode vender a mesma unidade duas vezes.'], ['Cada empreendimento tem site próprio ligado ao comercial?', 'Sem site do empreendimento, você paga mais por lead e perde controle da origem.'], ['A venda gera as parcelas no financeiro sem redigitar?', 'Redigitar contrato no financeiro gera erro de parcela e cobrança.']]
        },
        {
          id: 'documentos', nome: 'Documentos e pós-obra', sub: 'Alvarás, contratos e assistência',
          titulo: 'Documentos com prazo e pós-obra com resposta.',
          lead: 'Alvarás, licenças, contratos e chamados de assistência com dono, prazo e alerta.',
          hoje: [['Alvarás e licenças em pastas soltas', 'Documento vencido'], ['Prazo controlado de cabeça', 'Multa e obra parada'], ['Chamado do morador pelo WhatsApp', 'Pedido esquecido'], ['Técnico vai sem histórico', 'Visita repetida'], ['Ninguém sabe quanto custa o pós-obra', 'Garantia sem controle']],
          sistema: [['Documento por empreendimento, com validade', 'Tudo num lugar'], ['Alerta 30, 15 e 5 dias antes', 'Nada vence'], ['Chamado aberto pelo morador num link', 'Protocolo e prazo'], ['Técnico vê histórico e fotos', 'Resolve na primeira visita'], ['Custo do pós-obra por empreendimento', 'Garantia medida']],
          kpis: [['Documentos ativos', '214', 'Em 3 empreendimentos', ''], ['Vencem em 30 dias', '6', '2 alvarás, 4 licenças', 'dn'], ['Chamados abertos', '17', 'Tempo médio: 3,2 dias', ''], ['Resolvidos no prazo', '91%', '↑ de 64%', 'up']],
          grafico: { titulo: 'Chamados de pós-obra por mês', a: [22, 19, 25, 18, 15, 17], b: [14, 15, 20, 16, 14, 16], la: 'Abertos', lb: 'Resolvidos' },
          lado: { titulo: 'Chamados por tipo', itens: [['Infiltração', '7 chamados', 70, true], ['Elétrica', '5 chamados', 50], ['Esquadrias', '3 chamados', 30]] },
          lista: { titulo: 'Vencimentos próximos', cols: ['Documento', 'Obra', 'Vence'], linhas: [['Licença ambiental', 'Águas Claras', '22/12', 'Renovar', 'a'], ['Alvará de construção', 'Vista Parque', '09/01', 'Em análise', 'p'], ['Habite-se', 'Aurora', '—', 'Emitido', 'ok']] },
          ganhos: [['Nada vence sem aviso', 'Alerta antes do prazo de cada documento.'], ['Morador atendido com protocolo', 'Chamado com prazo e acompanhamento.'], ['Técnico resolve na primeira visita', 'Histórico e fotos de cada unidade.'], ['Garantia com custo conhecido', 'Pós-obra medido por empreendimento.']],
          perguntas: [['Você sabe quais documentos vencem nos próximos 30 dias?', 'Sem alerta, um alvará vencido pode parar a obra.'], ['Os documentos de cada empreendimento ficam num lugar só?', 'Documento em pasta solta some quando o órgão pede.'], ['O morador abre chamado com protocolo e prazo?', 'Chamado pelo WhatsApp se perde e vira reclamação pública.'], ['O técnico chega sabendo o histórico da unidade?', 'Sem histórico, a mesma visita se repete.'], ['Você sabe quanto custa o pós-obra de cada empreendimento?', 'Sem medir, a garantia come a margem sem ninguém ver.']]
        }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'restaurante', nome: 'Restaurante', sub: 'Salão, totem e delivery', sua: 'seu restaurante', da: 'do restaurante',
      pagina: '/solucoes/restaurantes/',
      icone: '<path d="M3 11h18M5 11a7 7 0 0 1 14 0M4 15h16l-1 4H5z"/>',
      setores: [
        {
          id: 'financeiro', nome: 'Financeiro', sub: 'Vendas, taxas e lucro do mês', destaque: true,
          titulo: 'O financeiro do restaurante, alimentado pelas vendas.',
          lead: 'Cada venda do salão, do totem e do delivery já entra no caixa, com taxa e custo do prato.',
          hoje: [['Vendas em três lugares diferentes', 'Número que não fecha'], ['Taxas do cartão e do app sem conferência', 'Dinheiro escapando'], ['Contas dos fornecedores no papel', 'Juros por atraso'], ['Custo do prato estimado', 'Preço no chute'], ['Lucro só quando o contador manda', 'Decisão atrasada']],
          sistema: [['Salão, totem e delivery numa tela', 'Venda do dia na hora'], ['Taxa de cada canal calculada', 'Sabe o que sobra'], ['Contas com alerta de vencimento', 'Sem juros'], ['Ficha técnica com custo real', 'Preço certo'], ['Lucro do mês sempre à vista', 'Decide no mesmo dia']],
          kpis: [['Vendas em novembro', 'R$ 186 mil', '↑ 12% sobre outubro', 'up'], ['Ticket médio', 'R$ 58,40', '↑ R$ 6,10 com o totem', 'up'], ['A pagar em 15 dias', 'R$ 71 mil', '23 fornecedores', ''], ['Sobra do mês', 'R$ 27 mil', 'Margem de 14,5%', 'up']],
          grafico: { titulo: 'Vendas e custos, últimos 6 meses', a: [60, 63, 61, 68, 74, 82], b: [50, 52, 51, 55, 58, 62], la: 'Vendas', lb: 'Custos' },
          lado: { titulo: 'Vendas por canal', itens: [['Salão', 'R$ 92 mil · 49%', 49], ['Totem', 'R$ 51 mil · 27%', 27], ['Delivery', 'R$ 43 mil · 24% (taxa do app 23%)', 24, true]] },
          lista: { titulo: 'Contas da semana', cols: ['Fornecedor', 'Item', 'Valor'], linhas: [['Frigorífico', 'Carnes', 'R$ 8.940', 'Amanhã', 'a'], ['Hortifruti', 'Verduras', 'R$ 2.310', 'Sexta', 'p'], ['Bebidas', 'Refrigerantes', 'R$ 3.780', 'Pago', 'ok']] },
          ganhos: [['Venda do dia na hora', 'Salão, totem e delivery somados automaticamente.'], ['Sabe o que sobra de cada canal', 'Taxa do cartão e do app já descontadas.'], ['Preço certo no cardápio', 'Custo de cada prato a partir da ficha técnica.'], ['Lucro sem esperar o contador', 'Resultado do mês sempre atualizado.']],
          perguntas: [['Você sabe quanto vendeu hoje, somando salão, totem e delivery?', 'Vendas em lugares diferentes: o número do dia nunca fecha.'], ['Você sabe quanto sobra de cada canal depois das taxas?', 'Sem descontar taxas, um canal pode vender muito e lucrar pouco.'], ['Cada prato tem custo calculado pela ficha técnica?', 'Preço no chute pode esconder prato que dá prejuízo.'], ['As contas dos fornecedores têm alerta antes de vencer?', 'Conta esquecida vira juros e fornecedor insatisfeito.'], ['Você sabe o lucro do mês sem esperar o contador?', 'Lucro atrasado significa decisão atrasada.']]
        },
        {
          id: 'pedidos', nome: 'Pedidos e autoatendimento', sub: 'Totem, cozinha e fila',
          titulo: 'Mais pedidos por hora, com o cliente escolhendo sozinho.',
          lead: 'Totem e cardápio digital mandam o pedido direto para a cozinha. O equipamento é seu; o sistema é meu.',
          hoje: [['Cliente espera na fila para pedir', 'Desistência no pico'], ['Pedido anotado e levado à cozinha', 'Item trocado'], ['Adicional esquecido', 'Ticket menor'], ['Cozinha sem ordem clara', 'Prato demora'], ['Cliente pergunta se está pronto', 'Balcão cheio']],
          sistema: [['Cliente pede sozinho no totem ou no QR Code', 'Fila andando'], ['Pedido cai direto na tela da cozinha', 'Sem erro'], ['Totem sugere adicional e combo', 'Ticket maior'], ['Fila da cozinha por ordem e tempo', 'Prato sai no ritmo'], ['Chamada na tela quando fica pronto', 'Balcão livre']],
          kpis: [['Pedidos em novembro', '3.190', '↑ 18% sobre outubro', 'up'], ['Pelo totem', '41%', 'Ticket R$ 7 maior', 'up'], ['Tempo médio de preparo', '11 min', 'Meta: 12 min', 'up'], ['Pedidos no horário de pico', '96/h', 'Antes: 70/h', 'up']],
          grafico: { titulo: 'Pedidos por mês', a: [52, 55, 54, 60, 68, 80], b: [0, 0, 8, 18, 26, 33], la: 'Total', lb: 'Pelo totem' },
          lado: { titulo: 'Adicionais mais aceitos no totem', itens: [['Batata grande', '38% aceitam', 76], ['Refrigerante no combo', '31% aceitam', 62], ['Sobremesa', '12% aceitam', 24]] },
          lista: { titulo: 'Cozinha agora', cols: ['Pedido', 'Origem', 'Tempo'], linhas: [['#482 Smash duplo', 'Totem', '9 min', 'Atenção', 'a'], ['#483 Salada', 'Salão', '4 min', 'Preparo', 'p'], ['#479 Combo família', 'Delivery', '—', 'Pronto', 'ok']] },
          ganhos: [['Vende mais no pico', 'Mais pedidos por hora com a fila andando.'], ['Ticket médio maior', 'O totem oferece adicional e combo em todo pedido.'], ['Cozinha no ritmo', 'Pedido chega certo e na ordem.'], ['Atendimento mais rápido', 'Equipe livre para cuidar do salão.']],
          perguntas: [['No horário de pico, a fila anda sem cliente desistir?', 'Fila parada no pico é venda que vai embora.'], ['Todo pedido oferece adicional ou combo?', 'Sem sugestão automática, o ticket médio fica abaixo do que poderia.'], ['O pedido chega na cozinha sem ser reescrito?', 'Pedido reescrito troca item e atrasa o prato.'], ['A cozinha vê a fila por ordem e tempo?', 'Sem ordem clara, prato simples espera atrás de prato demorado.'], ['O cliente sabe quando o pedido ficou pronto sem perguntar?', 'Balcão cheio de gente perguntando atrasa todo mundo.']]
        },
        {
          id: 'cardapio', nome: 'Cardápio e estoque', sub: 'Ficha técnica e compras',
          titulo: 'Cardápio que dá lucro e estoque que não falta.',
          lead: 'Cada venda baixa os ingredientes e mostra o que comprar, antes de faltar.',
          hoje: [['Estoque conferido no olho', 'Falta no meio do serviço'], ['Compra feita na pressa', 'Preço mais alto'], ['Ingrediente vence na câmara', 'Desperdício'], ['Preço do cardápio desatualizado', 'Margem caindo'], ['Ninguém sabe o prato campeão', 'Cardápio inchado']],
          sistema: [['Venda baixa os ingredientes', 'Estoque sempre certo'], ['Lista de compra sugerida', 'Compra planejada'], ['Alerta de validade', 'Menos desperdício'], ['Preço sugerido pela margem', 'Margem protegida'], ['Ranking de pratos por lucro', 'Cardápio enxuto']],
          kpis: [['Itens com estoque baixo', '7', 'Comprar até quinta', 'dn'], ['Desperdício em novembro', 'R$ 1.840', '↓ 38% com alerta de validade', 'up'], ['Custo de insumos', '31%', 'Meta: até 32%', 'up'], ['Pratos no cardápio', '42', '8 com margem baixa', '']],
          grafico: { titulo: 'Custo de insumos sobre as vendas (%)', a: [36, 35, 34, 33, 32, 31], la: 'Custo %' },
          lado: { titulo: 'Pratos que mais lucram', itens: [['Smash duplo', 'R$ 21,40 por venda', 86], ['Combo família', 'R$ 38,90 por venda', 74], ['Salada da casa', 'R$ 6,20 por venda', 20, true]] },
          lista: { titulo: 'Comprar esta semana', cols: ['Item', 'Estoque', 'Sugestão'], linhas: [['Pão brioche', '40 un', '400 un', 'Urgente', 'a'], ['Cheddar', '3 kg', '12 kg', 'Quinta', 'p'], ['Batata congelada', '60 kg', '—', 'Ok', 'ok']] },
          ganhos: [['Nada falta no serviço', 'Alerta de estoque mínimo por ingrediente.'], ['Compra planejada', 'Lista sugerida pelo que realmente sai.'], ['Menos desperdício', 'Validade controlada.'], ['Cardápio que dá lucro', 'Ranking de pratos por margem.']],
          perguntas: [['O estoque baixa sozinho a cada venda?', 'Estoque no olho: o ingrediente acaba no meio do serviço.'], ['Você tem lista de compra sugerida pelo consumo?', 'Compra na pressa custa mais caro.'], ['Algum alerta avisa antes de o ingrediente vencer?', 'Ingrediente vencido é dinheiro no lixo.'], ['Você sabe a margem de cada prato?', 'Prato que vende muito pode ser o que menos lucra.'], ['O preço do cardápio acompanha o custo dos insumos?', 'Preço parado com custo subindo: a margem cai todo mês.']]
        },
        {
          id: 'clientes', nome: 'Clientes e fidelidade', sub: 'Cadastro, retorno e promoções',
          titulo: 'Cliente que volta mais vezes.',
          lead: 'Cada pedido do totem e do delivery cadastra o cliente e alimenta promoções que trazem ele de volta.',
          hoje: [['Cliente compra e vai embora', 'Sem cadastro'], ['Promoção para todo mundo igual', 'Pouco retorno'], ['Aniversário passa em branco', 'Chance perdida'], ['Avaliação ruim descoberta tarde', 'Nota cai'], ['Não sabe quem sumiu', 'Cliente perdido']],
          sistema: [['Cadastro rápido no totem e no delivery', 'Base própria'], ['Promoção pelo perfil de compra', 'Mais retorno'], ['Mensagem de aniversário automática', 'Visita garantida'], ['Pesquisa curta após o pedido', 'Problema resolvido cedo'], ['Lista de quem sumiu há 30 dias', 'Campanha de volta']],
          kpis: [['Clientes cadastrados', '2.840', '↑ 410 em novembro', 'up'], ['Voltaram em 30 dias', '38%', '↑ de 27%', 'up'], ['Nota média', '4,7', '212 avaliações', 'up'], ['Sumiram há 30 dias', '316', 'Mandar campanha', 'dn']],
          grafico: { titulo: 'Clientes novos e que voltaram', a: [180, 210, 230, 290, 350, 410], b: [120, 140, 160, 210, 260, 330], la: 'Novos', lb: 'Voltaram' },
          lado: { titulo: 'Campanhas do mês', itens: [['Aniversariantes', '62% usaram o cupom', 62], ['Volta em 30 dias', '24% voltaram', 24], ['Combo de quarta', '31% de aumento na quarta', 31]] },
          lista: { titulo: 'Clientes para reativar', cols: ['Cliente', 'Última compra', 'Gasto'], linhas: [['Juliana S.', '34 dias', 'R$ 640', 'Enviar', 'a'], ['Roberto L.', '41 dias', 'R$ 510', 'Enviado', 'p'], ['Paula M.', 'ontem', 'R$ 1.120', 'Voltou', 'ok']] },
          ganhos: [['Base de clientes sua', 'Cadastro feito em cada pedido, sem depender do app.'], ['Cliente volta mais', 'Campanha certa para cada perfil.'], ['Nota alta', 'Problema resolvido antes de virar avaliação ruim.'], ['Ninguém some sem você ver', 'Lista de quem parou de comprar.']],
          perguntas: [['Você tem cadastro dos clientes que compram com você?', 'Sem cadastro, o cliente que veio uma vez não volta a ouvir de você.'], ['Suas promoções são diferentes por perfil de cliente?', 'Promoção igual para todos traz pouco retorno.'], ['O aniversário do cliente gera uma mensagem automática?', 'Aniversário é a visita mais fácil de ganhar.'], ['Você pergunta a nota logo depois do pedido?', 'Problema descoberto tarde vira avaliação pública ruim.'], ['Você sabe quais clientes pararam de comprar?', 'Cliente que sumiu é venda recorrente perdida.']]
        }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'provedor', nome: 'Provedor de internet', sub: 'Planos, rede e técnicos', sua: 'seu provedor', da: 'do provedor',
      pagina: '/solucoes/provedores-de-internet/',
      icone: '<path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5M19.1 4.9C23 8.8 23 15.1 19.1 19"/><circle cx="12" cy="12" r="2"/>',
      setores: [
        {
          id: 'financeiro', nome: 'Financeiro', sub: 'Mensalidades e inadimplência', destaque: true,
          titulo: 'Mensalidade cobrada, inadimplência sob controle.',
          lead: 'Boleto, Pix e bloqueio automático ligados ao contrato de cada assinante.',
          hoje: [['Boleto gerado num sistema, contrato em outro', 'Cliente sem cobrança'], ['Pagamento conferido no extrato', 'Horas por semana'], ['Cobrança de atraso pelo WhatsApp', 'Inadimplência crescendo'], ['Bloqueio e desbloqueio à mão', 'Cliente pagou e continua sem internet'], ['Resultado por plano desconhecido', 'Plano que dá prejuízo']],
          sistema: [['Contrato gera a cobrança sozinho', 'Ninguém fica de fora'], ['Pix e boleto com baixa automática', 'Conferência zero'], ['Régua de cobrança automática', 'Inadimplência caindo'], ['Bloqueio e liberação automáticos', 'Cliente feliz'], ['Receita e custo por plano', 'Plano certo para vender']],
          kpis: [['Recebido em novembro', 'R$ 312 mil', '↑ 6% sobre outubro', 'up'], ['A receber em 30 dias', 'R$ 298 mil', '3.120 assinantes', ''], ['Inadimplência', '4,1%', '↓ de 7,8%', 'up'], ['Em atraso', 'R$ 21 mil', '214 assinantes', 'dn']],
          grafico: { titulo: 'Faturado e recebido, últimos 6 meses', a: [70, 72, 75, 78, 80, 84], b: [64, 66, 70, 73, 76, 80], la: 'Faturado', lb: 'Recebido' },
          lado: { titulo: 'Receita por plano', itens: [['500 Mega', 'R$ 141 mil · 45%', 45], ['1 Giga', 'R$ 87 mil · 28%', 28], ['300 Mega', 'R$ 59 mil · 19%', 19], ['Empresarial', 'R$ 25 mil · 8%', 8]] },
          lista: { titulo: 'Régua de cobrança hoje', cols: ['Assinante', 'Atraso', 'Valor'], linhas: [['Bruno A.', '12 dias', 'R$ 119,90', 'Bloquear', 'a'], ['Maria C.', '3 dias', 'R$ 99,90', 'Lembrete', 'p'], ['Empresa X', '—', 'R$ 489,00', 'Pago', 'ok']] },
          ganhos: [['Cobrança no automático', 'Contrato, boleto e Pix ligados.'], ['Inadimplência menor', 'Régua de lembretes antes e depois do vencimento.'], ['Cliente liberado na hora', 'Pagou, a internet volta sozinha.'], ['Sabe qual plano dá lucro', 'Receita e custo por plano e por região.']],
          perguntas: [['Todo contrato ativo gera cobrança sem ninguém lembrar?', 'Contrato sem cobrança é internet de graça.'], ['O pagamento dá baixa sozinho, sem conferir extrato?', 'Conferir extrato à mão toma horas toda semana.'], ['Existe lembrete automático antes e depois do vencimento?', 'Sem régua de cobrança, a inadimplência só cresce.'], ['Bloqueio e liberação acontecem sozinhos?', 'Cliente que pagou e continua sem internet liga irritado.'], ['Você sabe quanto cada plano dá de resultado?', 'Sem esse número, você pode estar vendendo o plano errado.']]
        },
        {
          id: 'vendas', nome: 'Vendas e instalações', sub: 'Leads, viabilidade e agenda',
          titulo: 'Da consulta de viabilidade à internet funcionando.',
          lead: 'Lead, viabilidade, contrato e ordem de instalação num fluxo só.',
          hoje: [['Lead chega pelo WhatsApp', 'Resposta demorada'], ['Viabilidade conferida no mapa à mão', 'Venda sem porta livre'], ['Contrato em papel', 'Assinatura atrasa'], ['Instalação marcada no grupo', 'Técnico não aparece'], ['Ninguém mede quanto vende', 'Meta no escuro']],
          sistema: [['Lead registrado com origem', 'Resposta rápida'], ['Viabilidade pelo endereço', 'Só vende onde atende'], ['Contrato assinado no celular', 'Venda fechada na hora'], ['Agenda de instalação por técnico', 'Horário cumprido'], ['Funil de vendas medido', 'Meta clara']],
          kpis: [['Leads em novembro', '284', '↑ 15%', 'up'], ['Vendas', '131', 'Conversão de 46%', 'up'], ['Instalações no prazo', '92%', 'Meta: 90%', 'up'], ['Sem viabilidade', '38', 'Endereços para expandir', '']],
          grafico: { titulo: 'Leads e vendas por mês', a: [190, 210, 220, 240, 250, 284], b: [80, 92, 98, 110, 118, 131], la: 'Leads', lb: 'Vendas' },
          lado: { titulo: 'Vendas por região', itens: [['Ceilândia', '52 vendas', 80], ['Taguatinga', '41 vendas', 63], ['Samambaia', '38 vendas', 58]] },
          lista: { titulo: 'Instalações de amanhã', cols: ['Cliente', 'Plano', 'Técnico'], linhas: [['Rafael T.', '500 Mega', 'Sem técnico', 'Atribuir', 'a'], ['Clínica Vida', 'Empresarial', 'João', '08h', 'p'], ['Ana R.', '1 Giga', 'Pedro', 'Confirmado', 'ok']] },
          ganhos: [['Resposta rápida', 'Todo lead entra no funil com origem.'], ['Só vende onde atende', 'Viabilidade pelo endereço na hora da venda.'], ['Venda fechada no celular', 'Contrato digital.'], ['Instalação no horário', 'Agenda por técnico, com confirmação.']],
          perguntas: [['Todo lead fica registrado com a origem?', 'Sem origem, você não sabe qual anúncio dá venda.'], ['A viabilidade é conferida pelo endereço antes de vender?', 'Venda sem porta livre vira cancelamento e reclamação.'], ['O contrato é assinado no celular?', 'Contrato em papel atrasa a venda e se perde.'], ['A agenda de instalação é por técnico, com confirmação?', 'Instalação marcada no grupo falha e queima a primeira impressão.'], ['Você acompanha a conversão de lead em venda?', 'Sem funil medido, a meta de vendas é chute.']]
        },
        {
          id: 'suporte', nome: 'Suporte e técnicos', sub: 'Chamados e ordens de serviço',
          titulo: 'Chamado resolvido rápido, técnico na rota certa.',
          lead: 'Chamados com prioridade, ordens de serviço no celular do técnico e histórico de cada assinante.',
          hoje: [['Chamado chega por vários canais', 'Pedido perdido'], ['Sem prioridade', 'Empresa espera igual a todos'], ['OS passada pelo grupo', 'Técnico sem informação'], ['Fechamento sem foto', 'Retrabalho'], ['Mesma queda volta toda semana', 'Cancelamento']],
          sistema: [['Chamado único com protocolo', 'Nada se perde'], ['Prioridade por plano e por tipo', 'Cliente certo primeiro'], ['OS no celular, com rota', 'Técnico preparado'], ['Fechamento com foto e assinatura', 'Prova do serviço'], ['Alerta de chamado repetido', 'Problema resolvido de vez']],
          kpis: [['Chamados em novembro', '412', '↓ 9% sobre outubro', 'up'], ['Tempo médio de solução', '5,4 h', 'Meta: 6 h', 'up'], ['Resolvidos na 1ª visita', '83%', '↑ de 71%', 'up'], ['Chamados repetidos', '27', 'Mesmo cliente em 30 dias', 'dn']],
          grafico: { titulo: 'Chamados por mês', a: [480, 470, 455, 440, 452, 412], la: 'Chamados' },
          lado: { titulo: 'Motivos dos chamados', itens: [['Lentidão', '38%', 38], ['Sem conexão', '29%', 29, true], ['Troca de senha / Wi-Fi', '21%', 21], ['Financeiro', '12%', 12]] },
          lista: { titulo: 'Ordens de serviço abertas', cols: ['Assinante', 'Motivo', 'Técnico'], linhas: [['Mercado Bom Preço', 'Sem conexão', 'João', 'Urgente', 'a'], ['Lucas F.', 'Lentidão', 'Pedro', 'Rota', 'p'], ['Carla D.', 'Troca de ONU', 'João', 'Feita', 'ok']] },
          ganhos: [['Nenhum chamado perdido', 'Protocolo único para todos os canais.'], ['Cliente certo primeiro', 'Prioridade por plano e tipo de problema.'], ['Técnico resolve de primeira', 'OS com histórico e rota no celular.'], ['Menos cancelamento', 'Alerta de problema repetido.']],
          perguntas: [['Todo chamado vira protocolo num lugar só?', 'Chamado em vários canais: alguém fica sem resposta.'], ['Existe prioridade por plano e por tipo de problema?', 'Cliente empresarial esperando igual a todos é cancelamento à vista.'], ['O técnico recebe a OS com histórico no celular?', 'Técnico sem histórico volta duas vezes ao mesmo lugar.'], ['O fechamento da OS tem foto e assinatura?', 'Sem prova, o serviço vira discussão.'], ['Você sabe quais clientes abrem chamado repetido?', 'Chamado repetido é o principal sinal de cancelamento.']]
        },
        {
          id: 'rede', nome: 'Rede e estoque', sub: 'Equipamentos, CTOs e portas',
          titulo: 'Rede documentada e equipamento rastreado.',
          lead: 'Cada ONU, roteador e porta de CTO ligado ao assinante e ao endereço.',
          hoje: [['Equipamento sai do estoque sem registro', 'ONU sumida'], ['Porta da CTO anotada em planilha', 'Venda sem porta'], ['Comodato sem controle', 'Equipamento não volta'], ['Mapa da rede desatualizado', 'Manutenção às cegas'], ['Compra de material de última hora', 'Instalação parada']],
          sistema: [['Saída de estoque por técnico e OS', 'Tudo rastreado'], ['Ocupação de cada CTO', 'Sabe onde vender'], ['Comodato ligado ao contrato', 'Recolhe no cancelamento'], ['Rede documentada por endereço', 'Manutenção rápida'], ['Alerta de estoque mínimo', 'Material sempre disponível']],
          kpis: [['ONUs em estoque', '186', 'Mínimo: 150', 'up'], ['CTOs com 90% ocupadas', '14', 'Expandir', 'dn'], ['Equipamentos em comodato', '3.040', '27 a recolher', ''], ['Perdas no ano', 'R$ 4,2 mil', '↓ 71%', 'up']],
          grafico: { titulo: 'Ocupação média das CTOs (%)', a: [61, 64, 66, 69, 71, 74], la: 'Ocupação' },
          lado: { titulo: 'CTOs mais cheias', itens: [['CTO-118 Ceilândia Norte', '15 de 16 portas', 94, true], ['CTO-072 Taguatinga Sul', '14 de 16 portas', 88], ['CTO-205 Samambaia', '12 de 16 portas', 75]] },
          lista: { titulo: 'Estoque', cols: ['Item', 'Qtd.', 'Mínimo'], linhas: [['Drop 1 fibra (m)', '1.200', '3.000', 'Comprar', 'a'], ['Roteador Wi-Fi 6', '64', '50', 'Atenção', 'p'], ['ONU GPON', '186', '150', 'Ok', 'ok']] },
          ganhos: [['Equipamento rastreado', 'Saída por técnico e por OS.'], ['Sabe onde vender', 'Ocupação de cada CTO à vista.'], ['Comodato que volta', 'Recolhimento ligado ao cancelamento.'], ['Instalação nunca para', 'Alerta de estoque mínimo.']],
          perguntas: [['Cada equipamento que sai do estoque fica ligado a uma OS?', 'ONU sem registro some e ninguém responde.'], ['Você sabe a ocupação de cada CTO hoje?', 'Sem ocupação à vista, vende onde não tem porta.'], ['O comodato é recolhido quando o cliente cancela?', 'Equipamento que não volta é prejuízo silencioso.'], ['A rede está documentada por endereço?', 'Rede sem documentação deixa a manutenção às cegas.'], ['Existe alerta de estoque mínimo?', 'Material faltando para a instalação na hora errada.']]
        }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'imobiliaria', nome: 'Imobiliária', sub: 'Vendas e locação', sua: 'sua imobiliária', da: 'da imobiliária',
      pagina: '/solucoes/imobiliarias/',
      icone: '<path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
      setores: [
        {
          id: 'financeiro', nome: 'Financeiro', sub: 'Aluguéis, repasses e comissões', destaque: true,
          titulo: 'Aluguel recebido, repasse no dia, comissão certa.',
          lead: 'Cobrança do inquilino, repasse ao proprietário e comissão do corretor ligados ao contrato.',
          hoje: [['Boleto do aluguel gerado à mão', 'Cobrança esquecida'], ['Pagamento conferido no extrato', 'Repasse atrasa'], ['Repasse calculado na planilha', 'Proprietário reclamando'], ['Comissão do corretor no caderno', 'Discussão todo mês'], ['Taxa de administração sem visão', 'Receita real desconhecida']],
          sistema: [['Contrato gera a cobrança todo mês', 'Nenhum aluguel esquecido'], ['Baixa automática de Pix e boleto', 'Conferência zero'], ['Repasse calculado com taxas e descontos', 'Proprietário em dia'], ['Comissão calculada na venda', 'Sem discussão'], ['Receita da imobiliária separada', 'Sabe o que é seu']],
          kpis: [['Aluguéis recebidos em novembro', 'R$ 486 mil', '412 contratos', 'up'], ['Repasses a fazer', 'R$ 412 mil', 'Até dia 10', ''], ['Receita da imobiliária', 'R$ 148 mil', 'Taxas e comissões', 'up'], ['Aluguéis em atraso', 'R$ 18 mil', '11 contratos', 'dn']],
          grafico: { titulo: 'Receita da imobiliária, últimos 6 meses', a: [112, 118, 121, 130, 139, 148], la: 'Receita' },
          lado: { titulo: 'De onde vem a receita', itens: [['Taxa de administração', 'R$ 58 mil · 39%', 39], ['Comissão de vendas', 'R$ 71 mil · 48%', 48], ['Taxa de locação e avaliações', 'R$ 19 mil · 13%', 13]] },
          lista: { titulo: 'Repasses da semana', cols: ['Proprietário', 'Imóvel', 'Valor'], linhas: [['Sr. Antônio', 'Apto 402 Asa Norte', 'R$ 3.420', 'Hoje', 'a'], ['Dona Lúcia', 'Casa Lago Sul', 'R$ 8.910', 'Sexta', 'p'], ['Marcos V.', 'Sala Setor Comercial', 'R$ 2.150', 'Pago', 'ok']] },
          ganhos: [['Nenhum aluguel esquecido', 'Cobrança gerada pelo contrato.'], ['Proprietário em dia', 'Repasse calculado e avisado.'], ['Comissão sem discussão', 'Regra de comissão na venda.'], ['Sabe o que é seu', 'Receita da imobiliária separada do dinheiro dos clientes.']],
          perguntas: [['Todo contrato gera a cobrança do mês sozinho?', 'Cobrança à mão: um aluguel sempre escapa.'], ['O pagamento do inquilino dá baixa sozinho?', 'Conferir extrato atrasa o repasse.'], ['O repasse ao proprietário sai calculado, com taxas e descontos?', 'Repasse na planilha gera erro e proprietário insatisfeito.'], ['A comissão de cada corretor é calculada pelo sistema?', 'Comissão no caderno vira discussão todo mês.'], ['Você sabe a receita da imobiliária separada do dinheiro dos clientes?', 'Misturar as contas esconde a receita real.']]
        },
        {
          id: 'comercial', nome: 'Captação e vendas', sub: 'Leads, imóveis e visitas',
          titulo: 'Cada lead com corretor, visita e retorno.',
          lead: 'Leads do site e dos portais caem no funil, com o imóvel certo e a visita marcada.',
          hoje: [['Lead dos portais em vários e-mails', 'Resposta lenta'], ['Corretor escolhe quem atende', 'Lead esquecido'], ['Visita marcada no WhatsApp', 'Imóvel sem chave'], ['Proposta em papel', 'Negociação perdida'], ['Não sabe qual portal vende', 'Dinheiro no anúncio errado']],
          sistema: [['Lead de todos os portais num funil', 'Resposta em minutos'], ['Distribuição automática por corretor', 'Todo lead atendido'], ['Agenda de visitas com chave', 'Visita sem desencontro'], ['Proposta registrada com histórico', 'Negociação acompanhada'], ['Venda por origem do lead', 'Anúncio no portal certo']],
          kpis: [['Leads em novembro', '624', 'De 5 origens', 'up'], ['Tempo de primeira resposta', '14 min', 'Antes: 3 h', 'up'], ['Visitas realizadas', '118', 'Conversão de 19%', ''], ['Negócios fechados', '14', 'R$ 9,8 mi em VGV', 'up']],
          grafico: { titulo: 'Leads e visitas por mês', a: [420, 450, 480, 520, 570, 624], b: [70, 78, 85, 96, 104, 118], la: 'Leads', lb: 'Visitas' },
          lado: { titulo: 'Fechamentos por origem do lead', itens: [['Site próprio', '5 negócios', 70], ['Portal A', '4 negócios', 56], ['Indicação', '3 negócios', 42], ['Portal B', '2 negócios · mais caro', 28, true]] },
          lista: { titulo: 'Leads de hoje', cols: ['Cliente', 'Interesse', 'Corretor'], linhas: [['Fernanda R.', '3 quartos Águas Claras', 'Sem corretor', 'Atribuir', 'a'], ['Diego P.', 'Sala comercial', 'Marina', 'Visita 15h', 'p'], ['Helena C.', 'Casa Lago Norte', 'Paulo', 'Proposta', 'ok']] },
          ganhos: [['Resposta em minutos', 'Leads de todos os portais num funil.'], ['Todo lead atendido', 'Distribuição automática por corretor.'], ['Visita sem desencontro', 'Agenda com chave e confirmação.'], ['Anúncio no lugar certo', 'Sabe qual origem realmente vende.']],
          perguntas: [['Os leads de todos os portais caem num lugar só?', 'Leads espalhados em e-mails: parte nunca recebe resposta.'], ['Você responde um lead novo em menos de 30 minutos?', 'Lead que espera horas já falou com outra imobiliária.'], ['A distribuição para os corretores é automática?', 'Corretor escolhendo lead deixa os difíceis para trás.'], ['A agenda de visitas controla a chave do imóvel?', 'Visita sem chave queima o cliente.'], ['Você sabe qual portal ou anúncio gera mais negócios?', 'Sem saber a origem, você paga pelo anúncio errado.']]
        },
        {
          id: 'locacao', nome: 'Contratos de locação', sub: 'Reajustes, vencimentos e vistorias',
          titulo: 'Contratos que se cuidam sozinhos.',
          lead: 'Reajuste, renovação, seguro e vistoria com data e alerta, para cada contrato.',
          hoje: [['Reajuste calculado à mão', 'Valor errado'], ['Fim de contrato descoberto tarde', 'Imóvel vago'], ['Seguro e garantia sem controle', 'Risco sem cobertura'], ['Vistoria em papel e fotos soltas', 'Discussão na saída'], ['Rescisão calculada na hora', 'Multa errada']],
          sistema: [['Reajuste automático pelo índice', 'Valor certo no mês certo'], ['Alerta de renovação 90 dias antes', 'Imóvel sem vacância'], ['Validade de seguro e garantia', 'Sempre coberto'], ['Vistoria no celular, com fotos', 'Prova na entrada e na saída'], ['Rescisão calculada pelo contrato', 'Sem erro']],
          kpis: [['Contratos ativos', '412', '↑ 18 no ano', 'up'], ['Vencem em 90 dias', '23', 'Iniciar renovação', ''], ['Reajustes neste mês', '31', 'Já calculados', 'up'], ['Imóveis vagos', '9', 'Vacância de 2,1%', 'dn']],
          grafico: { titulo: 'Vacância da carteira (%)', a: [4.8, 4.2, 3.6, 3.1, 2.6, 2.1], la: 'Vacância' },
          lado: { titulo: 'Contratos por garantia', itens: [['Seguro fiança', '186 contratos', 45], ['Caução', '132 contratos', 32], ['Fiador', '94 contratos', 23]] },
          lista: { titulo: 'Atenção nos contratos', cols: ['Imóvel', 'Assunto', 'Prazo'], linhas: [['Apto 1204 Sudoeste', 'Seguro vence', '5 dias', 'Renovar', 'a'], ['Loja CLN 210', 'Renovação', '60 dias', 'Negociar', 'p'], ['Casa Park Way', 'Reajuste IGP-M', 'Hoje', 'Feito', 'ok']] },
          ganhos: [['Reajuste no mês certo', 'Calculado pelo índice do contrato.'], ['Menos imóvel vago', 'Renovação começa 90 dias antes.'], ['Sempre coberto', 'Seguro e garantia com validade.'], ['Saída sem discussão', 'Vistoria com fotos na entrada e na saída.']],
          perguntas: [['O reajuste de cada contrato é calculado automaticamente?', 'Reajuste à mão gera valor errado e cobrança retroativa.'], ['Você é avisado 90 dias antes do fim de cada contrato?', 'Fim de contrato descoberto tarde vira imóvel vago.'], ['Seguro e garantia têm alerta de validade?', 'Garantia vencida deixa o proprietário sem cobertura.'], ['A vistoria é feita no celular, com fotos?', 'Vistoria em papel vira discussão na entrega das chaves.'], ['A rescisão sai calculada pelo contrato?', 'Multa calculada na hora costuma sair errada.']]
        },
        {
          id: 'documentos', nome: 'Documentos e atendimento', sub: 'Cadastro, análise e chamados',
          titulo: 'Cadastro aprovado rápido e inquilino atendido.',
          lead: 'Documentos do locatário, análise de crédito e chamados de manutenção num só lugar.',
          hoje: [['Documentos pedidos por WhatsApp', 'Cadastro demora dias'], ['Análise feita em vários sites', 'Cliente desiste'], ['Contrato montado no Word', 'Cláusula errada'], ['Manutenção pedida por ligação', 'Pedido esquecido'], ['Proprietário pergunta tudo por telefone', 'Equipe sobrecarregada']],
          sistema: [['Link de cadastro com upload', 'Documentos completos'], ['Análise registrada no cadastro', 'Aprovação no mesmo dia'], ['Contrato gerado por modelo', 'Sem erro'], ['Chamado de manutenção com protocolo', 'Nada esquecido'], ['Portal do proprietário', 'Menos ligações']],
          kpis: [['Cadastros em análise', '17', 'Tempo médio: 1,4 dia', 'up'], ['Contratos gerados no mês', '29', 'Por modelo', ''], ['Chamados de manutenção', '44', '6 atrasados', 'dn'], ['Acessos ao portal do proprietário', '318', '↓ 40% nas ligações', 'up']],
          grafico: { titulo: 'Dias para aprovar um cadastro', a: [5.2, 4.6, 3.8, 2.9, 2.1, 1.4], la: 'Dias' },
          lado: { titulo: 'Chamados por tipo', itens: [['Hidráulica', '16', 36], ['Elétrica', '12', 27], ['Portas e janelas', '9', 20], ['Outros', '7', 16]] },
          lista: { titulo: 'Cadastros em análise', cols: ['Pretendente', 'Imóvel', 'Falta'], linhas: [['Thiago M.', 'Apto Noroeste', 'Comprovante de renda', 'Pendente', 'a'], ['Priscila A.', 'Casa Guará', '—', 'Análise', 'p'], ['Empresa Y', 'Sala SIG', '—', 'Aprovado', 'ok']] },
          ganhos: [['Cadastro em um dia', 'Link com upload e lista do que falta.'], ['Contrato sem erro', 'Gerado por modelo, com os dados do cadastro.'], ['Manutenção com protocolo', 'Inquilino acompanha o pedido.'], ['Proprietário informado', 'Portal com extrato e documentos.']],
          perguntas: [['O pretendente envia os documentos por um link organizado?', 'Documento por WhatsApp atrasa o cadastro e o cliente desiste.'], ['Você aprova um cadastro em até 2 dias?', 'Aprovação lenta perde o inquilino para outro imóvel.'], ['O contrato é gerado por modelo, com os dados do cadastro?', 'Contrato no Word copia cláusula errada.'], ['O pedido de manutenção tem protocolo e prazo?', 'Manutenção por ligação se perde e gera reclamação.'], ['O proprietário consulta extrato e documentos sozinho?', 'Sem portal, a equipe vira central de atendimento.']]
        }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'odonto', nome: 'Clínica odontológica', sub: 'Agenda e tratamentos', sua: 'sua clínica', da: 'da clínica',
      pagina: '/solucoes/clinicas-odontologicas/',
      icone: '<path d="M12 5.5C10 3 5 3 5 8c0 3 1 5 2 9 .5 2 2 2 2.5 0l1-4h3l1 4c.5 2 2 2 2.5 0 1-4 2-6 2-9 0-5-5-5-7-2.5z"/>',
      setores: [
        {
          id: 'financeiro', nome: 'Financeiro', sub: 'Recebimentos, repasses e resultado', destaque: true,
          titulo: 'O financeiro da clínica, ligado a cada tratamento.',
          lead: 'Orçamento aprovado vira parcelas, repasse do dentista e resultado por especialidade.',
          hoje: [['Orçamento aprovado no papel', 'Parcelas sem controle'], ['Parcelas do cartão e boleto em planilha', 'Recebível desconhecido'], ['Repasse do dentista calculado à mão', 'Erro e desconfiança'], ['Despesas da clínica no caderno', 'Gasto escondido'], ['Lucro só no fim do mês', 'Sem saber o que rende']],
          sistema: [['Orçamento aprovado gera as parcelas', 'Tudo no lugar'], ['Recebíveis do cartão à vista', 'Sabe o que vai entrar'], ['Repasse calculado por procedimento', 'Dentista confia'], ['Despesas por categoria', 'Custo sob controle'], ['Resultado por especialidade', 'Sabe o que rende']],
          kpis: [['Recebido em novembro', 'R$ 164 mil', '↑ 8% sobre outubro', 'up'], ['A receber em 30 dias', 'R$ 118 mil', 'Parcelas e cartão', ''], ['Repasses a dentistas', 'R$ 47 mil', '5 profissionais', ''], ['Parcelas em atraso', 'R$ 9,4 mil', '23 pacientes', 'dn']],
          grafico: { titulo: 'Recebido e despesas, últimos 6 meses', a: [62, 65, 63, 70, 76, 82], b: [44, 46, 45, 48, 50, 52], la: 'Recebido', lb: 'Despesas' },
          lado: { titulo: 'Resultado por especialidade', itens: [['Implantes', 'R$ 58 mil · margem 41%', 82], ['Ortodontia', 'R$ 39 mil · margem 35%', 64], ['Estética', 'R$ 31 mil · margem 38%', 55], ['Clínica geral', 'R$ 36 mil · margem 12%', 22, true]] },
          lista: { titulo: 'Repasses do mês', cols: ['Profissional', 'Procedimentos', 'Valor'], linhas: [['Dr. Henrique', '38', 'R$ 18.400', 'Conferir', 'a'], ['Dra. Camila', '52', 'R$ 14.900', 'Dia 5', 'p'], ['Dr. Felipe', '27', 'R$ 9.300', 'Pago', 'ok']] },
          ganhos: [['Sabe o que vai entrar', 'Parcelas e cartões dos próximos 30 dias.'], ['Repasse sem discussão', 'Calculado por procedimento realizado.'], ['Sabe o que rende', 'Resultado por especialidade e por dentista.'], ['Inadimplência menor', 'Lembrete automático de parcela.']],
          perguntas: [['O orçamento aprovado gera as parcelas automaticamente?', 'Parcelas fora do sistema: alguma sempre fica sem cobrar.'], ['Você sabe quanto entra de cartão e parcelas nos próximos 30 dias?', 'Sem ver o recebível, o caixa vira surpresa.'], ['O repasse de cada dentista sai calculado por procedimento?', 'Repasse à mão gera erro e desconfiança na equipe.'], ['Você sabe a margem de cada especialidade?', 'A especialidade que mais atende pode ser a que menos rende.'], ['O paciente recebe lembrete antes de a parcela vencer?', 'Sem lembrete, a inadimplência cresce sozinha.']]
        },
        {
          id: 'agenda', nome: 'Agenda e cadeiras', sub: 'Horários, faltas e confirmação',
          titulo: 'Agenda cheia e cadeira ocupada.',
          lead: 'Confirmação automática, lista de espera e ocupação de cada cadeira e profissional.',
          hoje: [['Agenda num caderno ou planilha', 'Horário duplicado'], ['Confirmação por ligação', 'Recepção sobrecarregada'], ['Paciente falta sem avisar', 'Cadeira vazia'], ['Encaixe no improviso', 'Atraso geral'], ['Ocupação desconhecida', 'Contrata sem precisar']],
          sistema: [['Agenda por cadeira e profissional', 'Sem conflito'], ['Confirmação automática no WhatsApp', 'Recepção livre'], ['Lista de espera preenche faltas', 'Cadeira ocupada'], ['Encaixe com tempo do procedimento', 'Agenda no horário'], ['Ocupação por cadeira', 'Decisão com número']],
          kpis: [['Consultas em novembro', '1.140', '↑ 9%', 'up'], ['Faltas', '6,2%', '↓ de 14%', 'up'], ['Ocupação das cadeiras', '81%', 'Meta: 85%', ''], ['Horários vagos esta semana', '19', 'Oferecer à lista de espera', 'dn']],
          grafico: { titulo: 'Faltas por mês (%)', a: [14, 13, 11, 9, 7.5, 6.2], la: 'Faltas' },
          lado: { titulo: 'Ocupação por cadeira', itens: [['Cadeira 1', '92%', 92], ['Cadeira 2', '84%', 84], ['Cadeira 3', '67%', 67, true]] },
          lista: { titulo: 'Amanhã', cols: ['Paciente', 'Procedimento', 'Hora'], linhas: [['Renata S.', 'Implante', '09:00', 'Sem resposta', 'a'], ['Gustavo L.', 'Manutenção ortodôntica', '10:30', 'Lembrete', 'p'], ['Beatriz F.', 'Limpeza', '14:00', 'Confirmado', 'ok']] },
          ganhos: [['Menos faltas', 'Confirmação automática no WhatsApp.'], ['Cadeira sempre ocupada', 'Lista de espera preenche o horário vago.'], ['Recepção livre', 'Menos ligações, mais atenção ao paciente.'], ['Agenda no horário', 'Tempo de cada procedimento respeitado.']],
          perguntas: [['A confirmação de consulta é automática?', 'Confirmar por ligação toma a manhã da recepção.'], ['A taxa de faltas está abaixo de 8%?', 'Cada falta é uma cadeira parada e dinheiro perdido.'], ['Existe lista de espera para preencher horários vagos?', 'Horário vago sem lista de espera não volta.'], ['A agenda considera o tempo de cada procedimento?', 'Encaixe no improviso atrasa o dia inteiro.'], ['Você sabe a ocupação de cada cadeira?', 'Sem ocupação, você investe em cadeira que não precisa.']]
        },
        {
          id: 'tratamentos', nome: 'Orçamentos e tratamentos', sub: 'Aprovação e acompanhamento',
          titulo: 'Mais orçamentos aprovados, tratamentos até o fim.',
          lead: 'Orçamento apresentado com clareza, retorno automático e cada etapa do tratamento acompanhada.',
          hoje: [['Orçamento escrito à mão', 'Paciente não entende'], ['Ninguém liga de volta', 'Orçamento esquecido'], ['Plano de tratamento no prontuário de papel', 'Etapa pulada'], ['Paciente abandona no meio', 'Receita perdida'], ['Não sabe a taxa de aprovação', 'Sem meta']],
          sistema: [['Orçamento visual, enviado no WhatsApp', 'Paciente entende'], ['Retorno automático em 3 e 7 dias', 'Mais aprovações'], ['Plano de tratamento por etapas', 'Nada pulado'], ['Alerta de tratamento parado', 'Paciente volta'], ['Taxa de aprovação por profissional', 'Meta clara']],
          kpis: [['Orçamentos em novembro', '146', 'R$ 412 mil', ''], ['Aprovados', '58%', '↑ de 41%', 'up'], ['Tratamentos em andamento', '214', '17 parados há 30 dias', 'dn'], ['Ticket médio aprovado', 'R$ 2.830', '↑ 11%', 'up']],
          grafico: { titulo: 'Orçamentos aprovados (%)', a: [41, 44, 47, 51, 55, 58], la: 'Aprovação' },
          lado: { titulo: 'Aprovação por profissional', itens: [['Dra. Camila', '66%', 66], ['Dr. Henrique', '61%', 61], ['Dr. Felipe', '42%', 42, true]] },
          lista: { titulo: 'Orçamentos para retornar', cols: ['Paciente', 'Tratamento', 'Valor'], linhas: [['Marcelo P.', 'Lentes de contato', 'R$ 9.800', 'Retornar', 'a'], ['Sônia R.', 'Implante', 'R$ 4.200', 'Em 3 dias', 'p'], ['Igor T.', 'Clareamento', 'R$ 890', 'Aprovado', 'ok']] },
          ganhos: [['Paciente entende o valor', 'Orçamento visual, por etapas.'], ['Mais aprovações', 'Retorno automático para quem não decidiu.'], ['Tratamento até o fim', 'Alerta quando o paciente para.'], ['Equipe com meta', 'Aprovação medida por profissional.']],
          perguntas: [['O orçamento é entregue de forma visual e clara?', 'Orçamento difícil de entender vira "vou pensar".'], ['Quem não aprovou recebe retorno em até 7 dias?', 'Sem retorno, o orçamento morre na gaveta.'], ['O plano de tratamento é acompanhado por etapas?', 'Etapa pulada é receita e resultado perdidos.'], ['Você é avisado quando um paciente para o tratamento?', 'Paciente que some no meio do tratamento raramente volta sozinho.'], ['Você sabe a taxa de aprovação de cada profissional?', 'Sem esse número, não dá para treinar a apresentação.']]
        },
        {
          id: 'pacientes', nome: 'Pacientes e retorno', sub: 'Revisões, aniversários e indicações',
          titulo: 'Paciente que volta e indica.',
          lead: 'Revisões, limpezas e campanhas no momento certo, para cada paciente.',
          hoje: [['Revisão de 6 meses esquecida', 'Paciente some'], ['Aniversário passa em branco', 'Relação fria'], ['Indicação sem registro', 'Não sabe quem indica'], ['Avaliação ruim no Google', 'Clínica perde pacientes'], ['Campanha para todos igual', 'Pouco resultado']],
          sistema: [['Lembrete de revisão automático', 'Paciente volta'], ['Mensagem de aniversário', 'Relação próxima'], ['Indicação registrada e agradecida', 'Mais indicações'], ['Pesquisa após a consulta', 'Problema resolvido antes'], ['Campanha por perfil', 'Mais resultado']],
          kpis: [['Pacientes ativos', '2.380', '↑ 6% no semestre', 'up'], ['Voltaram para revisão', '47%', '↑ de 29%', 'up'], ['Indicações em novembro', '34', '12 viraram tratamento', 'up'], ['Revisões atrasadas', '286', 'Mandar lembrete', 'dn']],
          grafico: { titulo: 'Pacientes que voltaram para revisão (%)', a: [29, 32, 36, 40, 44, 47], la: 'Retorno' },
          lado: { titulo: 'De onde vêm os pacientes novos', itens: [['Indicação', '41%', 41], ['Google', '33%', 33], ['Instagram', '18%', 18], ['Convênio', '8%', 8]] },
          lista: { titulo: 'Revisões para lembrar', cols: ['Paciente', 'Última visita', 'Tipo'], linhas: [['Daniel C.', '7 meses', 'Limpeza', 'Enviar', 'a'], ['Luana M.', '6 meses', 'Revisão orto', 'Enviado', 'p'], ['Otávio R.', '6 meses', 'Limpeza', 'Agendou', 'ok']] },
          ganhos: [['Paciente volta', 'Lembrete de revisão no momento certo.'], ['Mais indicações', 'Indicação registrada e agradecida.'], ['Reputação protegida', 'Problema resolvido antes de virar avaliação ruim.'], ['Campanha que funciona', 'Mensagem por perfil de paciente.']],
          perguntas: [['O paciente recebe lembrete da revisão de 6 meses?', 'Sem lembrete, a maioria não volta sozinha.'], ['Você registra quem indicou cada paciente novo?', 'Sem registro, você não agradece nem incentiva quem indica.'], ['Você pergunta a satisfação logo depois da consulta?', 'Problema descoberto tarde vira avaliação pública ruim.'], ['O aniversário do paciente gera uma mensagem?', 'Aniversário é a lembrança mais fácil de criar.'], ['Suas campanhas são diferentes por perfil de paciente?', 'Campanha igual para todos traz pouco retorno.']]
        }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'consultoria', nome: 'Consultoria de telecom', sub: 'Outorgas e prazos', sua: 'sua consultoria', da: 'da consultoria',
      pagina: '/solucoes/consultorias-de-telecom/',
      icone: '<path d="M9 12l2 2 4-4"/><rect x="4" y="3" width="16" height="18" rx="2"/>',
      setores: [
        {
          id: 'financeiro', nome: 'Financeiro', sub: 'Contratos recorrentes e cobrança', destaque: true,
          titulo: 'Contrato recorrente cobrado, serviço avulso faturado.',
          lead: 'Assessorias mensais, outorgas e projetos com cobrança ligada ao contrato e ao andamento.',
          hoje: [['Contratos mensais numa planilha', 'Cliente sem cobrança'], ['Serviço avulso faturado quando lembra', 'Receita perdida'], ['Taxas da Anatel pagas pelo cliente sem controle', 'Discussão de reembolso'], ['Inadimplência no WhatsApp', 'Cliente devendo e sendo atendido'], ['Resultado por serviço desconhecido', 'Preço sem critério']],
          sistema: [['Contrato gera a cobrança mensal', 'Ninguém fica de fora'], ['Etapa concluída libera o faturamento', 'Fatura na hora certa'], ['Taxas e reembolsos por cliente', 'Conta clara'], ['Alerta de cliente em atraso', 'Atende sabendo'], ['Resultado por tipo de serviço', 'Preço com critério']],
          kpis: [['Recebido em novembro', 'R$ 96 mil', '↑ 7%', 'up'], ['Receita recorrente', 'R$ 61 mil/mês', '48 contratos', 'up'], ['A faturar', 'R$ 34 mil', '9 etapas concluídas', ''], ['Em atraso', 'R$ 6,2 mil', '4 clientes', 'dn']],
          grafico: { titulo: 'Recorrente e avulso, últimos 6 meses', a: [52, 54, 55, 57, 59, 61], b: [28, 22, 31, 26, 29, 35], la: 'Recorrente', lb: 'Avulso' },
          lado: { titulo: 'Receita por serviço', itens: [['Assessoria regulatória mensal', 'R$ 61 mil · 64%', 64], ['Outorga SCM', 'R$ 18 mil · 19%', 19], ['Projetos FTTH', 'R$ 11 mil · 11%', 11], ['Licenciamento de estações', 'R$ 6 mil · 6%', 6]] },
          lista: { titulo: 'Para faturar', cols: ['Cliente', 'Serviço', 'Valor'], linhas: [['NetFibra', 'Outorga concluída', 'R$ 6.500', 'Faturar', 'a'], ['ConectaMais', 'Projeto FTTH etapa 2', 'R$ 4.800', 'Sexta', 'p'], ['Vale Telecom', 'Assessoria dez.', 'R$ 1.490', 'Pago', 'ok']] },
          ganhos: [['Recorrência garantida', 'Todo contrato mensal gera cobrança.'], ['Fatura no momento certo', 'Etapa concluída avisa o financeiro.'], ['Taxas sem discussão', 'Reembolso de taxas por cliente.'], ['Preço com critério', 'Resultado por tipo de serviço.']],
          perguntas: [['Todo contrato mensal gera cobrança sem ninguém lembrar?', 'Contrato na planilha: um cliente sempre fica sem cobrança.'], ['O serviço avulso é faturado assim que a etapa termina?', 'Faturar quando lembra é dinheiro parado.'], ['As taxas pagas por cliente ficam registradas para reembolso?', 'Taxa sem registro vira prejuízo ou discussão.'], ['A equipe sabe quando um cliente está em atraso?', 'Cliente devendo continua recebendo atendimento normal.'], ['Você sabe o resultado de cada tipo de serviço?', 'Sem esse número, o preço é chute.']]
        },
        {
          id: 'processos', nome: 'Processos e prazos', sub: 'Outorgas, licenças e Anatel',
          titulo: 'Cada processo do cliente com etapa, prazo e responsável.',
          lead: 'Outorgas, licenciamentos e obrigações periódicas da Anatel com alerta antes do prazo.',
          hoje: [['Processos acompanhados em planilha', 'Etapa esquecida'], ['Prazos da Anatel na cabeça', 'Multa para o cliente'], ['Documento do cliente no e-mail', 'Retrabalho'], ['Cliente liga para saber o status', 'Equipe interrompida'], ['Obrigações periódicas sem calendário', 'Entrega atrasada']],
          sistema: [['Processo por etapas, com responsável', 'Nada esquecido'], ['Alerta de prazo 15, 7 e 2 dias antes', 'Zero multa'], ['Documentos por cliente e processo', 'Tudo à mão'], ['Portal do cliente com status', 'Menos ligações'], ['Calendário de obrigações por cliente', 'Entrega no prazo']],
          kpis: [['Processos ativos', '73', '48 clientes', ''], ['Prazos em 7 dias', '9', '3 obrigações periódicas', 'dn'], ['Entregues no prazo', '98%', '↑ de 86%', 'up'], ['Aguardando cliente', '11', 'Documentos pendentes', '']],
          grafico: { titulo: 'Processos concluídos por mês', a: [9, 11, 10, 13, 14, 16], la: 'Concluídos' },
          lado: { titulo: 'Processos por tipo', itens: [['Outorga SCM', '21', 29], ['Licenciamento de estações', '18', 25], ['Obrigações periódicas', '24', 33], ['Projetos FTTH', '10', 14]] },
          lista: { titulo: 'Prazos da semana', cols: ['Cliente', 'Obrigação', 'Prazo'], linhas: [['NetFibra', 'Coleta de dados Anatel', '2 dias', 'Urgente', 'a'], ['Vale Telecom', 'Licença de estação', '6 dias', 'Em curso', 'p'], ['ConectaMais', 'Outorga SCM', '—', 'Protocolada', 'ok']] },
          ganhos: [['Zero multa para o cliente', 'Alerta antes de cada prazo.'], ['Nada esquecido', 'Etapas com responsável.'], ['Menos ligações', 'Cliente vê o status no portal.'], ['Equipe cresce com ordem', 'Processo documentado não depende de uma pessoa.']],
          perguntas: [['Cada processo tem etapas e responsável num sistema?', 'Processo na planilha: etapa esquecida até o cliente cobrar.'], ['Você recebe alerta antes dos prazos da Anatel?', 'Prazo perdido vira multa para o cliente e desgaste para você.'], ['Os documentos ficam organizados por cliente e processo?', 'Documento no e-mail faz a equipe procurar e refazer.'], ['O cliente consegue ver o status sem ligar?', 'Cada ligação de status interrompe quem está produzindo.'], ['As obrigações periódicas de cada cliente estão num calendário?', 'Obrigação recorrente sem calendário atrasa sem aviso.']]
        },
        {
          id: 'clientes', nome: 'Clientes e contratos', sub: 'Carteira, escopo e renovação',
          titulo: 'Carteira de clientes inteira numa tela.',
          lead: 'Contrato, escopo, contatos e histórico de cada provedor atendido.',
          hoje: [['Dados do cliente em vários lugares', 'Informação desencontrada'], ['Escopo do contrato só no PDF', 'Serviço fora do escopo de graça'], ['Renovação sem alerta', 'Contrato vence sem reajuste'], ['Histórico na memória de quem atende', 'Dependência de pessoas'], ['Não sabe quem está insatisfeito', 'Cancelamento surpresa']],
          sistema: [['Ficha única do cliente', 'Uma versão da verdade'], ['Escopo contratado visível', 'Extra é cobrado'], ['Alerta de renovação e reajuste', 'Contrato em dia'], ['Histórico de atendimentos', 'Qualquer um atende'], ['Sinais de risco por cliente', 'Age antes de perder']],
          kpis: [['Clientes ativos', '48', '↑ 6 no ano', 'up'], ['Contratos a renovar em 60 dias', '7', 'Com reajuste', ''], ['Serviços extras no mês', '12', 'R$ 8,4 mil cobrados', 'up'], ['Clientes em risco', '3', 'Sem contato há 60 dias', 'dn']],
          grafico: { titulo: 'Clientes ativos', a: [42, 43, 44, 45, 46, 48], la: 'Clientes' },
          lado: { titulo: 'Clientes por porte', itens: [['Até 1 mil assinantes', '22', 46], ['1 a 5 mil', '18', 38], ['Acima de 5 mil', '8', 17]] },
          lista: { titulo: 'Renovações', cols: ['Cliente', 'Contrato', 'Vence'], linhas: [['FibraSul', 'Assessoria', '12 dias', 'Renovar', 'a'], ['NetFibra', 'Assessoria', '45 dias', 'Proposta', 'p'], ['Vale Telecom', 'Assessoria', '—', 'Renovado', 'ok']] },
          ganhos: [['Uma versão da verdade', 'Ficha única de cada cliente.'], ['Extra é cobrado', 'Escopo contratado sempre visível.'], ['Contrato em dia', 'Renovação e reajuste com alerta.'], ['Menos cancelamento', 'Sinais de risco antes de perder o cliente.']],
          perguntas: [['Os dados de cada cliente ficam numa ficha só?', 'Informação espalhada gera erro em documento oficial.'], ['A equipe vê o escopo contratado antes de atender?', 'Sem escopo à vista, serviço extra sai de graça.'], ['Você é avisado antes de cada renovação e reajuste?', 'Contrato vencido segue sem reajuste por meses.'], ['O histórico de atendimento fica registrado?', 'Histórico na cabeça de uma pessoa trava a empresa quando ela sai.'], ['Você sabe quais clientes estão em risco de cancelar?', 'Cancelamento surpresa costuma ter dado sinais antes.']]
        },
        {
          id: 'comercial', nome: 'Comercial', sub: 'Propostas e novos provedores',
          titulo: 'Proposta rápida, funil medido.',
          lead: 'Do primeiro contato do provedor à proposta aceita, com valores padronizados.',
          hoje: [['Contato chega por indicação e WhatsApp', 'Sem registro'], ['Proposta montada do zero', 'Demora dias'], ['Preço muda a cada proposta', 'Margem irregular'], ['Follow-up quando lembra', 'Proposta esquecida'], ['Não sabe a taxa de fechamento', 'Meta no escuro']],
          sistema: [['Contato registrado com origem', 'Funil completo'], ['Proposta gerada por modelo', 'Sai no mesmo dia'], ['Tabela de serviços padronizada', 'Margem certa'], ['Follow-up com lembrete', 'Nenhuma esquecida'], ['Taxa de fechamento medida', 'Meta clara']],
          kpis: [['Contatos em novembro', '19', '8 por indicação', ''], ['Propostas enviadas', '11', 'R$ 64 mil', ''], ['Fechadas', '5', 'Taxa de 45%', 'up'], ['Sem retorno há 7 dias', '3', 'Fazer follow-up', 'dn']],
          grafico: { titulo: 'Propostas e fechamentos', a: [6, 8, 7, 9, 10, 11], b: [2, 3, 3, 4, 4, 5], la: 'Propostas', lb: 'Fechadas' },
          lado: { titulo: 'Fechamentos por origem', itens: [['Indicação', '3', 60], ['Site', '1', 20], ['Eventos', '1', 20]] },
          lista: { titulo: 'Propostas em aberto', cols: ['Provedor', 'Serviço', 'Valor'], linhas: [['LinkNet', 'Outorga + assessoria', 'R$ 12.400', 'Follow-up', 'a'], ['FibraMax', 'Projeto FTTH', 'R$ 8.900', 'Analisando', 'p'], ['TopNet', 'Assessoria', 'R$ 1.290/mês', 'Aceita', 'ok']] },
          ganhos: [['Proposta no mesmo dia', 'Modelo com tabela de serviços.'], ['Margem certa', 'Preço padronizado.'], ['Nenhuma proposta esquecida', 'Follow-up com lembrete.'], ['Meta clara', 'Funil e taxa de fechamento medidos.']],
          perguntas: [['Todo contato novo fica registrado com a origem?', 'Sem registro, você não sabe de onde vêm os clientes.'], ['A proposta sai de um modelo, no mesmo dia?', 'Proposta demorada perde para o concorrente rápido.'], ['Seus preços seguem uma tabela padronizada?', 'Preço diferente a cada proposta derruba a margem.'], ['Existe lembrete de follow-up para cada proposta?', 'Proposta sem follow-up morre esquecida.'], ['Você sabe sua taxa de fechamento?', 'Sem esse número, não dá para planejar crescimento.']]
        }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'confeitaria', nome: 'Confeitaria', sub: 'Encomendas e balcão', sua: 'sua confeitaria', da: 'da confeitaria',
      pagina: '/solucoes/confeitarias/',
      icone: '<path d="M4 20h16M5 20v-6h14v6M7 14v-3h10v3M12 11V8M12 8a1.5 1.5 0 1 0 0-3"/>',
      setores: [
        {
          id: 'financeiro', nome: 'Financeiro', sub: 'Sinais, vendas e lucro por produto', destaque: true,
          titulo: 'O financeiro da confeitaria nasce das vendas.',
          lead: 'Sinal da encomenda, balcão e delivery entram sozinhos, com o lucro de cada produto.',
          hoje: [['Sinal do Pix conferido no extrato', 'Encomenda sem pagamento'], ['Venda do balcão no caderno', 'Caixa que não fecha'], ['Custo do bolo estimado', 'Preço no chute'], ['Contas dos fornecedores no papel', 'Juros por atraso'], ['Lucro só no fim do mês', 'Decisão atrasada']],
          sistema: [['Sinal confirmado na encomenda', 'Só produz o que está pago'], ['Balcão e encomendas numa tela', 'Caixa fecha sozinho'], ['Custo pela ficha técnica', 'Preço certo'], ['Contas com alerta', 'Sem juros'], ['Lucro por produto e por mês', 'Decide no dia']],
          kpis: [['Vendas em novembro', 'R$ 58 mil', '↑ 21% com encomendas online', 'up'], ['Sinais a receber', 'R$ 14 mil', '46 encomendas de Natal', ''], ['A pagar em 15 dias', 'R$ 23 mil', '11 fornecedores', ''], ['Sobra do mês', 'R$ 12,6 mil', 'Margem de 21%', 'up']],
          grafico: { titulo: 'Vendas e custos, últimos 6 meses', a: [38, 40, 41, 44, 48, 58], b: [30, 31, 32, 34, 36, 45], la: 'Vendas', lb: 'Custos' },
          lado: { titulo: 'Lucro por produto', itens: [['Torta de pistache', 'R$ 62 por unidade · 48%', 80], ['Bolo de festa (kg)', 'R$ 41 por kg · 39%', 64], ['Macarons (cx 12)', 'R$ 18 por caixa · 22%', 30, true]] },
          lista: { titulo: 'Sinais pendentes', cols: ['Cliente', 'Encomenda', 'Sinal'], linhas: [['Patrícia L.', 'Bolo 3 kg · 24/12', 'R$ 180', 'Cobrar', 'a'], ['Rodrigo S.', 'Kit Natal · 23/12', 'R$ 95', 'Aguardando', 'p'], ['Fernanda A.', 'Torre de macarons', 'R$ 240', 'Pago', 'ok']] },
          ganhos: [['Só produz o que está pago', 'Sinal confirmado antes da produção.'], ['Caixa que fecha', 'Balcão, encomendas e delivery juntos.'], ['Preço certo', 'Custo real de cada produto.'], ['Lucro sempre à vista', 'Sem esperar o fim do mês.']],
          perguntas: [['Toda encomenda tem sinal confirmado antes de produzir?', 'Produzir sem sinal é risco de bolo sem dono.'], ['Balcão e encomendas fecham no mesmo caixa?', 'Vendas em lugares diferentes: o caixa nunca bate.'], ['Cada produto tem custo calculado pela ficha técnica?', 'Produto que vende muito pode ser o que menos lucra.'], ['As contas dos fornecedores têm alerta antes de vencer?', 'Conta esquecida vira juros.'], ['Você sabe o lucro do mês sem esperar o contador?', 'Lucro atrasado é decisão atrasada.']]
        },
        {
          id: 'encomendas', nome: 'Encomendas', sub: 'Pedidos, datas e retirada',
          titulo: 'Encomenda organizada, do pedido à retirada.',
          lead: 'O cliente monta o pedido no site, paga o sinal e escolhe a data. Tudo cai no painel.',
          hoje: [['Pedido fechado em conversa longa no WhatsApp', 'Detalhe esquecido'], ['Data anotada no caderno', 'Duas encomendas no mesmo horário'], ['Foto de referência perdida', 'Bolo diferente do pedido'], ['Cliente pergunta se está pronto', 'Atendimento sem parar'], ['Não sabe quantas encomendas cabem no dia', 'Produção estourada']],
          sistema: [['Cliente monta o pedido no site', 'Tudo por escrito'], ['Calendário com limite por dia', 'Nunca aceita demais'], ['Referência anexada ao pedido', 'Sai como o cliente pediu'], ['Aviso automático de pronto', 'Menos mensagens'], ['Encomendas da semana numa tela', 'Produção planejada']],
          kpis: [['Encomendas em novembro', '214', '↑ 34%', 'up'], ['Pelo site', '61%', 'Sem troca de mensagens', 'up'], ['Encomendas de Natal', '46', 'Limite diário: 18', ''], ['Pedidos com dúvida', '4', 'Confirmar detalhe', 'dn']],
          grafico: { titulo: 'Encomendas por mês', a: [120, 128, 134, 150, 160, 214], b: [20, 40, 62, 84, 98, 131], la: 'Total', lb: 'Pelo site' },
          lado: { titulo: 'Ocupação da semana do Natal', itens: [['22/12', '14 de 18', 78], ['23/12', '18 de 18 · lotado', 100, true], ['24/12', '16 de 18', 89]] },
          lista: { titulo: 'Retiradas de amanhã', cols: ['Cliente', 'Pedido', 'Hora'], linhas: [['Juliana M.', 'Bolo 2 kg chocolate', '10h', 'Confirmar', 'a'], ['Otávio P.', 'Caixa 24 macarons', '14h', 'Produção', 'p'], ['Clara B.', 'Torta de limão', '16h', 'Pronto', 'ok']] },
          ganhos: [['Pedido sem ruído', 'Tudo por escrito, com referência.'], ['Nunca aceita demais', 'Limite de encomendas por dia.'], ['Vende enquanto você dorme', 'Site recebe pedido a qualquer hora.'], ['Menos mensagens', 'Aviso automático de pronto.']],
          perguntas: [['Seus clientes conseguem fazer a encomenda sozinhos, sem conversa longa?', 'Pedido no WhatsApp toma horas e esquece detalhe.'], ['Você tem limite de encomendas por dia?', 'Sem limite, a produção estoura nas datas fortes.'], ['A foto de referência fica anexada ao pedido?', 'Referência perdida faz o bolo sair diferente.'], ['O cliente é avisado sozinho quando o pedido fica pronto?', 'Mensagem de "já está pronto?" interrompe a produção.'], ['Você vê as encomendas da semana numa tela só?', 'Sem visão da semana, falta ingrediente na véspera.']]
        },
        {
          id: 'producao', nome: 'Produção e estoque', sub: 'O que fazer e o que comprar',
          titulo: 'Produção planejada e ingrediente que não falta.',
          lead: 'As encomendas viram lista de produção e de compras, com o estoque baixando sozinho.',
          hoje: [['Produção decidida de manhã', 'Correria'], ['Ingrediente acaba no meio', 'Encomenda atrasada'], ['Compra de última hora', 'Mais caro'], ['Validade sem controle', 'Desperdício'], ['Não sabe o rendimento de cada receita', 'Sobra ou falta']],
          sistema: [['Lista de produção do dia, pelas encomendas', 'Dia planejado'], ['Estoque baixa pela ficha técnica', 'Estoque certo'], ['Lista de compras da semana', 'Compra planejada'], ['Alerta de validade', 'Menos desperdício'], ['Rendimento por receita', 'Produz o necessário']],
          kpis: [['Itens a produzir hoje', '38', 'De 17 encomendas', ''], ['Ingredientes em falta', '3', 'Comprar até amanhã', 'dn'], ['Desperdício em novembro', 'R$ 410', '↓ 45%', 'up'], ['Custo de ingredientes', '34%', 'Meta: até 35%', 'up']],
          grafico: { titulo: 'Desperdício por mês (R$)', a: [760, 720, 650, 580, 520, 410], la: 'Desperdício' },
          lado: { titulo: 'Produção de hoje', itens: [['Massas de bolo', '12 de 15', 80], ['Recheios', '6 de 11', 55], ['Macarons', '96 de 240', 40, true]] },
          lista: { titulo: 'Comprar', cols: ['Ingrediente', 'Estoque', 'Precisa'], linhas: [['Chocolate 54%', '2 kg', '9 kg', 'Urgente', 'a'], ['Creme de leite', '8 L', '14 L', 'Amanhã', 'p'], ['Farinha de amêndoa', '6 kg', '—', 'Ok', 'ok']] },
          ganhos: [['Dia planejado', 'Lista de produção pelas encomendas.'], ['Nada falta', 'Estoque baixa pela ficha técnica.'], ['Compra planejada', 'Lista da semana, sem correria.'], ['Menos desperdício', 'Validade e rendimento controlados.']],
          perguntas: [['A lista de produção do dia sai das encomendas?', 'Produção decidida na hora vira correria.'], ['O estoque baixa sozinho pela ficha técnica?', 'Ingrediente acaba no meio da encomenda.'], ['Você tem lista de compras da semana?', 'Compra de última hora custa mais caro.'], ['Existe alerta de validade dos ingredientes?', 'Ingrediente vencido é dinheiro no lixo.'], ['Você sabe o rendimento de cada receita?', 'Sem rendimento, sobra ou falta toda semana.']]
        },
        {
          id: 'vitrine', nome: 'Site e clientes', sub: 'Divulgação e datas especiais',
          titulo: 'Site que vende e cliente que volta nas datas especiais.',
          lead: 'Vitrine online com o seu cardápio, cadastro de clientes e campanhas para as datas fortes.',
          hoje: [['Cardápio em PDF no Instagram', 'Cliente não acha o preço'], ['Cliente compra e não deixa contato', 'Sem como chamar de volta'], ['Datas especiais divulgadas em cima da hora', 'Vende menos'], ['Aniversário do cliente esquecido', 'Encomenda perdida'], ['Não sabe de onde vêm os pedidos', 'Divulgação no escuro']],
          sistema: [['Site com cardápio e preços', 'Aparece no Google'], ['Cadastro em cada encomenda', 'Base de clientes sua'], ['Campanha de Natal, Páscoa e Dia das Mães', 'Agenda cheia antes'], ['Lembrete de aniversário', 'Encomenda garantida'], ['Pedidos por origem', 'Divulga onde funciona']],
          kpis: [['Visitas ao site em novembro', '3.420', '↑ 58%', 'up'], ['Clientes cadastrados', '1.180', '↑ 214', 'up'], ['Pedidos vindos do Google', '22%', 'Antes: 0%', 'up'], ['Aniversários em dezembro', '74', 'Mandar lembrete', '']],
          grafico: { titulo: 'Visitas ao site por mês', a: [900, 1200, 1600, 2100, 2160, 3420], la: 'Visitas' },
          lado: { titulo: 'Pedidos por origem', itens: [['Instagram', '41%', 41], ['Google', '22%', 22], ['Clientes que voltaram', '27%', 27], ['Indicação', '10%', 10]] },
          lista: { titulo: 'Campanha de Natal', cols: ['Mensagem', 'Enviada', 'Pedidos'], linhas: [['Clientes de 2025', '312', '—', 'Enviar', 'a'], ['Aniversariantes', '74', '6', 'Ativa', 'p'], ['Cardápio de Natal', '1.180', '38', 'Feita', 'ok']] },
          ganhos: [['Aparece no Google', 'Site com cardápio e preços.'], ['Base de clientes sua', 'Cadastro em cada encomenda.'], ['Datas fortes mais fortes', 'Campanha com antecedência.'], ['Divulga onde funciona', 'Sabe de onde vêm os pedidos.']],
          perguntas: [['Seu cardápio com preços está num site, fácil de achar no Google?', 'Cardápio só em PDF no Instagram não aparece em busca.'], ['Você guarda o contato de quem compra?', 'Sem cadastro, o cliente de hoje não ouve de você amanhã.'], ['Suas campanhas de datas especiais saem com antecedência?', 'Divulgar em cima da hora vende menos.'], ['O aniversário do cliente gera um lembrete?', 'Aniversário é encomenda quase certa.'], ['Você sabe de onde vêm seus pedidos?', 'Sem origem, a divulgação é no escuro.']]
        }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'engenharia', nome: 'Engenharia e arquitetura', sub: 'Projetos e aprovações', sua: 'seu escritório', da: 'do escritório',
      pagina: '/solucoes/engenharia-e-arquitetura/',
      icone: '<path d="M3 21h18M5 21V9l7-6 7 6v12"/><path d="M9 21v-6h6v6"/><path d="M3 13h18"/>',
      setores: [
        {
          id: 'financeiro', nome: 'Financeiro', sub: 'Parcelas por etapa e resultado', destaque: true,
          titulo: 'Cada etapa entregue vira cobrança.',
          lead: 'Honorários parcelados por etapa do projeto, taxas reembolsáveis e resultado por cliente.',
          hoje: [['Honorário combinado no WhatsApp', 'Valor esquecido'], ['Parcela cobrada quando lembra', 'Dinheiro parado'], ['Taxas de órgão pagas do próprio bolso', 'Reembolso perdido'], ['Horas do projeto não medidas', 'Projeto no prejuízo'], ['Resultado só no fim do ano', 'Preço sem critério']],
          sistema: [['Proposta aceita gera as parcelas', 'Tudo registrado'], ['Etapa entregue libera a cobrança', 'Recebe na hora certa'], ['Taxas reembolsáveis por cliente', 'Nada fica para trás'], ['Horas por projeto', 'Sabe o custo real'], ['Resultado por tipo de projeto', 'Preço com critério']],
          kpis: [['Recebido em novembro', 'R$ 87 mil', '↑ 11%', 'up'], ['A receber em 30 dias', 'R$ 132 mil', '24 parcelas', ''], ['Taxas a reembolsar', 'R$ 4,8 mil', '7 clientes', 'dn'], ['Parcelas em atraso', 'R$ 11 mil', '3 clientes', 'dn']],
          grafico: { titulo: 'Recebido e despesas, últimos 6 meses', a: [64, 70, 66, 74, 78, 87], b: [38, 40, 41, 42, 44, 46], la: 'Recebido', lb: 'Despesas' },
          lado: { titulo: 'Resultado por tipo de projeto', itens: [['Aprovação e alvará', 'margem 46%', 78], ['Projeto arquitetônico', 'margem 38%', 64], ['Regularização', 'margem 29%', 49], ['Habite-se', 'margem 12%', 20, true]] },
          lista: { titulo: 'Para cobrar', cols: ['Cliente', 'Etapa', 'Valor'], linhas: [['Construtora Beta', 'Projeto legal entregue', 'R$ 9.600', 'Cobrar', 'a'], ['Sr. Paulo', 'Alvará protocolado', 'R$ 3.200', 'Sexta', 'p'], ['Loja Central', 'Habite-se', 'R$ 2.800', 'Pago', 'ok']] },
          ganhos: [['Recebe na hora certa', 'Etapa entregue avisa o financeiro.'], ['Nenhuma taxa esquecida', 'Reembolsos por cliente.'], ['Sabe o custo real', 'Horas por projeto.'], ['Preço com critério', 'Resultado por tipo de serviço.']],
          perguntas: [['A proposta aceita gera as parcelas automaticamente?', 'Honorário combinado no WhatsApp some na memória.'], ['A cobrança sai assim que uma etapa é entregue?', 'Cobrar quando lembra deixa dinheiro parado.'], ['As taxas pagas em nome do cliente ficam registradas para reembolso?', 'Taxa sem registro sai do seu bolso.'], ['Você mede as horas gastas em cada projeto?', 'Sem horas medidas, projeto pequeno pode dar prejuízo.'], ['Você sabe a margem de cada tipo de projeto?', 'Sem margem, o preço é chute.']]
        },
        {
          id: 'projetos', nome: 'Projetos e aprovações', sub: 'Protocolos, exigências e prazos',
          titulo: 'Cada protocolo com status, exigência e prazo.',
          lead: 'Projetos e processos de aprovação acompanhados por etapa, com alerta de prazo e exigência.',
          hoje: [['Processos acompanhados em planilha', 'Etapa esquecida'], ['Status consultado no site do órgão um por um', 'Horas perdidas'], ['Exigência descoberta tarde', 'Prazo perdido'], ['Cliente liga para saber como está', 'Equipe interrompida'], ['Prazo de validade de licença sem alerta', 'Retrabalho']],
          sistema: [['Projeto por etapas com responsável', 'Nada esquecido'], ['Status atualizado por processo', 'Visão de todos'], ['Exigência com prazo e alerta', 'Resposta no prazo'], ['Portal do cliente com andamento', 'Menos ligações'], ['Validade de licenças e alvarás', 'Renovação na hora']],
          kpis: [['Processos em andamento', '36', '14 em análise no órgão', ''], ['Exigências abertas', '5', '2 vencem em 3 dias', 'dn'], ['Aprovados em novembro', '9', '↑ 3 sobre outubro', 'up'], ['Tempo médio de aprovação', '74 dias', '↓ de 96 dias', 'up']],
          grafico: { titulo: 'Processos aprovados por mês', a: [4, 5, 6, 5, 6, 9], la: 'Aprovados' },
          lado: { titulo: 'Processos por etapa', itens: [['Projeto em elaboração', '11', 31], ['Protocolado / em análise', '14', 39], ['Exigência', '5', 14, true], ['Aguardando cliente', '6', 17]] },
          lista: { titulo: 'Prazos da semana', cols: ['Cliente', 'Processo', 'Prazo'], linhas: [['Construtora Beta', 'Exigência alvará', '3 dias', 'Urgente', 'a'], ['Clínica Sorrir', 'Aprovação de projeto', 'Em análise', 'Acompanhar', 'p'], ['Sr. Paulo', 'Habite-se', '—', 'Emitido', 'ok']] },
          ganhos: [['Nada esquecido', 'Cada processo com etapa e responsável.'], ['Exigência respondida no prazo', 'Alerta antes do vencimento.'], ['Menos ligações', 'Cliente acompanha pelo portal.'], ['Aprovação mais rápida', 'Gargalo visível em cada etapa.']],
          perguntas: [['Cada processo tem etapa e responsável num sistema?', 'Processo na planilha: etapa esquecida até o cliente cobrar.'], ['Você é avisado das exigências com prazo?', 'Exigência perdida reinicia o processo.'], ['Você vê o status de todos os processos numa tela?', 'Consultar um por um no órgão toma horas.'], ['O cliente acompanha o andamento sem ligar?', 'Ligação de status interrompe quem está projetando.'], ['A validade de licenças e alvarás tem alerta?', 'Licença vencida vira retrabalho e multa.']]
        },
        {
          id: 'clientes', nome: 'Clientes e propostas', sub: 'Orçamentos e contratos',
          titulo: 'Proposta no mesmo dia, cliente acompanhado.',
          lead: 'Do primeiro contato ao contrato assinado, com proposta padronizada e follow-up.',
          hoje: [['Pedido de orçamento pelo WhatsApp', 'Sem registro'], ['Proposta montada do zero', 'Demora'], ['Preço diferente a cada cliente', 'Margem irregular'], ['Follow-up quando lembra', 'Proposta esquecida'], ['Contrato em Word', 'Escopo confuso']],
          sistema: [['Pedido registrado com origem', 'Funil completo'], ['Proposta por modelo e tabela', 'Sai no mesmo dia'], ['Preço por tipo de serviço', 'Margem certa'], ['Lembrete de follow-up', 'Nenhuma esquecida'], ['Contrato com escopo e etapas', 'Sem mal-entendido']],
          kpis: [['Pedidos de orçamento', '27', 'Em novembro', ''], ['Propostas enviadas', '21', 'Tempo médio: 1 dia', 'up'], ['Fechadas', '9', 'Taxa de 43%', 'up'], ['Sem retorno há 7 dias', '4', 'Fazer follow-up', 'dn']],
          grafico: { titulo: 'Propostas e fechamentos', a: [14, 16, 15, 18, 19, 21], b: [5, 6, 6, 7, 8, 9], la: 'Propostas', lb: 'Fechadas' },
          lado: { titulo: 'Fechamentos por origem', itens: [['Indicação', '4', 44], ['Google', '3', 33], ['Instagram', '2', 22]] },
          lista: { titulo: 'Propostas em aberto', cols: ['Cliente', 'Serviço', 'Valor'], linhas: [['Marina L.', 'Regularização', 'R$ 6.800', 'Follow-up', 'a'], ['Grupo Vértice', 'Aprovação + projeto', 'R$ 18.500', 'Analisando', 'p'], ['Padaria Sol', 'Alvará', 'R$ 3.400', 'Aceita', 'ok']] },
          ganhos: [['Proposta no mesmo dia', 'Modelo com tabela de serviços.'], ['Margem certa', 'Preço padronizado por tipo.'], ['Nenhuma proposta esquecida', 'Follow-up com lembrete.'], ['Escopo claro', 'Contrato com etapas e entregas.']],
          perguntas: [['Todo pedido de orçamento fica registrado?', 'Pedido sem registro some no WhatsApp.'], ['A proposta sai de um modelo, no mesmo dia?', 'Proposta demorada perde para o concorrente.'], ['Seus preços seguem uma tabela por tipo de serviço?', 'Preço diferente a cada cliente derruba a margem.'], ['Existe lembrete de follow-up para cada proposta?', 'Proposta sem follow-up morre esquecida.'], ['O contrato descreve escopo e etapas?', 'Escopo confuso vira serviço extra de graça.']]
        },
        {
          id: 'documentos', nome: 'Documentos e arquivos', sub: 'Plantas, ARTs/RRTs e versões',
          titulo: 'Plantas, ARTs e documentos sempre na versão certa.',
          lead: 'Arquivos por cliente e projeto, com versão, responsável técnico e validade.',
          hoje: [['Arquivos em pastas do computador', 'Versão errada enviada'], ['ART/RRT sem controle', 'Responsabilidade descoberta'], ['Documentos do cliente por e-mail', 'Procura demorada'], ['Backup quando lembra', 'Risco de perder tudo'], ['Equipe sem acesso fora do escritório', 'Trabalho parado']],
          sistema: [['Arquivos por projeto, com versões', 'Sempre a última'], ['ART/RRT ligada ao projeto', 'Responsabilidade clara'], ['Documentos do cliente organizados', 'Acha em segundos'], ['Cópia de segurança automática', 'Nada se perde'], ['Acesso de qualquer lugar', 'Trabalho continua']],
          kpis: [['Projetos com arquivos', '58', '1.940 arquivos', ''], ['ARTs/RRTs emitidas no ano', '64', '3 a baixar', 'dn'], ['Documentos pendentes do cliente', '12', 'Em 6 projetos', ''], ['Último backup', 'Hoje 03:00', 'Automático', 'up']],
          grafico: { titulo: 'Arquivos enviados por mês', a: [180, 210, 230, 260, 280, 320], la: 'Arquivos' },
          lado: { titulo: 'Documentos pendentes', itens: [['Matrícula do imóvel', '5', 42], ['Escritura / contrato', '4', 33], ['Documentos pessoais', '3', 25]] },
          lista: { titulo: 'ARTs/RRTs', cols: ['Projeto', 'Tipo', 'Situação'], linhas: [['Galpão Ceilândia', 'ART execução', 'Baixar', 'Pendente', 'a'], ['Casa Jardim Botânico', 'RRT projeto', 'Ativa', 'Em obra', 'p'], ['Loja Central', 'ART', 'Baixada', 'Concluída', 'ok']] },
          ganhos: [['Sempre a última versão', 'Histórico de cada arquivo.'], ['Responsabilidade clara', 'ART e RRT ligadas ao projeto.'], ['Acha em segundos', 'Documentos por cliente e projeto.'], ['Nada se perde', 'Cópia de segurança automática.']],
          perguntas: [['Os arquivos de cada projeto ficam organizados com versão?', 'Versão errada enviada ao órgão vira exigência.'], ['Você controla as ARTs e RRTs de cada projeto?', 'ART esquecida deixa responsabilidade aberta.'], ['Os documentos do cliente ficam no projeto, não no e-mail?', 'Procurar documento em e-mail toma horas.'], ['Existe cópia de segurança automática?', 'Sem backup, um problema no computador apaga anos de trabalho.'], ['A equipe acessa os arquivos de fora do escritório?', 'Sem acesso, o trabalho para quando alguém está fora.']]
        }
      ]
    },
    /* ------------------------------------------------------------------ */
    {
      id: 'outro', nome: 'Outro tipo de empresa', sub: 'Comércio, serviços ou indústria', sua: 'sua empresa', da: 'da empresa',
      pagina: '/solucoes/outros-segmentos/', outro: true,
      icone: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M17.5 14v7M14 17.5h7"/>',
      setores: [
        {
          id: 'financeiro', nome: 'Financeiro', sub: 'Pagar, receber e resultado', destaque: true,
          titulo: 'O financeiro da sua empresa, numa tela só.',
          lead: 'Contas a pagar, a receber e o resultado de cada mês, sem planilha solta e sem surpresa no caixa.',
          hoje: [['Contas anotadas em planilha ou caderno', 'Vencimento esquecido'], ['Cobrança feita quando alguém lembra', 'Dinheiro parado'], ['Pagamentos sem categoria', 'Não sabe onde vai o dinheiro'], ['Extrato conferido à mão', 'Horas perdidas'], ['Resultado só quando o contador manda', 'Decisão atrasada']],
          sistema: [['Contas lançadas com vencimento e categoria', 'Alerta antes de vencer'], ['Cobrança automática ao cliente', 'Recebe em dia'], ['Gastos por centro de custo', 'Sabe onde cortar'], ['Conciliação com o banco', 'Fechamento rápido'], ['Resultado do mês em tempo real', 'Decide no dia']],
          kpis: [['Recebido em novembro', 'R$ 184 mil', '↑ 8% sobre outubro', 'up'], ['A receber em 30 dias', 'R$ 212 mil', '96 títulos', ''], ['A pagar em 30 dias', 'R$ 141 mil', '58 contas', ''], ['Em atraso', 'R$ 9,6 mil', '7 clientes', 'dn']],
          grafico: { titulo: 'Entradas e saídas, últimos 6 meses', a: [148, 156, 151, 166, 170, 184], b: [122, 128, 131, 129, 138, 141], la: 'Entradas', lb: 'Saídas' },
          lado: { titulo: 'Para onde vai o dinheiro', itens: [['Fornecedores', '38% das saídas', 76], ['Equipe', '31% das saídas', 62], ['Aluguel e estrutura', '17% das saídas', 34], ['Despesas sem categoria', '14% das saídas', 28, true]] },
          lista: { titulo: 'Próximos vencimentos', cols: ['Conta', 'Tipo', 'Valor'], linhas: [['Fornecedor principal', 'A pagar', 'R$ 18.400', 'Hoje', 'a'], ['Cliente Alfa', 'A receber', 'R$ 12.700', 'Sexta', 'p'], ['Aluguel', 'A pagar', 'R$ 6.500', 'Pago', 'ok']] },
          ganhos: [['Caixa sem surpresa', 'Os próximos 30 dias de entradas e saídas à vista.'], ['Recebe em dia', 'Cobrança sai sozinha, sem constrangimento.'], ['Sabe onde cortar', 'Cada gasto com categoria e centro de custo.'], ['Decide com número', 'Resultado do mês sem esperar o contador.']],
          perguntas: [['Você sabe hoje quanto entra nos próximos 30 dias?', 'O caixa futuro não está à vista: cada compra vira aposta.'], ['Pagar e receber ficam no mesmo lugar, sem planilhas soltas?', 'Planilhas soltas atrasam o fechamento e abrem espaço para erro.'], ['A cobrança dos clientes sai sem depender de alguém lembrar?', 'Cobrança manual deixa dinheiro parado na mão do cliente.'], ['Você sabe para onde vai cada real que sai?', 'Gasto sem categoria esconde onde dá para economizar.'], ['Você vê o resultado do mês antes do contador mandar?', 'Resultado atrasado significa decidir com número velho.']]
        },
        {
          id: 'comercial', nome: 'Comercial e clientes', sub: 'Orçamentos, vendas e follow-up',
          titulo: 'Do primeiro contato à venda fechada, sem perder ninguém.',
          lead: 'Cada pedido de orçamento registrado, proposta rápida e lembrete de retorno para não esfriar.',
          hoje: [['Pedido chega pelo WhatsApp', 'Sem registro'], ['Orçamento montado do zero', 'Cliente esfria'], ['Retorno quando alguém lembra', 'Venda perdida'], ['Histórico do cliente na cabeça do vendedor', 'Sai o vendedor, sai o cliente'], ['Não sabe de onde vêm as vendas', 'Investe no canal errado']],
          sistema: [['Todo contato registrado com origem', 'Funil completo'], ['Orçamento por modelo e tabela', 'Sai no mesmo dia'], ['Lembrete de follow-up', 'Nenhum esquecido'], ['Histórico completo de cada cliente', 'Atendimento sem recomeçar'], ['Vendas por canal e vendedor', 'Investe no que traz resultado']],
          kpis: [['Contatos em novembro', '142', '↑ 12% sobre outubro', 'up'], ['Orçamentos enviados', '88', 'Tempo médio: 4 horas', 'up'], ['Vendas fechadas', '31', 'Taxa de 35%', 'up'], ['Sem retorno há 7 dias', '17', 'Fazer follow-up', 'dn']],
          grafico: { titulo: 'Orçamentos e vendas fechadas', a: [62, 70, 66, 74, 80, 88], b: [20, 23, 22, 26, 28, 31], la: 'Orçamentos', lb: 'Vendas' },
          lado: { titulo: 'Vendas por origem', itens: [['Indicação', '11 vendas', 70], ['Instagram', '9 vendas', 58], ['Google', '7 vendas', 45], ['Sem origem registrada', '4 vendas', 26, true]] },
          lista: { titulo: 'Orçamentos em aberto', cols: ['Cliente', 'Produto ou serviço', 'Valor'], linhas: [['Mariana S.', 'Pacote mensal', 'R$ 2.400', 'Follow-up', 'a'], ['Grupo Norte', 'Projeto completo', 'R$ 14.800', 'Analisando', 'p'], ['Loja Centro', 'Serviço avulso', 'R$ 1.150', 'Fechado', 'ok']] },
          ganhos: [['Nenhum cliente esquecido', 'Lembrete de retorno para cada orçamento.'], ['Proposta no mesmo dia', 'Modelo pronto com a sua tabela.'], ['O cliente é da empresa', 'Histórico fica no sistema, não na cabeça de alguém.'], ['Investe no canal certo', 'Sabe de onde vem cada venda.']],
          perguntas: [['Todo pedido de orçamento fica registrado num só lugar?', 'Pedido sem registro some no WhatsApp.'], ['O orçamento sai de um modelo, no mesmo dia?', 'Orçamento demorado perde para o concorrente.'], ['Existe lembrete de retorno para cada orçamento em aberto?', 'Orçamento sem follow-up esfria e morre.'], ['O histórico de cada cliente fica no sistema, não com o vendedor?', 'Se a pessoa sai, o relacionamento vai junto.'], ['Você sabe de qual canal vem cada venda?', 'Sem saber a origem, o investimento em divulgação é chute.']]
        },
        {
          id: 'operacao', nome: 'Operação e atendimento', sub: 'Pedidos, serviços e prazos',
          titulo: 'Cada pedido com responsável, etapa e prazo.',
          lead: 'A operação do dia a dia organizada: do pedido à entrega, com o cliente acompanhando.',
          hoje: [['Pedidos e serviços em grupos de WhatsApp', 'Informação perdida'], ['Tarefas combinadas de boca', 'Ninguém é responsável'], ['Prazo controlado de memória', 'Entrega atrasada'], ['Cliente liga para saber o status', 'Equipe interrompida'], ['Estoque ou material conferido no olho', 'Falta na hora errada']],
          sistema: [['Pedido registrado com etapas', 'Nada se perde'], ['Responsável em cada etapa', 'Cobrança clara'], ['Alerta de prazo', 'Entrega em dia'], ['Cliente acompanha pelo link', 'Menos ligações'], ['Estoque com alerta de mínimo', 'Compra na hora certa']],
          kpis: [['Pedidos em andamento', '64', '12 entram hoje', ''], ['Entregues no prazo', '93%', '↑ de 78%', 'up'], ['Atrasados', '4', '2 aguardando cliente', 'dn'], ['Tempo médio de entrega', '3,2 dias', '↓ de 4,6 dias', 'up']],
          grafico: { titulo: 'Pedidos entregues por mês', a: [180, 194, 188, 205, 214, 231], la: 'Entregues' },
          lado: { titulo: 'Pedidos por etapa', itens: [['Recebido', '18', 28], ['Em execução', '29', 45], ['Aguardando cliente', '9', 14], ['Atrasado', '4', 6, true]] },
          lista: { titulo: 'Prazos de hoje', cols: ['Cliente', 'Pedido', 'Responsável'], linhas: [['Cliente Beta', 'Entrega #1042', 'Ana', 'Atrasado', 'a'], ['Cliente Gama', 'Serviço #1047', 'Bruno', 'Em execução', 'p'], ['Cliente Delta', 'Entrega #1039', 'Carla', 'Entregue', 'ok']] },
          ganhos: [['Nada se perde', 'Todo pedido registrado, fora do grupo de WhatsApp.'], ['Cada um sabe o que fazer', 'Responsável e prazo em cada etapa.'], ['Cliente mais satisfeito', 'Acompanha o pedido sem precisar ligar.'], ['Entrega no prazo', 'Atraso aparece antes de acontecer.']],
          perguntas: [['Todo pedido ou serviço fica registrado fora do WhatsApp?', 'Pedido em grupo de WhatsApp se perde no meio da conversa.'], ['Cada etapa tem um responsável definido?', 'Sem responsável, a tarefa fica para depois.'], ['Você é avisado antes de um prazo estourar?', 'Atraso descoberto tarde vira cliente insatisfeito.'], ['O cliente acompanha o andamento sem ligar?', 'Ligação de status interrompe quem está produzindo.'], ['Você sabe o que tem em estoque sem conferir na mão?', 'Falta de material na hora errada para a operação.']]
        },
        {
          id: 'gestao', nome: 'Equipe e documentos', sub: 'Tarefas, arquivos e indicadores',
          titulo: 'A empresa inteira na mesma base de informações.',
          lead: 'Equipe, documentos e indicadores num lugar só, com acesso de qualquer lugar.',
          hoje: [['Informação espalhada em vários aplicativos', 'Ninguém acha nada'], ['Documentos em pastas do computador', 'Versão errada'], ['Contratos e vencimentos sem alerta', 'Renovação perdida'], ['Relatório montado à mão no fim do mês', 'Horas perdidas'], ['Dono precisa perguntar para saber', 'Empresa depende dele']],
          sistema: [['Uma base única para a empresa toda', 'Todos na mesma página'], ['Documentos por cliente e assunto', 'Acha em segundos'], ['Contratos com alerta de vencimento', 'Renova na hora'], ['Indicadores atualizados sozinhos', 'Relatório pronto'], ['Painel do dono no celular', 'Empresa roda sem ele']],
          kpis: [['Pessoas usando o sistema', '18', 'Em 4 setores', ''], ['Tarefas concluídas no mês', '412', '↑ 15% sobre outubro', 'up'], ['Contratos vencendo em 30 dias', '6', 'Renovar', 'dn'], ['Documentos organizados', '2.380', 'Com cópia de segurança', 'up']],
          grafico: { titulo: 'Tarefas concluídas por mês', a: [298, 320, 335, 352, 358, 412], la: 'Tarefas' },
          lado: { titulo: 'Tarefas em aberto por setor', itens: [['Financeiro', '14', 35], ['Comercial', '11', 28], ['Operação', '22', 55, true], ['Administrativo', '6', 15]] },
          lista: { titulo: 'Contratos e vencimentos', cols: ['Documento', 'Tipo', 'Vence'], linhas: [['Contrato de aluguel', 'Contrato', '12 dias', 'Renovar', 'a'], ['Alvará de funcionamento', 'Licença', '45 dias', 'Agendado', 'p'], ['Seguro da empresa', 'Apólice', 'Março', 'Em dia', 'ok']] },
          ganhos: [['Uma base só', 'Fim das várias assinaturas que não conversam entre si.'], ['Acha em segundos', 'Cada documento no lugar certo, com versão.'], ['Nenhum vencimento perdido', 'Alerta de contratos, licenças e renovações.'], ['Empresa com autonomia', 'O dono acompanha tudo pelo celular, sem perguntar.']],
          perguntas: [['As informações da empresa ficam numa base única?', 'Dado espalhado em vários aplicativos gera retrabalho e erro.'], ['Os documentos ficam organizados por cliente ou assunto?', 'Procurar arquivo em pasta e e-mail toma horas da equipe.'], ['Contratos e licenças têm alerta de vencimento?', 'Vencimento esquecido vira multa ou renovação mais cara.'], ['Os relatórios do mês saem sem montar à mão?', 'Relatório manual consome dias e chega atrasado.'], ['Você acompanha a empresa sem precisar perguntar a alguém?', 'Se tudo passa pelo dono, a empresa não cresce sem ele.']]
        }
      ]
    }
  ]
};
