# Plano de Produto: Painel Epidemiológico Integrado de São Carlos (SP)

## 1. Visão Geral do Produto

O **Painel Epidemiológico Integrado** é uma plataforma analítica projetada exclusivamente para o monitoramento da saúde pública no município de São Carlos (SP). O produto atua como um centro de inteligência em tempo real, permitindo que gestores, profissionais de saúde e a população acompanhem a evolução de doenças infectocontagiosas de alto impacto no município. 

Transformando dados brutos em inteligência acionável, o painel oferece uma visão granular da situação sanitária da cidade, permitindo respostas rápidas a surtos e uma melhor alocação de recursos médicos e de vigilância sanitária.

## 2. Objetivos Principais

* **Monitoramento em Tempo Real:** Acompanhar a evolução das notificações de doenças semana a semana, permitindo a identificação precoce de surtos.
* **Geolocalização do Risco:** Mapear a concentração de casos dentro do município (por distritos de saúde e bairros), identificando focos de transmissão.
* **Apoio à Decisão:** Fornecer embasamento baseado em dados para ações do poder público, como campanhas de vacinação, mutirões de limpeza (ex: combate ao Aedes aegypti) e direcionamento de leitos hospitalares.
* **Transparência:** Servir como um canal claro de informação sobre a situação epidemiológica atual da cidade.

## 3. Público-Alvo e Casos de Uso

* **Secretaria de Saúde e Gestores Públicos:** Utilizam o painel para definir políticas públicas, gerenciar o fluxo de pacientes na rede SUS (UPAs e Hospitais) e alocar recursos financeiros e humanos.
* **Vigilância Epidemiológica e Sanitária:** Focam no mapa interativo e nos alertas para direcionar equipes de campo (como os agentes de combate a endemias) para os bairros com maior incidência.
* **Pesquisadores e Imprensa:** Consultam os dados históricos e as taxas oficiais para realizar estudos locais ou informar a população são-carlense.

## 4. Escopo de Atuação

### 4.1. Doenças Monitoradas
A plataforma rastreia continuamente os agravos de maior relevância para o contexto urbano e climático de São Carlos:
* 🦟 **Dengue**
* 🦟 **Zika**
* 🦟 **Chikungunya**
* 🤧 **Influenza (Gripe)**
* 🫁 **COVID-19**

### 4.2. Recorte Territorial
O produto tem foco total no cenário municipal. A análise espacial é estruturada nos seguintes níveis de detalhamento:
1. **Visão Municipal:** Dados agregados de toda a cidade de São Carlos.
2. **Visão por Distritos/Regiões de Saúde:** Agrupamentos estratégicos utilizados pela rede municipal.
3. **Visão por Bairros:** O nível mais granular, permitindo identificar focos específicos em ruas e quarteirões.

## 5. Indicadores Chave de Desempenho (KPIs)

O painel fornece métricas diretas, atualizadas conforme a Semana Epidemiológica (SE) vigente, sempre apresentando a variação percentual (tendência de alta ou baixa) em relação ao ano anterior:

* **Casos Totais:** Contagem acumulada do ano.
* **Casos Atuais:** Volume isolado da última semana.
* **Hospitalizações Totais:** Contagem acumulada do ano.
* **Hospitalizações Atuais:** Volume isolado da última semana.
* **Óbitos:** Número de fatalidades confirmadas no ano.
* **Taxa de Incidência:** Casos por 100 mil habitantes, crucial para nivelar o risco local.
* **Taxa de Prevalência:** Estimativa da proporção de indivíduos atualmente doentes na população são-carlense.
* **Taxa de Letalidade:** Proporção de óbitos em relação ao número total de casos notificados.

## 6. Funcionalidades e Visualizações (Módulos do Painel)

Para facilitar a interpretação dos dados, o painel é dividido em componentes visuais estratégicos:

### A. Filtros Globais e Contexto
O usuário pode selecionar o **Ano**, a **Doença** e a **Localidade Específica** (Bairro/Região) para adaptar todo o painel à sua pesquisa.

### B. Mapa Interativo de Dispersão Territorial
Um mapa de São Carlos que utiliza mapas de calor (KDE - *Kernel Density Estimation*) para mostrar a densidade de casos. Quanto mais "quente" a cor em um bairro, maior a concentração da doença. Permite que a Vigilância Sanitária veja exatamente para qual bairro enviar viaturas de fumacê ou agentes comunitários. As visualizações dos casos podem ser tanto por unidade de saúde ou por endereço de residência do paciente.

### C. Painel de Alertas Ativos
Um sistema automatizado que exibe notificações críticas. Por exemplo: *"Alerta: Aumento de 45% nos casos de Dengue no bairro Cidade Aracy na última semana"* ou *"Alerta: Hospitalizações por COVID-19 próximas ao limite na UPA Santa Felícia"*.

### D. Pirâmide Etária
Um gráfico demográfico que cruza Gênero (Masculino/Feminino) e Faixa Etária. Permite entender, por exemplo, se um surto atual de Influenza está afetando mais crianças (0-9 anos) ou idosos (60+ anos), direcionando o foco do atendimento pediátrico ou geriátrico.

### E. Gráficos de Evolução Temporal
Uma fileira de gráficos de linha que mostram a curva de evolução ao longo das Semanas Epidemiológicas (SE) do ano (de 1 a 52). Cada gráfico exibe a linha do ano atual sobreposta a uma linha sombreada do ano anterior, facilitando a comparação sazonal:
1. **Curva de Casos:** Identifica picos de contágio.
2. **Curva de Hospitalizações:** Mostra quando as internações começam a subir.
3. **Curva de Óbitos:** Acompanha o impacto fatal ao longo do ano.
4. **Curvas de Incidência e Prevalência:** Mostram o comportamento relativo da doença na população.

## 7. Vantagens Estratégicas do Produto

1. **Ação Direcionada:** Em vez de olhar para o estado inteiro, o município de São Carlos passa a ter dados locais e imediatos para agir exclusivamente em seus gargalos.
2. **Otimização de Gastos:** Sabendo em quais bairros a Dengue está se espalhando, a prefeitura evita gastos desnecessários com pulverização em áreas seguras.
3. **Prevenção de Colapso Hospitalar:** As curvas de hospitalização permitem remanejar leitos de outras especialidades ou contratar leitos privados antes que o sistema público fique sem vagas.
4. **Comunicação Clara:** O design em blocos, focado em cores indicativas (azul, vermelho, amarelo), democratiza o acesso à informação técnica de saúde para qualquer cidadão são-carlense.
