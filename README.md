# 📊 Epiradar - Painel Epidemiológico Integrado

O **Epiradar** é uma plataforma analítica de inteligência estratégica projetada para o monitoramento contínuo da saúde pública na escala municipal, com foco na cidade de São Carlos (SP). 

Seu objetivo principal é **transformar dados brutos de notificações em inteligência acionável**, permitindo que gestores públicos, agentes de saúde e a vigilância epidemiológica tomem decisões rápidas. O produto acompanha ativamente doenças de alto impacto (Dengue, Zika, Chikungunya, Influenza e COVID-19), permitindo identificar e isolar surtos por bairros, prever colapsos na rede hospitalar e direcionar campanhas de prevenção.

---

## 🛠️ Stack Tecnológica

A aplicação front-end foi construída seguindo as melhores práticas e padrões da web moderna (Light Mode Premium):

* **[Next.js 16](https://nextjs.org/)** (App Router) - Framework React utilizado como base do sistema.
* **[Tailwind CSS v4](https://tailwindcss.com/)** - Estilização utilitária para a criação rápida e fluida do design moderno.
* **[Recharts](https://recharts.org/)** - Utilizado para as complexas visualizações de dados, como a Pirâmide Etária (Diverging Bar), Curvas de Casos/Óbitos (Line/Area Charts) e as Análises Comparativas de múltiplos eixos.
* **[React Leaflet](https://react-leaflet.js.org/)** + **[Leaflet.heat](https://github.com/Leaflet/Leaflet.heat)** - Para a inteligência territorial, traçando Mapas de Calor (KDE) baseados no local de residência do paciente e mapeando sobrecarga nas Unidades de Saúde.
* **[Lucide React](https://lucide.dev/)** - Biblioteca de ícones em SVG.

---

## 🚀 Como Instalar e Rodar o Projeto

Siga os passos abaixo para preparar o ambiente de desenvolvimento e executar a aplicação em sua máquina local. O projeto já acompanha dados fictícios (*mocks* JSON) pré-carregados para testar todas as funcionalidades.

### Pré-requisitos
* Ter o **[Node.js](https://nodejs.org/en/)** instalado (Versão 18.17 ou superior).
* Um gerenciador de pacotes (ex: `npm`, que já vem por padrão no Node.js).

### 1. Preparando o Ambiente

Abra o terminal na pasta raiz do projeto (`epiradar`) e instale todas as dependências do projeto rodando o comando:

```bash
npm install
```

*(Isso instalará o Next.js, as bibliotecas do Leaflet, o Recharts e as tipagens do TypeScript.)*

### 2. Iniciando o Servidor de Desenvolvimento

Com todas as dependências instaladas com sucesso, suba o servidor local através do comando:

```bash
npm run dev
```

### 3. Acessando a Aplicação

Abra o seu navegador web favorito (Chrome, Firefox, Edge, etc.) e acesse a seguinte URL:

```
http://localhost:3000
```

---

## 📂 Visão Geral das Funcionalidades (Telas)

Navegue pela barra lateral (*Sidebar*) para visualizar os três principais módulos do software:

1. **Visão Executiva (`/`)**: Um resumo panorâmico (Dashboard) contendo o Mapa de Dispersão Territorial (alternável entre Mapa de Calor e Pontos Físicos), as Pirâmides Etárias, a evolução histórica de contágio (Ano Atual x Passado) e as ferramentas gráficas de cruzamento comparativo de métricas.
2. **Central de Alertas (`/alertas`)**: Um painel horizontal com *cards* automatizados e codificados por nível de severidade informando anomalias no sistema (como aumento repentino de incidência em uma UPA).
3. **Relatórios (`/relatorios`)**: Um portal administrativo onde o gestor agenda o recebimento periódico de informes em PDF, automatizando o envio direto por E-mail.
