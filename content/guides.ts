import type { Loc, ProjectId, ProjectImage } from "./portfolio";

export type Step = { title: Loc; body: Loc; image?: ProjectImage };
export type Chapter = { label: Loc; heading: Loc; steps: Step[] };
const copy = (pt: string, en: string): Loc => ({ pt, en });
const section = (pt: string, en: string, heading: Loc, ...steps: Step[]): Chapter => ({
  label: copy(pt, en),
  heading,
  steps,
});
const item = (title: Loc, body: Loc, image?: ProjectImage): Step => ({ title, body, image });
const shot = (file: string, width: number, height: number, pt: string, en: string): ProjectImage => ({
  src: "/projects/" + file + ".png",
  width,
  height,
  alt: copy(pt, en),
});

const thesis = [
  section(
    "Proposta",
    "Overview",
    copy("O que faz um detector de injeção de SQL generalizar?", "What makes a SQL injection detector generalize?"),
    item(
      copy("Por que construir um site de culinária?", "Why build a cooking website?"),
      copy(
        "Em uma receita em inglês, “select” e “join” podem ser instruções de cozinha. Em um fórum de SQL, podem fazer parte de uma dúvida legítima. As mesmas palavras aparecem em ataques. Criei os dois sites em laboratório para observar como os modelos tratam essas coincidências quando o assunto do texto muda.",
        "In an English recipe, “select” and “join” can be cooking instructions. On a SQL forum, they can be part of a legitimate question. They also occur in attacks. I built both sites in a lab to examine how models handle the same vocabulary when the subject changes.",
      ),
    ),
    item(
      copy("O que o detector realmente vê", "What the detector can see"),
      copy(
        "Uma injeção de SQL ocorre quando a aplicação interpreta dados do usuário como parte de um comando para o banco. O detector analisa a mensagem HTTP que chegou ao site. Ele estima se houve uma tentativa de ataque. Saber se o banco chegou a executar o comando exigiria outras evidências.",
        "SQL injection occurs when an application interprets user data as part of a database command. The detector inspects the incoming HTTP request and estimates whether it is an attack attempt. Determining whether the database executed that command requires other evidence.",
      ),
    ),
    item(
      copy("Minha contribuição", "My contribution"),
      copy(
        "Medi quanto cada base de treino ajudou ou prejudicou o desempenho em cada destino. Mantive o teste e a validação iguais enquanto retirava uma base de cada vez. Em outro experimento, comparei duas formas de ler as mesmas requisições. Assim pude investigar separadamente a escolha das fontes e a representação da entrada.",
        "I measured the contribution of individual sources by holding the test and validation sets fixed while dropping one training source at a time. In a second comparison, I processed the very same requests in two different ways. This let me investigate source selection and input representation separately.",
      ),
    ),
  ),
  section(
    "Experimento",
    "Method",
    copy("Como simulei a chegada de uma aplicação desconhecida", "Simulating a previously unseen application"),
    item(
      copy("Sete bases, seis famílias", "Seven datasets, six families"),
      copy(
        "Adaptei três bases públicas (ECML, CSIC e SR-BH) e construí quatro para o estudo. Elas incluem um gerador sintético, os dois sites de laboratório e uma base própria com tráfego real. Removi duplicatas e rótulos conflitantes e balanceei as classes. Metade das amostras de cada base é legítima e metade representa tentativas de injeção.",
        "I adapted three public datasets (ECML, CSIC and SR-BH) and built four for this study using a synthetic generator, two lab sites and real traffic. I removed duplicates and conflicting labels and balanced each dataset to equal numbers of legitimate requests and injection attempts.",
      ),
    ),
    item(
      copy("Uma família inteira fica de fora", "Holding out an entire family"),
      copy(
        "Adaptei o método leave-one-dataset-out (LODO). A cada rodada, uma base vira o alvo do teste. Excluí do treino e da validação todas as bases com a mesma origem ou processo de geração. Por isso, ao testar site_cooking, também retirei site_sqli. Os dois sites compartilham a infraestrutura e a campanha de ataques.",
        "I adapted leave-one-dataset-out (LODO) evaluation. Each dataset becomes the test target in turn. I excluded every dataset sharing its source or generation process from training and validation. When testing site_cooking, I also excluded site_sqli because both sites share infrastructure and an attack campaign.",
      ),
    ),
    item(
      copy("Controle de repetições", "Controlling overlap"),
      copy(
        "Usei a URL e o corpo da requisição. Retirei informações como o nome do servidor e a versão HTTP, que poderiam denunciar a origem. Agrupei textos equivalentes por uma assinatura calculada após decodificar e uniformizar espaços e maiúsculas. Assim, versões equivalentes pelo critério adotado não se dividem entre treino, validação e teste.",
        "I kept the URL and request body and removed potential source identifiers such as the host and HTTP version. I grouped equivalent text using a hash after decoding, lowercasing and collapsing whitespace. Requests matching under this rule cannot cross training, validation and test boundaries.",
      ),
    ),
    item(
      copy("Mesma mensagem, duas leituras", "Same request, two representations"),
      copy(
        "Raw preserva o texto recebido. Canonicalized desfaz a codificação percentual em passes sucessivos. Por exemplo, “café%2520com%2520leite” vira “café%20com%20leite” e depois “café com leite”. Em cada versão extraí os mesmos 64 atributos, como a contagem de aspas e a proporção de símbolos.",
        "Raw keeps the incoming text. Canonicalized repeatedly reverses percent encoding. For example, “coffee%2520with%2520milk” becomes “coffee%20with%20milk” and then “coffee with milk”. I extracted the same 64 features from each representation, including quote counts and the proportion of symbols.",
      ),
    ),
    item(
      copy("Três modelos e uma decisão", "Three models and a decision"),
      copy(
        "Comparei Regressão Logística, árvores de decisão combinadas pelo CatBoost e uma rede neural multicamadas (MLP). Cada modelo estima uma probabilidade. Escolhi o ponto de corte que maximiza o F1 na validação das fontes. Só depois avaliei o alvo. O F1 principal considera o alvo completo. Para medir a perda por mudança de origem, comparei os dois tipos de treino nos mesmos 20% de teste reservados na base-alvo.",
        "I compared logistic regression, boosted decision trees (CatBoost) and a multilayer neural network (MLP). Each estimates a probability. I selected the cutoff that maximizes validation F1 on the source data before evaluating the target. The main F1 uses the full target. To measure the performance gap, I compared both training strategies on the same held-out 20% of the target.",
      ),
    ),
  ),
  section(
    "Resultados",
    "Results",
    copy("Quando acrescentar dados piora a detecção", "When adding data hurts detection"),
    item(
      copy("A mesma fonte pode ajudar ou atrapalhar", "One source can help or hurt"),
      copy(
        "Das 240 comparações controladas, retirar uma fonte melhorou o F1 em 111 (46,25%) e piorou em 129. Na análise histórica de adições, incluir SR-BH no CatBoost com entrada decodificada elevou o F1 em 0,126 no ECML, mas reduziu a média em 0,049 no site de culinária. A escolha depende tanto do destino quanto dos dados já disponíveis.",
        "Across 240 controlled comparisons, dropping one source improved F1 in 111 (46.25%) and lowered it in 129. In the historical addition analysis, adding SR-BH to CatBoost with decoded inputs raised mean F1 by 0.126 on ECML but lowered it by 0.049 on the cooking site. Source selection depends on both the target and the existing training mix.",
      ),
    ),
    item(
      copy("O efeito da decodificação", "The effect of decoding"),
      copy(
        "O F1 subiu em 20 das 21 combinações de modelo e alvo. A exceção foi o MLP na base própria, com queda de 0,015. No CatBoost, a diferença de F1 entre treinar na mesma origem e treinar em outras caiu de 0,207 para 0,101. A diferença persistiu nas seis configurações avaliadas.",
        "F1 increased in 20 of the 21 model and target combinations. The exception was the MLP on the in-house dataset, down 0.015. For CatBoost, the gap between same-source and cross-source training fell from 0.207 to 0.101. A gap remained in all six configurations.",
      ),
    ),
    item(
      copy("O modelo errou a ordem ou o ponto de corte?", "Ranking or cutoff?"),
      copy(
        "Na base própria, o CatBoost com texto original obteve F1 de 0,721 com o corte escolhido nas fontes. Ao consultar os rótulos do alvo depois do teste e escolher ali o melhor corte possível, o F1 chegaria a 0,934. Esse “oráculo” mede quanto seria recuperável no teste. Ele exige respostas que o detector desconhece ao entrar em operação.",
        "On the in-house dataset, raw CatBoost scored 0.721 F1 at the source cutoff. Choosing the best cutoff after seeing the target labels would yield 0.934. This “oracle” measures how much could be recovered on that test. It requires answers unavailable at deployment.",
      ),
    ),
    item(
      copy("O que mudou nas previsões e nos atributos", "What changed inside the model"),
      copy(
        "Com a decodificação, o erro quadrático das probabilidades do CatBoost (Brier) caiu de 0,124 para 0,076. Também comparei a ordem de importância dos atributos entre alvos. A correlação de Spearman subiu de 0,780 para 0,829. Os modelos passaram a dar importância a atributos mais parecidos, embora isso não explique por si só a melhora.",
        "Decoding reduced CatBoost’s mean squared probability error (Brier score) from 0.124 to 0.076. I also compared feature importance rankings across targets. Spearman correlation rose from 0.780 to 0.829. The rankings became more similar, which alone cannot explain the performance gain.",
      ),
    ),
  ),
  section(
    "Limites",
    "Limits",
    copy("Quanto custa um falso alarme?", "What is the cost of a false alarm?"),
    item(
      copy("De volta à receita", "Back to the recipe"),
      copy(
        "Separei as mensagens legítimas dos dois sites conforme continham ou não uma das 19 palavras do vocabulário SQL. Na maioria das configurações, os modelos sinalizaram de 64% a 75% das mensagens legítimas com essas palavras, contra 0,4% a 14% das demais. A Regressão Logística com texto original errou muito nos dois grupos.",
        "I separated legitimate requests on both sites by whether they contained one of 19 SQL keywords. In most configurations the models flagged 64% to 75% of legitimate requests containing these words, versus 0.4% to 14% of the others. Raw logistic regression performed poorly in both groups.",
      ),
    ),
    item(
      copy("O denominador muda a interpretação", "Why the denominator matters"),
      copy(
        "No site de culinária, só 265 das 3.667 requisições legítimas continham essas palavras. No fórum de SQL, eram 614 de 4.561. As taxas altas descrevem um subconjunto específico. Elas sugerem uma dificuldade com o contexto e, isoladamente, não provam que o detector aprendeu um atalho.",
        "Only 265 of 3,667 legitimate requests on the cooking site contained these words, compared with 614 of 4,561 on the SQL site. The high rates describe a specific subset. They suggest trouble with context and cannot establish shortcut learning on their own.",
      ),
    ),
    item(
      copy("Ainda dá para identificar a origem?", "Can the source still be identified?"),
      copy(
        "Treinei outro classificador para adivinhar de qual das sete bases veio cada mensagem. Mesmo após decodificar a entrada, o F1 médio entre as sete classes de origem foi 0,826, ante 0,850 no texto original. Os atributos ainda carregam pistas da coleta. Isso ajuda a explicar por que isolar as famílias no teste é importante.",
        "I trained another classifier to predict which of the seven datasets a request came from. Even after decoding, its macro F1 across the seven source classes was 0.826, down from 0.850 on raw text. Features still carry hints about data collection. This illustrates the importance of keeping related sources together in evaluation.",
      ),
    ),
    item(
      copy("Sete testes compartilham seis origens", "Seven tests share six origins"),
      copy(
        "No teste pareado de Wilcoxon com correção de Holm, o ganho da decodificação teve p ajustado de 0,047 por base e 0,094 ao agrupar os dois sites. Por família, a evidência ficou abaixo do necessário para afirmar significância a 5%. A forma de contar as origens muda a força da conclusão.",
        "In a paired Wilcoxon test with Holm correction, the adjusted p-value for decoding was 0.047 by dataset and 0.094 after grouping the two sites. At the family level, the evidence fell short of significance at 5%. How we count independent sources affects the strength of the conclusion.",
      ),
    ),
    item(
      copy("O que eu validaria antes de usar em produção", "What I would validate before deployment"),
      copy(
        "Os testes usaram classes balanceadas e há diferenças de rotulagem entre as bases. Em um site com poucos ataques, mesmo uma taxa pequena de falsos positivos pode gerar muitos alertas. Eu mediria o volume de alarmes no tráfego local, revisaria os erros por tipo de conteúdo e validaria o limiar com uma amostra separada antes de considerar bloqueios.",
        "The tests used balanced classes and labeling differs across datasets. Where attacks are rare, even a small false positive rate can yield a large volume of alerts. I would measure alert volume on local traffic, review errors by content type and validate the threshold on a separate sample before considering blocking.",
      ),
    ),
  ),
];

const mega = [
  section(
    "Visão geral",
    "Overview",
    copy("Do inventário à investigação de incidentes", "From inventory to incident investigation"),
    item(
      copy("Por que o login diz INOICHI?", "Why does the login say INOICHI?"),
      copy(
        "O INOICHI começou com uma pergunta de inventário. Se o cadastro de TI conhece uma máquina, a central de endpoints também a protege? Integrei essa ferramenta ao Megazord, que reúne sete módulos. O nome original aparece no acesso ao laboratório e identifica o módulo de inventário na versão 3.",
        "INOICHI started with an inventory question. If a computer is registered in IT’s asset database, is it also covered by endpoint protection? I integrated that tool into Megazord, a portal with seven modules. The original name appears on the lab login and identifies the version 3 inventory module.",
      ),
      shot(
        "megazord-login",
        1700,
        1000,
        "Login · Acesso ao laboratório integrado por conta local ou SSO.",
        "Login · Integrated lab sign-in with a local account or SSO.",
      ),
    ),
    item(
      copy("O que muda depois de entrar", "What changes after sign-in"),
      copy(
        "Ao entrar com uma conta que exige segundo fator, o usuário confirma a identidade com um código temporário. O perfil define os módulos e as ações disponíveis. Quem acompanha o painel, por exemplo, pode consultar indicadores sem receber permissão para corrigir agentes ou administrar contas.",
        "Accounts with two-factor authentication require a temporary code. The user’s role determines which modules and actions are available. A dashboard viewer can check indicators without being allowed to repair agents or manage accounts.",
      ),
      shot(
        "megazord-mfa",
        1700,
        1000,
        "Segundo fator · Confirmação de identidade antes da sessão.",
        "Second factor · Identity check before starting a session.",
      ),
    ),
  ),
  section(
    "7 módulos",
    "7 modules",
    copy("Como o analista usa cada módulo", "How analysts use each module"),
    item(
      copy("Dash · Saúde do ambiente", "Dash · Fleet health"),
      copy(
        "O painel resume o estado das máquinas, os alertas por gravidade e a distribuição por local. Partindo de um setor com alertas, o analista chega à estação e confere a sequência de eventos. Quando um coletor ainda não forneceu dados, o painel indica a lacuna. Um campo vazio não garante que a máquina esteja saudável.",
        "The dashboard summarizes device health, alert severity and location. From a site with alerts, an analyst can open a device and inspect its event sequence. Missing collector data is indicated explicitly. An empty field cannot establish that a device is healthy.",
      ),
      shot(
        "megazord-dashboard",
        1462,
        562,
        "Dashboard · Estado dos endpoints, alertas e distribuição por local.",
        "Dashboard · Device states, alerts and locations.",
      ),
    ),
    item(
      copy("INOICHI v3 · Cobertura do inventário", "INOICHI v3 · Inventory coverage"),
      copy(
        "O GLPI registra os equipamentos e os programas instalados. A central de endpoints informa quais máquinas têm agente de proteção. O INOICHI cruza os cadastros e destaca divergências. O operador confere a última comunicação, avalia exceções e, se autorizado, acompanha a correção do agente em uma fila própria.",
        "GLPI lists hardware and installed software. The endpoint management service reports which devices have a protection agent. INOICHI matches the inventories and flags discrepancies. The operator checks the last contact, reviews exceptions and, when authorized, tracks agent remediation in a dedicated queue.",
      ),
      shot(
        "inoichi-painel",
        1466,
        610,
        "Inventário · Cobertura, processamento e filas do INOICHI v3.",
        "Inventory · INOICHI v3 coverage, processing and queues.",
      ),
    ),
    item(
      copy("Eventos · Do registro ao caso", "Events · From record to case"),
      copy(
        "As regras de coleta filtram os eventos que entram na fila. Registros semelhantes podem virar um único caso para evitar que dezenas de repetições escondam a sequência relevante. A curva de entrada ajuda a conferir a coleta e o analista pode pedir um diagnóstico assistido por IA e revisar o relatório.",
        "Collection rules filter incoming events. Similar records can form one case so that repeated alerts do not obscure the important sequence. An ingestion chart helps check collection, and the analyst can request an AI-assisted assessment and review its report.",
      ),
      shot(
        "megazord-eventos",
        1462,
        867,
        "Eventos · Volume de entrada e acompanhamento da coleta.",
        "Events · Ingestion volume and collection status.",
      ),
    ),
    item(
      copy("Busca · Delimitar o alcance", "Search · Define the scope"),
      copy(
        "Depois de identificar uma estação afetada, o analista pode procurar outras com o mesmo programa e sistema operacional, filtrar por conectividade e consultar o registro atual de cada candidata. Nome e IP ajudam na busca. A identidade da máquina precisa ser conferida com os demais registros.",
        "After finding one affected device, the analyst can search for others with the same software and OS, filter by connectivity and check each candidate’s live record. A name or IP helps locate a candidate, but identity needs corroboration.",
      ),
      shot(
        "megazord-busca",
        1680,
        588,
        "Busca · Filtros por estação, software, sistema e conectividade.",
        "Search · Device, software, OS and connectivity filters.",
      ),
    ),
    item(
      copy("IA–INOICHI · Investigação assistida", "AI–INOICHI · Assisted investigation"),
      copy(
        "O analista define a pergunta e o período. A IA consulta as fontes autorizadas em modo de leitura, liga ativos e eventos em um grafo e mostra as evidências e as etapas da análise. É possível fazer perguntas sobre o caso, complementar o relatório e exportar um PDF. Uma conclusão só passa para a memória compartilhada após aprovação.",
        "The analyst sets a question and time range. The assistant reads authorized sources, connects assets and events in a graph and exposes the evidence and investigation steps. Analysts can ask follow-up questions, supplement the report and export a PDF. Sharing a finding across cases requires approval.",
      ),
      shot(
        "megazord-aurora",
        1460,
        1192,
        "Grafo Aurora · Relações entre estações, inventário e eventos do proxy.",
        "Aurora graph · Links between endpoints, inventory and proxy events.",
      ),
    ),
    item(
      copy("Usuários · Divisão de responsabilidades", "Users · Separation of duties"),
      copy(
        "O administrador mantém contas, perfis e segundo fator. Um visualizador acompanha o ambiente, um analista trabalha nos casos e um administrador controla acessos. A permissão para consultar uma estação e a permissão para intervir nela são verificadas separadamente.",
        "Administrators manage accounts, roles and second factors. Viewers monitor the environment, analysts work cases and administrators control access. Permission to inspect a device and permission to change it are checked separately.",
      ),
      shot(
        "megazord-perfis",
        758,
        262,
        "Usuários · Contas e perfis fictícios do laboratório.",
        "Users · Simulated lab accounts and roles.",
      ),
    ),
    item(
      copy("Configurações globais · Integrações e auditoria", "Global settings · Integrations and auditing"),
      copy(
        "Aqui ficam os parâmetros que os módulos compartilham para consultar as integrações. O histórico de auditoria registra quem fez uma solicitação, qual ação pediu e o resultado. Isso permite reconstruir uma alteração de configuração mesmo quando vários operadores usam o portal.",
        "This area holds the shared integration settings. The audit history records who requested an action, what they requested and its outcome. It lets the team trace configuration changes across multiple operators.",
      ),
      shot(
        "megazord-auditoria",
        1146,
        333,
        "Auditoria · Registro de uma ação administrativa simulada.",
        "Audit · Record of a simulated administrative action.",
      ),
    ),
  ),
  section(
    "Arquitetura",
    "Architecture",
    copy("O caminho de uma consulta", "How a query travels through the portal"),
    item(
      copy("React e Vite · Interface", "React and Vite · Interface"),
      copy(
        "As sete áreas compartilham navegação e sessão. O usuário começa com uma visão agregada, seleciona uma estação e leva esse contexto à investigação. Um módulo é uma área de trabalho e pode usar mais de um serviço.",
        "Seven work areas share navigation and a session. A user starts with an overview, selects a device and carries that context into an investigation. A module may use several backend services.",
      ),
    ),
    item(
      copy("Node.js · Gateway", "Node.js · Gateway"),
      copy(
        "O gateway recebe o pedido, verifica a sessão e o perfil para aquela operação e o encaminha ao serviço responsável. A checagem no servidor também se aplica a consultas feitas fora da interface.",
        "The gateway receives a request, checks the session and permissions for that operation and routes it to a service. Server-side checks also apply to requests made outside the interface.",
      ),
    ),
    item(
      copy("Go · Coleta e consulta", "Go · Collection and queries"),
      copy(
        "Os serviços de painel e eventos trabalham com cópias locais datadas dos dados coletados. Isso evita consultar todas as integrações a cada atualização da tela. Quando uma decisão exige o estado atual de uma máquina, o detalhe pode ser consultado sob demanda.",
        "Dashboard and event services use timestamped local views of collected data, avoiding a request to every integration on every refresh. When a decision requires a device’s current state, details can be fetched on demand.",
      ),
    ),
    item(
      copy("Codex SDK e MCP · Evidências", "Codex SDK and MCP · Evidence"),
      copy(
        "O assistente usa ferramentas de leitura delimitadas pelo Model Context Protocol (MCP) para consultar inventário, EDR e registros do Wazuh. Uma solicitação de investigação não dispara a correção de um agente. Essa operação tem autorização e fluxo próprios.",
        "The assistant uses scoped Model Context Protocol (MCP) tools to read inventory, EDR and Wazuh logs. Investigating a case cannot trigger agent remediation. That operation has its own workflow and authorization.",
      ),
    ),
    item(
      copy("PostgreSQL · Retomada", "PostgreSQL · Resuming work"),
      copy(
        "Mensagens, evidências, ligações do grafo e pontos de retomada ficam associados ao caso. Outro analista pode reconstruir o raciocínio e revisar as fontes antes de concluir a investigação. O Docker Compose reúne os serviços na demonstração.",
        "Messages, evidence, graph edges and checkpoints stay with the case. Another analyst can retrace the analysis and inspect the sources before closing the investigation. Docker Compose brings the demo services together.",
      ),
    ),
  ),
  section(
    "Caso Aurora",
    "Aurora case",
    copy("Um destino em comum prova que o arquivo foi executado?", "Does a shared destination prove execution?"),
    item(
      copy("Como ler um evento de EDR", "Reading an EDR event"),
      copy(
        "O EDR acompanha o que acontece em uma estação e registra ações de resposta. Neste exemplo separado, a cadeia vai da abertura do navegador à quarentena de um arquivo de teste. O registro da quarentena, por si só, não diz se o conteúdo chegou a rodar.",
        "Endpoint detection and response (EDR) records activity and response actions on a device. This separate example traces browser launch through quarantine of a test file. Quarantine alone cannot tell us if the content ran.",
      ),
      shot(
        "megazord-edr",
        1458,
        402,
        "Exemplo de EDR · Do navegador à quarentena de um arquivo de teste.",
        "EDR example · From browser launch to quarantine of a test file.",
      ),
    ),
    item(
      copy("Quatro registros em sete minutos", "Four records in seven minutes"),
      copy(
        "No caso Aurora, delimitei uma janela de 24 horas e cruzei 13 nós e 14 relações no grafo. Às 14h06 UTC, LAB-ORION bloqueou um download. Às 14h09, isolou o objeto. Às 14h12, LAB-VEGA bloqueou o mesmo destino. Um minuto depois, LAB-PROXY registrou uma recusa HTTP 403.",
        "In the Aurora case, I used a 24-hour window to cross-check 13 nodes and 14 relationships. At 14:06 UTC, LAB-ORION blocked a download and isolated the object at 14:09. LAB-VEGA blocked the same destination at 14:12. One minute later LAB-PROXY recorded an HTTP 403 refusal.",
      ),
      shot(
        "megazord-relatorio",
        984,
        425,
        "Relatório Aurora · Bloqueios correlacionados em ordem cronológica.",
        "Aurora report · Correlated blocks in chronological order.",
      ),
    ),
    item(
      copy("O que dá para afirmar", "What the evidence supports"),
      copy(
        "As duas estações tentaram acessar o mesmo destino. Perguntei ao caso se o proxy confirmou a entrega. Os registros mostram recusas e não comprovam transferência bem-sucedida nem execução. A próxima verificação seria procurar processos e artefatos nas estações. A pergunta fica registrada sem alterar o relatório publicado.",
        "Both devices tried the same destination. I asked whether the proxy confirmed delivery. The records show denials and establish neither a successful transfer nor execution. The next check would be for processes and artifacts on the devices. Follow-up questions are saved without rewriting the published report.",
      ),
      shot(
        "megazord-pergunta",
        971,
        175,
        "Pergunta ao caso · O proxy confirmou a entrega do arquivo?",
        "Case question · Did the proxy confirm file delivery?",
      ),
    ),
  ),
];

const scrib = [
  section(
    "Visão geral",
    "Overview",
    copy("Da gravação às responsabilidades da equipe", "From recording to team commitments"),
    item(
      copy("Uma reunião, três formas de consultar", "Three ways to revisit a meeting"),
      copy(
        "No planejamento do trimestre, os participantes aprovam um piloto com duas equipes. Quem quer conferir a frase original abre a transcrição. Quem executa o plano consulta as tarefas na ata. Para apresentar as prioridades ao grupo, o mapa mental resume as relações entre assuntos. A lista mostra o que já está pronto em cada reunião.",
        "In quarterly planning, a team agrees to pilot a change with two teams. The transcript preserves the wording, the minutes list the work and the mind map connects priorities for a presentation. The meeting list shows which outputs are ready.",
      ),
      shot(
        "scribrief-reunioes",
        1600,
        1000,
        "Reuniões · Histórico de gravações e documentos por etapa.",
        "Meetings · Recording and document status by stage.",
      ),
    ),
    item(
      copy("Consulta pelo celular", "Review on a phone"),
      copy(
        "A navegação se adapta à tela pequena. O usuário pode localizar a reunião por título e data, conferir se a ata ficou pronta e voltar ao conteúdo sem abrir o painel administrativo. As telas mostram uma versão alfa com reuniões fictícias e respostas simuladas da IA.",
        "The interface adapts to a narrow screen. A user can find a meeting by name and date, check whether the minutes are ready and return to the content without opening administration. These alpha screenshots use fictional meetings and simulated AI responses.",
      ),
      shot(
        "scribrief-mobile",
        390,
        912,
        "Celular · Navegação pela lista de reuniões.",
        "Mobile · Navigating the meeting list.",
      ),
    ),
  ),
  section(
    "Reunião",
    "Meeting",
    copy("Como revisar uma decisão antes de compartilhá-la", "Reviewing a decision before sharing it"),
    item(
      copy("Envio e consentimento", "Upload and consent"),
      copy(
        "O usuário informa o título e a data e envia áudio ou vídeo para uma área privada temporária. O arquivo aguarda confirmação explícita antes de seguir para o processamento externo. Se o usuário abandonar o envio, o rascunho expira em duas horas e entra na limpeza periódica.",
        "The user enters a title and date, then uploads audio or video to a private temporary area. External processing waits for explicit confirmation. An abandoned draft expires after two hours and is eligible for scheduled cleanup.",
      ),
      shot(
        "scribrief-consentimento",
        1600,
        1000,
        "Consentimento · Arquivo recebido, aguardando autorização para transcrever.",
        "Consent · Upload received, awaiting transcription approval.",
      ),
    ),
    item(
      copy("Transcrição por falante", "Speaker transcript"),
      copy(
        "Ao selecionar uma fala, o revisor pode voltar ao instante correspondente do áudio e conferir quem falou. Se duas identificações se referem à mesma pessoa, a IA pode sugerir o agrupamento. A alteração depende de aceitação humana. Isso importa quando uma fala define quem assumiu uma tarefa.",
        "Selecting a segment lets the reviewer replay the corresponding audio and check the speaker. If two speaker labels refer to one person, AI can suggest merging them. A human must accept the change. This matters when a statement assigns work.",
      ),
      shot(
        "scribrief-transcricao",
        1600,
        1223,
        "Transcrição · Falantes, marcações de tempo e reprodução sincronizada.",
        "Transcript · Speakers, timestamps and synchronized playback.",
      ),
    ),
    item(
      copy("Ata editável e prazos", "Editable minutes and deadlines"),
      copy(
        "No exemplo, a ata registra a aprovação do piloto e a revisão semanal dos indicadores. A tarefa de apresentar o protótipo do painel tem responsável e prazo em 8 de janeiro. O revisor pode ajustar a decisão e marcar a ata como revisada. Alterações posteriores retiram essa marca até uma nova conferência.",
        "The sample minutes record approval of the pilot and weekly metric reviews. Presenting the dashboard prototype is assigned to a person and due January 8. A reviewer can edit the decision and mark the minutes as reviewed. Later changes clear that mark until another review.",
      ),
      shot(
        "scribrief-ata",
        662,
        814,
        "Ata · Decisões, tarefas, responsáveis e datas de entrega.",
        "Minutes · Decisions, tasks, owners and deadlines.",
      ),
    ),
    item(
      copy("Mapa mental e exportação", "Mind map and export"),
      copy(
        "Uma operação separada de IA resume os tópicos da ata em ramificações. O grupo pode percorrer prioridades, indicadores e próximos passos. O navegador exporta o mapa para PNG ou PDF localmente, evitando uma nova chamada de IA a cada download.",
        "A separate AI operation turns the minutes into branches. The group can follow priorities, metrics and next steps. The browser exports the map locally to PNG or PDF, avoiding an AI request on each download.",
      ),
      shot(
        "scribrief-mapa",
        1120,
        674,
        "Mapa mental · Prioridades e próximos passos da reunião de planejamento.",
        "Mind map · Priorities and next steps from quarterly planning.",
      ),
    ),
    item(
      copy("Compartilhamento ou transferência", "Sharing or transferring ownership"),
      copy(
        "Compartilhar com o setor permite que os colegas leiam a reunião. Transferir muda quem controla a reunião inteira, inclusive a edição. Ao excluir, o conteúdo desaparece da lista e pode ser restaurado pelo administrador por 72 horas antes da remoção definitiva. Cópias de segurança seguem sua própria retenção.",
        "Sharing grants departmental colleagues read access. Transferring ownership changes who controls the entire meeting, including editing. Deletion hides the meeting, with a 72-hour administrator recovery window before purge. Backups follow their own retention policy.",
      ),
      shot(
        "scribrief-compartilhar",
        1600,
        1110,
        "Acesso · Compartilhamento de leitura e transferência de propriedade.",
        "Access · Read sharing and ownership transfer.",
      ),
    ),
  ),
  section(
    "Arquitetura",
    "Architecture",
    copy("Como processar uma reunião longa sem perder o progresso", "Processing long meetings without losing progress"),
    item(
      copy("Nginx, React e Django", "Nginx, React and Django"),
      copy(
        "O Nginx separa as entradas de uso diário e de administração. O cliente React, construído com Vite, conversa com a API do Django REST Framework. O servidor confere usuário, setor e permissão na reunião. O PostgreSQL guarda os estados, os segmentos e os controles de consumo. Os arquivos de mídia ficam em armazenamento privado.",
        "Nginx separates operational and administrative entry points. A React client built with Vite calls the Django REST Framework API. The server checks the user, department and meeting permissions. PostgreSQL stores states, segments and usage controls. Private storage holds the media.",
      ),
    ),
    item(
      copy("Valkey, Celery e FFmpeg", "Valkey, Celery and FFmpeg"),
      copy(
        "O Valkey mantém a fila de tarefas. O Celery executa o trabalho em segundo plano e o FFmpeg prepara blocos de até 20 minutos, com 15 segundos de sobreposição para preservar o contexto nas bordas. O primeiro bloco é processado antes dos demais, que seguem com paralelismo limitado. Apenas o serviço de processamento faz chamadas externas de IA.",
        "Valkey holds the job queue. Celery runs background work and FFmpeg prepares chunks of up to 20 minutes with 15 seconds of overlap to preserve context at boundaries. The first chunk runs before the others, which use bounded parallelism. Only the worker calls external AI services.",
      ),
      shot(
        "scribrief-processamento",
        1600,
        1000,
        "Processamento · Acompanhamento da tarefa em segundo plano.",
        "Processing · Tracking a background task.",
      ),
    ),
    item(
      copy("Recuperação após interrupção", "Recovering after interruption"),
      copy(
        "Se uma chamada ultrapassar o tempo de espera, a tela identifica a falha e oferece retomada. Os pontos de controle preservam as etapas concluídas. Ao final, o serviço reconcilia trechos sobrepostos e falantes, remove o original após uma transcrição bem-sucedida e mantém o MP3 para conferência. O Celery Beat agenda a limpeza periódica.",
        "If a request times out, the interface identifies the failure and offers a retry. Checkpoints preserve completed work. The service reconciles overlapping segments and speakers, removes the original after successful transcription and retains the MP3 for review. Celery Beat schedules periodic cleanup.",
      ),
      shot(
        "scribrief-retomada",
        1600,
        1000,
        "Retomada · Interrupção simulada durante o processamento externo.",
        "Retry · Simulated timeout during external processing.",
      ),
    ),
  ),
  section(
    "Gestão",
    "Admin",
    copy("Quem pode usar, quanto custa e o que fica registrado", "Access, costs and accountability"),
    item(
      copy("Setores e contas", "Departments and accounts"),
      copy(
        "Cada setor reúne seus usuários e define duração máxima, minutos mensais por pessoa e instruções de IA para atas e mapas. O administrador pode ativar ou desativar contas e configurar os limites sem alterar a política de outras equipes.",
        "Each department groups users and sets maximum duration, monthly minutes per person and AI instructions for minutes and maps. Administrators can manage accounts and limits independently for each team.",
      ),
      shot(
        "scribrief-setores",
        1600,
        1176,
        "Setores · Vínculos, duração e limites de uso.",
        "Departments · Membership, duration and quotas.",
      ),
    ),
    item(
      copy("Consumo estimado por reunião", "Estimated usage per meeting"),
      copy(
        "Antes de cada tentativa externa, o sistema reserva um valor no orçamento disponível. O painel combina as unidades de uso informadas com as tarifas locais e permite analisar reunião, pessoa ou setor. Chamadas sem preço conhecido aparecem como indisponíveis. O total conhecido pode ser menor que a fatura real.",
        "Before each external attempt, the system reserves part of the available budget. The dashboard combines reported usage with local rates, grouped by meeting, person or department. Calls without known pricing appear as unavailable. Known totals may be lower than the final bill.",
      ),
      shot(
        "scribrief-custos",
        1600,
        1754,
        "Custos · Consumo estimado e detalhamento de chamadas de IA.",
        "Costs · Estimated usage and AI call details.",
      ),
    ),
    item(
      copy("Operação e auditoria", "Operations and audit"),
      copy(
        "O administrador confere a saúde dos serviços, o espaço disponível e o progresso das tarefas. Uma execução pode receber um pedido de cancelamento após nova autenticação. A auditoria identifica autor, horário e ação sem copiar a conversa privada para o log. Os eventos técnicos ajudam a localizar a tarefa com falha.",
        "Administrators check service health, available storage and task progress. They can request cancellation after reauthentication. Auditing identifies the actor, time and action without copying private transcripts into logs. Technical events help trace failed tasks.",
      ),
      shot(
        "scribrief-auditoria",
        1600,
        1180,
        "Auditoria · Ações administrativas na demonstração.",
        "Audit · Administrative actions in the demo.",
      ),
    ),
  ),
];

export const guides: Partial<Record<ProjectId, Chapter[]>> = {
  megazord: mega,
  scribrief: scrib,
  "web-attack-detection": thesis,
};
export function guideImages(id: ProjectId) {
  return guides[id]?.flatMap((chapter) => chapter.steps.flatMap((step) => (step.image ? [step.image] : []))) ?? [];
}
