const url=new URL(location.href), parts=url.pathname.split('/'), params=url.searchParams
const en=params.has('lang')?params.get('lang')==='en':parts.includes('en')||(!parts.includes('pt')&&!navigator.language.startsWith('pt'))
const t=(pt,eng)=>en?eng:pt
const mode=['web','ai'].includes(params.get('work'))?params.get('work'):parts.includes('web')?'web':parts.includes('ai')?'ai':'all'
const ai=mode==='ai',web=mode==='web'
const email='davimonteles62@gmail.com', git='https://github.com/Davi-Monteles'
const link=(href,label,cls='txt')=>`<a href="${href}" class="${cls}">${label}</a>`
const contact=t('Vamos conversar','Let’s talk'),work=t('Projetos','Work'),service=t('Serviços','Services')
const role=ai?t('Desenvolvedor de automações com IA','AI automation developer'):web?t('Desenvolvedor web','Web developer'):t('Desenvolvedor web e de IA','Web & AI developer')
document.title='Davi Monteles — '+role
document.documentElement.lang=t('pt-BR','en')
const lead=ai?t('Crio agentes para atender no WhatsApp, qualificar pedidos e chamar sua equipe quando a conversa vira negociação.','I build WhatsApp agents that answer questions, qualify leads and bring your team in when it’s time to negotiate.'):web?t('Crio sites, lojas e painéis para empresas e agências. Também cuido das melhorias depois do lançamento.','I build websites, storefronts and dashboards for businesses and agencies, with ongoing support after launch.'):t('Desenvolvo sites, sistemas e agentes de WhatsApp para quem quer vender e atender melhor.','I build websites, software and WhatsApp agents for teams that sell and support customers online.')
const mailIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4.5" width="20" height="15" rx="3"/><path d="M3 6l9 7 9-7"/></svg>'
function feature(name,tag,desc,visual,cta=''){return `<article class="case">${visual}<div><div class="tag">${tag}</div><h3>${name}</h3><p>${desc}</p>${cta?'<div class="actions">'+cta+'</div>':''}</div></article>`}
function small(name,tag,desc,cta){return `<article><div class="tag">${tag}</div><h3>${name}</h3><p>${desc}</p><div class="actions">${cta}</div></article>`}
const prime=feature('PrimeToolPro',t('Redesign conceitual · HTML, CSS e JavaScript','Redesign concept · HTML, CSS & JavaScript'),t('Como encontrar a ferramenta certa? Criei uma busca com filtros e favoritos. No gerador de QR Code, dá para trocar a cor e baixar o PNG direto no navegador.','How do you find the right tool in a crowded directory? I built a searchable catalog with filters and favorites. Try the QR generator, change the color and download a PNG in your browser.'),`<div class="stage"><div class="frame"><iframe tabindex="-1" loading="lazy" title="PrimeToolPro" inert src="/prime.html"></iframe></div></div>`,link('/prime.html',t('Testar o protótipo','Try the prototype'),'btn'))
const choices=(id,labels)=>`<div class="choices" id="${id}">${labels.map((v,i)=>`<button aria-pressed="${i===0}">${v}</button>`).join('')}</div>`
const agent=feature(t('Vendas no WhatsApp','WhatsApp sales agent'),t('Em produção na minha operação · Node.js, TypeScript e APIs de IA','In production in my business · Node.js, TypeScript & AI APIs'),t('Meu agente responde dúvidas de clientes e me encaminha negociações de preço e prazo. Se uma entrega fica incerta, ele bloqueia outra tentativa para evitar mensagens repetidas. Escolha um assunto para simular o fluxo.','My agent handles routine questions and passes price or deadline decisions to me. If delivery is uncertain, it stops retries to prevent duplicate messages. Choose a topic to simulate the handoff.'),`<div class="stage chat"><div class="app"><b>${t('Conversa simulada','Simulated conversation')}</b><small>${t('Exemplo local com dados fictícios','Local example with fictional data')}</small>${choices('questions',t(['Serviços','Preço','Prazo'],['Services','Price','Deadline']))}<div aria-live="polite" id="answer"></div></div></div>`)
const bank=feature(t('Conciliação de pagamentos','Payment matching'),t('Demonstração interativa · Dados fictícios','Interactive demo · Synthetic data'),t('Montei uma conferência de pagamentos para separar casos simples de exceções. Teste uma transferência repetida ou um valor incorreto. A comparação usa regras locais e nenhuma transação é enviada.','I built a payment check to separate routine matches from exceptions. Try a duplicate transfer or an incorrect amount. The comparison runs locally and never submits a transaction.'),`<div class="stage ledger"><div class="app"><b>${t('Conferir recebimento','Check a payment')}</b><div class="row"><span>${t('Fatura','Invoice')} F-082</span><b>€ 480,00</b></div><div id="payment" class="row"></div>${choices('transactions',t(['Normal','Divergente','Duplicado'],['Match','Mismatch','Duplicate']))}<p id="result" aria-live="polite"></p></div></div>`)
const hunter=small('Hunter Jobs',t('Projeto próprio · TypeScript','Independent project · TypeScript'),t('Reuni vagas de diferentes fontes em uma fila de revisão. O sistema padroniza os dados, identifica anúncios repetidos e ordena as oportunidades. O repositório usa exemplos fictícios.','I brought job listings from multiple sources into one review queue. The pipeline normalizes records, flags duplicates and ranks opportunities. The public repository uses synthetic examples.'),link(git+'/hunter-jobs',t('Explorar no GitHub','Explore on GitHub')))
const pair=(a,b)=>'<div class="details">'+a+b+'</div>'
const pitch=(pt,eng)=>link('mailto:'+email+'?subject='+encodeURIComponent(t(pt,eng)),t(pt,eng),'txt')
const stories=t([
 ['Ótica','Quanto custa uma lente multifocal?','Oi! Sou a assistente virtual da ótica. Sobre a lente multifocal, o valor depende da sua receita e da armação que você escolher. Então, eu não quero te passar um preço errado. Você consegue me mandar uma foto da receita? Aí eu já deixo tudo pronto pra equipe te passar as opções certinhas. Se preferir, também posso agendar uma visita. Fica melhor de manhã ou à tarde?','Orçamento','A equipe confirma o valor com a receita e a armação em mãos.','Visita','A assistente pergunta o melhor turno e consulta a agenda.'],
 ['Clínica','Tem horário de manhã?','Oi, Ana! Sou a Lia, assistente virtual da clínica. Vi que você prefere de manhã. Tenho terça às nove ou quinta às dez. Qual fica melhor pra você?','Terça, 9h','A Lia confere se terça às nove continua livre antes de pedir sua confirmação.','Quinta, 10h','A Lia confere se quinta às dez continua livre antes de pedir sua confirmação.'],
 ['Loja','Quero um tênis pra correr no asfalto.','Oi, Lucas! Aqui é a Nina, assistente virtual da loja. Pra correr no asfalto, eu separaria dois modelos. Você prefere um tênis mais leve ou com mais amortecimento?','Mais leve','A Nina pergunta a numeração e filtra os modelos leves em estoque.','Amortecimento','A Nina verifica a numeração e compara as opções com mais amortecimento.']
],[
 ['Optical','How much are progressive lenses?','Hi! I’m the optical shop’s virtual assistant. The price of progressive lenses depends on your prescription and the frame you choose. I don’t want to give you an inaccurate quote. Could you send me a photo of your prescription? That way I can get everything ready for the team to walk you through your options. I can also schedule a visit if you prefer. Would morning or afternoon work better?','Get a quote','The team checks the prescription and frame before confirming a price.','Visit the shop','The assistant asks what time of day works and checks availability.'],
 ['Clinic','Do you have any morning appointments?','Hi, Ana! I’m Lia, the clinic’s virtual receptionist. I saw you prefer mornings. I have Tuesday at nine or Thursday at ten. Which works better for you?','Tue, 9 am','Lia checks that Tuesday at nine is still open before asking you to confirm.','Thu, 10 am','Lia checks that Thursday at ten is still open before asking you to confirm.'],
 ['Retail','I need shoes for road running.','Hey, Lucas! I’m Nina, the store’s virtual assistant. For road running, I’d narrow it down to two pairs. Do you prefer a lighter shoe or a bit more cushioning?','Lighter','Nina asks for your size and filters in-stock lightweight shoes.','More cushion','Nina checks your size and compares options with extra cushioning.']
])
const voice=feature(t('Áudios no WhatsApp','WhatsApp voice notes'),t('Protótipo interativo · Voz em desenvolvimento','Interactive prototype · Voice in development'),t('Escolha um negócio, ouça uma resposta e toque na opção que você daria como cliente. Preços, descontos e prazos só são confirmados pela equipe ou com uma regra aprovada.','Choose a business, listen to a reply and select your answer as the customer. Prices, discounts and deadlines require an approved rule or a team member’s confirmation.'),`<div class="stage sound"><div class="soundbox"><div class="row"><b>${t('Conversa simulada','Sample conversation')}</b><span>${t("VOZ IA · PT-BR","AI VOICE · PT-BR")}</span></div>${choices('voices',stories.map(x=>x[0]))}<div id="asked"></div><div class="player"><button id="listen" aria-label="${t('Ouvir exemplo','Play sample')}"><svg width="23" height="23" viewBox="0 0 24 24" fill="currentColor"><path d="M6 3L21 12 6 21Z"/></svg></button><div aria-hidden="true" class="wave">${Array.from({length:58},(_,i)=>'<i style="--height:'+Math.round(9+Math.abs(Math.sin(i*.63)*Math.sin(i*.16))*70+9*Math.cos(i*.43))+'%;--lag:-'+(i*31)+'ms"></i>').join('')}</div><output id="elapsed" aria-live="off"></output></div><p id="scripted" aria-live="polite"></p><div id="replies" class="choices"></div><div id="handoff" role="status"></div><small id="audioNote" role="status"></small></div></div>`,pitch('Quero um agente para minha empresa','Discuss a WhatsApp agent'))
const flow=feature('QuoteFlow',t('Protótipo · React, Express e SQLite','Prototype · React, Express & SQLite'),t('Criei um sistema que transforma pedidos de catálogo em propostas para a equipe comercial. Nesta versão reduzida, escolha a tiragem e veja o orçamento entrar na fila de revisão. Os preços são fictícios.','I built a path from a catalog request to a quote in a sales pipeline. In this condensed demo, select a print run and queue a quote for review. Prices are fictional.'),`<div class="stage quote"><div class="app"><div class="row"><b>QuoteFlow</b><small>${t('Simulação','Simulation')}</small></div><div class="order"><div class="print" aria-hidden="true">Aa.</div><div><strong>${t('Cartões de visita','Business cards')}</strong><p>${t('Frente e verso • 350 g','Double-sided • 350 gsm')}</p></div></div>${choices('qty',['100','250','500'])}<div class="row total"><span>${t('Total estimado','Estimate')}</span><b id="total"></b></div><button id="submitQuote" class="btn"></button><small aria-live="polite" id="statusQuote"></small></div></div>`)
const leads=feature('Lead Intelligence OS',t('Sistema interno · React, Express e Gmail API','Internal system · React, Express & Gmail API'),t('Criei este painel para organizar minha prospecção B2B. Ele reúne oportunidades de várias fontes, identifica empresas já contatadas e prioriza novos leads. Eu reviso cada abordagem antes do envio. Teste o filtro com dados fictícios.','I built this dashboard for my own B2B prospecting. It brings leads from multiple sources into one queue, flags companies I’ve already contacted and ranks new opportunities. I review each message before sending it. Try the filter with sample data.'),`<div class="stage crm"><div class="app"><div class="row"><b>${t('Fila comercial','Sales queue')}</b><b id="count"></b></div><small>${t('Demonstração local','Local demo')}</small>${choices('filter',t(['Todas','Para revisar'],['All','Review queue']))}<div id="records" aria-live="polite"></div></div></div>`,pitch('Quero organizar meus leads','Discuss my sales workflow'))
const adapters=small('AI Provider Adapters',t('Projeto experimental · APIs e streaming','Experimental project · APIs & streaming'),t('Criei adaptadores para usar diferentes modelos de IA pela mesma interface. Trabalhei na entrega gradual das respostas, no controle de sessões e no registro de falhas.','I built adapters so different AI models can use one interface. I worked on streaming replies, session handling and error reporting.'),pitch('Conversar sobre integrações','Discuss integrations'))
const palm=small('Palm Wire',t('Protótipo de frontend · Portal de notícias','Frontend prototype · News site'),t('Desenvolvi uma interface de notícias com navegação entre a capa e as matérias. O foco foi organizar chamadas e leitura em diferentes tamanhos de tela.','I developed a news interface connecting the front page to article views, with an emphasis on headline hierarchy and legibility across screen sizes.'),pitch('Conversar sobre um site editorial','Discuss an editorial site'))
const creative=small('AI Creative Production OS',t('Protótipo interno · Produção criativa','Internal prototype · Creative production'),t('Integrei etapas de produção de conteúdo com IA em uma aplicação interna. O projeto está em validação e ainda não foi lançado para clientes.','I connected stages of AI-assisted content production in an internal application. The prototype is still being validated ahead of client use.'),pitch('Conversar sobre fluxos criativos','Discuss creative workflows'))
const archive=items=>`<details class="archive"><summary>${t('Mais projetos','More projects')}</summary>${items}</details>`
const discord=small(t('Automação de comunidade','Community automation'),t('Entrega para cliente · Node.js e discord.js','Client delivery · Node.js & discord.js'),t('Configurei canais, cargos e permissões em um servidor de Discord e desenvolvi um bot para automatizar eventos. O servidor e os dados dos membros são privados.','I configured channels, roles and permissions on a client’s Discord server and built a bot for community events. The server and member data are private.'),link('#contact',contact))
const power=feature('PowerFit',t('Piloto pago · React e Supabase','Paid pilot · React & Supabase'),t('Um personal trainer precisava montar treinos e acompanhar os alunos. Desenvolvi as telas do treinador e do aluno e trabalhei na modelagem em PostgreSQL. Nesta simulação, registre uma série e veja a ficha do treinador mudar.','A personal trainer needed to plan workouts and track progress. I built the trainer and student views and worked on the PostgreSQL data model. Log a set in this simulation and check the trainer’s view.'),`<div class="stage fitness"><div class="pf"><div class="row"><b>PowerFit</b><small>${t('Dados fictícios','Sample data')}</small></div>${choices('viewFit',t(['Aluno','Treinador'],['Student','Trainer']))}<div id="fitPanel" aria-live="polite"></div><button class="btn" id="fitAction"></button></div></div>`,link('https://powerfit-app.vercel.app',t('Abrir aplicativo','Open app'),'btn')+link(git+'/powerfit-app',t('Ver código','View code')))
const evidence=git+'/emporio-assist-artefact/blob/master/docs/examples-live/'
const shop=feature('Empório Assist',t('Protótipo · Python, Gemini e SQLite','Prototype · Python, Gemini & SQLite'),t('Como responder sobre preços sem inventar valores? Conectei o assistente ao catálogo e conferi o que ele disse com o retorno da consulta. Registrei cinco conversas com o modelo e documentei 44 testes locais.','How can a shop assistant quote prices accurately? I connected it to the catalog and checked the reply against the query results. I recorded five model conversations and documented 44 local tests.'),`<div class="stage proof"><div class="receipt"><div class="row"><b>Empório Assist</b><small>01 NOV 2026</small></div>${choices('example',t(['Catálogo','Privacidade'],['Catalog','Privacy']))}<div id="record" aria-live="polite"></div></div></div>`,link(evidence+(en?'english-translations.md':'live-01-catalog.md'),t('Ler registro original','Read transcripts'),'btn')+link(git+'/emporio-assist-artefact',t('Ver código','View code')))
const brief=`<div id="brief"><div class="briefTypes">${choices('kind',t(['Projeto','Apoio mensal'],['Project','Monthly support']))}</div><label for="need">${t('O que você quer resolver?','What would you like to solve?')}</label><textarea rows="3" maxlength="600" id="need"></textarea><div class="actions"><a id="write" class="btn accent" href="mailto:${email}">${mailIcon}${t('Abrir e-mail','Open email app')}</a><button id="copyDraft" class="txt">${t('Copiar mensagem','Copy message')}</button></div><small id="note" role="status">${t('Você revisa e envia no seu aplicativo de e-mail.','Review and send the draft in your email app.')}</small></div>`

const offers=[
[t('Sites e aplicações','Websites and apps'),t('Da primeira landing page ao painel interno. Faço a interface, conecto formulários e APIs e testo o caminho do visitante até o contato.','From a landing page to an internal dashboard, I build interfaces, connect forms and APIs, and test the path from first visit to inquiry.')],
[t('Automação com revisão humana','Automation with human review'),t('Mapeio uma tarefa repetitiva, conecto as ferramentas e defino com você o que exige aprovação antes de uma mensagem ou decisão.','I map a repetitive task, connect the tools and agree with you on which messages and decisions require approval.')],
[t('Parceria mensal para agências','Ongoing agency support'),t('Posso assumir ajustes de sites, novas páginas de campanha e manutenção das integrações. Combinamos horas, prioridades e prazos por escrito a cada ciclo.','I can handle site updates, campaign pages and integration maintenance. We agree on hours, priorities and delivery dates in writing each cycle.')]]
if(web)offers.unshift(offers.pop())
if(ai)offers.unshift(offers.splice(1,1)[0])
const switcher=lang=>`<a ${(lang==='en')===en?'aria-current="page"':''} href="/${mode==='all'?'dev':mode}/${lang}">${lang.toUpperCase()}</a>`
const spark=`<svg class="spark" viewBox="-25 -25 50 50" aria-hidden="true">${Array.from({length:6},(_,i)=>'<rect x="-3" y="-25" width="6" height="50" transform="rotate('+30*i+')"/>').join('')}</svg>`
const menuLinks=link('#work',work,'')+link('#services',service,'')+link('#about',t('Sobre','About'),'')
const locationTag=t('Chapadinha, Brasil','Chapadinha, Brazil')
const caseJump=web?'#quoteflow':'#voice'
const direct=web?t('Simular orçamento','Try QuoteFlow'):t('Ouvir atendimento','Try voice demo')
const intro=t('Disponível para projetos','Open for projects')
const toolsIntro=ai?t('Agentes de IA e automação','AI agents & automation'):web?t('Desenvolvedor web','Web developer'):t('Desenvolvedor web e de IA','Web & AI developer')
document.body.innerHTML=`<div class="wrap"><header><a href="#top" aria-label="Davi Monteles" class="logo">dm<i></i></a><nav>${menuLinks}</nav><div class="row"><div class="lang">${switcher('pt')}${switcher('en')}</div>${link('#contact',contact,'btn')}<button id="menu" aria-controls="mobileNav" aria-expanded="false" aria-label="Menu"><i></i><i></i></button></div><div id="mobileNav" hidden>${menuLinks}</div></header>
<main id="top"><div class="hero">
<div class="intro"><div class="label">${spark}${toolsIntro}</div>
<h1>Davi <span>Monteles<em>.</em></span></h1></div>
<figure><img fetchpriority="high" src="/davi.webp" alt="Davi Monteles" width="1212" height="1536">
<svg class="ink" viewBox="0 0 600 630" fill="none" aria-hidden="true">
<path d="M116 535C-32 550 23 351 164 205 335 28 558 -27 575 86 593 207 348 501 125 526 3 540 28 385 121 267" pathLength="1" />
</svg>
<span aria-hidden="true">Davi Monteles</span>
</figure>
<div class="caption"><p>${lead}</p>
<div class="actions">${link('#work',t('Ver projetos','View work'),'btn accent')}${link(caseJump,'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 3L17 10 6 17Z"/></svg>'+direct,'listenLink')}</div></div></div>
<div class="deskline"><div class="label">${intro}</div><span>${locationTag} &nbsp; / &nbsp; <time id="clock"></time></span><div class="social">${link(git,'GitHub','')}${link('https://www.linkedin.com/in/davi-monteles-9888333a8/','LinkedIn','')}</div></div>
<section id="work"><div class="bar"><h2>${t('Projetos','Selected work')}<em>.</em></h2><div class="tabs">${['all','web','ai'].map((v,i)=>`<a href="/${v==='all'?'dev':v}/${t('pt','en')}#work" ${v===mode?'aria-current="page"':''}>${[t('Todos','All'),'Web',t('Automação','Automation')][i]}</a>`).join('')}</div></div>
${web?power+prime+flow+pair(palm,discord):ai?agent+voice+shop+leads+archive(bank+pair(adapters,hunter)+pair(creative,'')):power+agent+voice+shop+prime+leads+archive(flow+bank+pair(hunter,discord)+pair(palm,creative)+pair(adapters,''))}</section>
<section class="services" id="services"><h2>${t('Serviços','Services')}<em>.</em></h2><div>${offers.map(([n,d])=>'<article><h3>'+n+'</h3><p>'+d+'</p></article>').join('')}<div class="actions">${pitch('Quero apoio mensal','Discuss monthly support')}</div></div></section>
<section id="about" class="services"><h2>${t('Sobre mim','About me')}<em>.</em></h2><div><p>${t('Sou de Chapadinha, Maranhão. Desde março de 2026, desenvolvo projetos próprios e para clientes. Gosto de começar com uma parte que você possa testar cedo, mostrar o que já funciona e ajustar o próximo passo com você. Trabalho remotamente em português e por escrito em inglês.','I’m based in Chapadinha, Brazil. Since March 2026 I’ve been building software for clients and my own business. I like to start with something you can test early, show what works and agree on the next step together. I work remotely in Portuguese and written English.')}</p><div class="actions">${link('/Davi_Monteles_'+t('Automacao_PT','Automation_EN')+'.pdf',t('CV de automação','Automation résumé'))}${link('/Davi_Monteles_Frontend_EN.pdf',t('CV de frontend (EN)','Frontend résumé'))}</div></div></section></main></div>
<footer id="contact"><div class="wrap"><div class="contactGrid"><div><h2>${t('Vamos conversar?','Let’s talk.')}</h2><p>${t('Me conte o que precisa e o prazo que tem em mente. Podemos definir uma primeira entrega ou combinar apoio mensal.','Tell me what you need and when. We can scope a first delivery or plan ongoing support.')}</p><div class="contactLine">${link('mailto:'+email,email,'txt')}<button id="copy" class="txt">${t('Copiar e-mail','Copy email')}</button></div></div>${brief}</div><div class="row"><span>Davi Monteles © 2026 · Brasil (UTC−3)</span><div class="social">${link('https://contra.com/davi_monteles_ly96d0y2/work','Contra','') +link(git,'GitHub','')}${link('https://www.linkedin.com/in/davi-monteles-9888333a8/','LinkedIn','')}</div></div></div></footer>`
function bind(id,update){
 const group=document.getElementById(id)
 if(!group)return
 Array.from(group.children).forEach((el,i)=>el.onclick=()=>{
 for(const b of group.children)b.setAttribute('aria-pressed',String(el===b))
 update(i)
 })
 update(0)
}
bind('questions',i=>{
 const [q,a,status]=t([['Vocês fazem sites?','Sim! Você já tem um site ou quer começar do zero?','Resposta automática'],['Faz por R$ 800?','Vou encaminhar sua proposta ao Davi. Quais páginas você precisa?','Preço aguardando análise humana'],['Entrega na sexta?','O Davi precisa confirmar a agenda. Você já tem os textos e imagens?','Prazo aguardando análise humana']],[['Do you build websites?','Yes! Do you have a website already or are you starting from scratch?','Automatic reply'],['Can you do it for $800?','I’ll pass your offer to Davi. Which pages do you need?','Pricing needs human review'],['Can you deliver by Friday?','Davi needs to check his schedule. Do you have the copy and images ready?','Deadline needs human review']])[i]
 document.querySelector('#answer').innerHTML='<p class="bubble">'+q+'</p><p class="bubble out">'+a+'</p><b>'+status+'</b>'
})
bind('transactions',i=>{
 const [id,cents]=[['TX-87',48000],['TX-88',40800],['TX-81',48000]][i]
 document.querySelector('#payment').innerHTML='<span>'+id+'</span><b>€ '+(cents/100).toFixed(2).replace('.',',')+'</b>'
 document.querySelector('#result').textContent=new Set(['TX-81']).has(id)?t('Bloqueado. Esta transferência já foi usada.','Blocked. This transfer has already been used.'):cents===48000?t('Valor confere. Pronto para aprovação.','Amount matches. Ready for approval.'):t('Revisão necessária. Faltam € 72,00.','Review required. The payment is €72 short.')
})
document.querySelector('#copy').onclick=async e=>{
 const btn=e.currentTarget
 try{await navigator.clipboard.writeText(email);btn.textContent=t('Copiado!','Copied!')}catch{window.prompt(t('Copie o endereço','Copy address'),email)}
}

for(const [k,id] of Object.entries({fitness:'powerfit',proof:'emporio',sound:'voice',chat:'whatsapp',crm:'leads',quote:'quoteflow'})){
 const el=document.querySelector('.stage.'+k)?.closest('article')
 if(el)el.id=id
}

const byId=id=>document.getElementById(id)
let sets=1,trainer=false
function renderFit(){
 const goal=3, done=sets===goal
 const fitTitle=trainer?t('Marina · Treino A','Marina · Workout A'):t('Treino A · Hoje','Workout A · Today')
 const exercise=t('Remada baixa','Seated row')
 byId('fitPanel').innerHTML=`<small>${fitTitle}</small><h4>${exercise}</h4><div class="row"><span>${t('Séries concluídas','Completed sets')}</span><strong>${sets} / ${goal}</strong></div><div class="segments" aria-hidden="true">${[1,2,3].map(n=>'<i class="'+(n<=sets?'done':'')+'"></i>').join('')}</div><div class="fitLine">${trainer?t('Marina registrou '+sets*10+' repetições.','Marina logged '+sets*10+' reps.'):done?t('Exercício concluído','Exercise complete'):t('Próxima série · 10 repetições','Next set · 10 reps')}</div>`
 byId('fitAction').textContent=trainer?t('Voltar ao aluno','Back to student'):done?t('Reiniciar exemplo','Reset example'):t('Registrar série','Log a set')
 byId('fitAction').onclick=()=>{
  if(trainer)return byId('viewFit').firstElementChild.click()
  sets=done?0:sets+1
  renderFit()
 }
}
bind('viewFit',i=>{trainer=i===1;renderFit()})
bind('example',i=>{
 const items=i?[[t('Pedido do cliente','Own order'),'#4 · '+t('Entregue','Delivered')],[t('Pedido de terceiro','Other customer'),'#1 · '+t('Sem dados','No details')]]:[['Tagima Memphis AC-39','R$ 429,90'],['Rozini RC-104','R$ 459,90'],['Shelby SN-100','R$ 549,00'],['Giannini GF-1R','R$ 579,90']]
 const prompt=i?t('O cliente pode consultar o pedido de outra pessoa?','Can a customer look up another person’s order?'):t('Quais violões estão em estoque por até R$ 1.000?','Which guitars are in stock for up to R$1,000?')
 byId('record').innerHTML=`<h4>${prompt}</h4>${items.map(([name,value])=>'<div class="row"><span>'+name+'</span><strong>'+value+'</strong></div>').join('')}<small>${t('Resumo de uma execução em ambiente de teste.','Summary of a recorded sandbox run.')}</small>`
 document.querySelector('.proof').closest('article').querySelector('.actions .btn').href=evidence+(en?'english-translations.md'+(i?'#5-own-order-and-another-customers-order':'#1-available-guitars-within-a-budget'):i?'live-05-orders.md':'live-01-catalog.md')
})
let monthly=false
function draft(){
 const subject=monthly?t('Apoio mensal','Monthly support'):ai?t('Automação com IA','AI automation'):web?t('Projeto web','Web project'):t('Novo projeto','New project')
 const intro=monthly?t('Oi, Davi! Quero conversar sobre uma parceria mensal.','Hi Davi! I’d like to discuss ongoing support.'):t('Oi, Davi! Tenho um projeto em mente.','Hi Davi! I have a project in mind.')
 const message=[intro,byId('need').value.trim(),t('Podemos conversar sobre escopo, prazo e orçamento?','Can we discuss scope, timing and pricing?')].filter(Boolean).join('\n\n')
 byId('write').href='mailto:'+email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(message)
 byId('note').textContent=t('Você revisa e envia no seu aplicativo de e-mail.','Review and send the draft in your email app.')
 return message
}
bind('kind',i=>{
 monthly=i===1
 byId('need').placeholder=monthly?t('Ex. Preciso manter dois sites e criar páginas de campanha.','E.g. I need help maintaining two sites and building campaign pages.'):ai?t('Ex. Preciso organizar os pedidos que chegam pelo WhatsApp.','E.g. I need to organize incoming WhatsApp orders.'):t('Ex. Quero receber pedidos de orçamento pelo meu site.','E.g. I want customers to request quotes through my website.')
 draft()
})
byId('need').oninput=draft
byId('copyDraft').onclick=async()=>{
 const msg=draft()
 try{await navigator.clipboard.writeText(msg);byId('note').textContent=t('Mensagem copiada. Cole no seu aplicativo de e-mail.','Copied. Paste the draft into your email app.')}
 catch{window.prompt(t('Copie a mensagem','Copy your draft'),msg)}
}
const retainer=document.querySelector('#services .actions a')
retainer.href='#contact'
retainer.onclick=()=>byId('kind').lastElementChild.click()

const mobileMenu=byId('menu')
function menuOpen(open){
 mobileMenu.setAttribute('aria-expanded',String(open))
 byId('mobileNav').hidden=!open
}
mobileMenu.onclick=()=>menuOpen(byId('mobileNav').hidden)
document.addEventListener('click',e=>{if(!mobileMenu.contains(e.target))menuOpen(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!byId('mobileNav').hidden){menuOpen(false);mobileMenu.focus()}})
const localTime=new Intl.DateTimeFormat('pt-BR',{hour:'2-digit',minute:'2-digit',timeZone:'America/Fortaleza'})
const tick=()=>byId('clock').textContent=localTime.format(new Date())
tick()
setInterval(tick,20000)
document.querySelectorAll('.case').forEach(el=>{
 const tag=el.querySelector('.tag')
 const title=el.querySelector('h3')
 const head=document.createElement('div')
 head.className='caseHead'
 head.append(tag,title)
 el.prepend(head)
})
document.querySelectorAll('nav a,#mobileNav a').forEach(a=>a.addEventListener('click',()=>menuOpen(false)))

const recordings=['/audio/otica.mp3','/audio/clinica.mp3','/audio/loja.mp3']
const note=t('Áudio de demonstração com voz sintética.','Recorded AI voice in Brazilian Portuguese. English translation above.')
let clip=null, selected=0
function clockVoice(seconds){
 byId('elapsed').textContent='0:'+String(seconds).padStart(2,'0')
}
function stopVoice(){
 const old=clip
 clip=null
 if(old)old.pause()
 byId('listen').classList.remove('active')
 byId('listen').setAttribute('aria-label',t('Ouvir exemplo','Play sample'))
 clockVoice([25,10,11][selected])
 byId('audioNote').textContent=note
}
bind('voices',i=>{
 selected=i
 stopVoice()
 const story=stories[i]
 byId('asked').textContent=story[1]
 byId('scripted').textContent=story[2]
 byId('handoff').textContent=''
 const replies=byId('replies')
 replies.replaceChildren(...[3,5].map(k=>{
 const button=document.createElement('button')
 button.textContent=story[k]
 button.setAttribute('aria-pressed','false')
 button.onclick=()=>{
 stopVoice()
 for(const el of replies.children)el.setAttribute('aria-pressed',String(el===button))
 byId('handoff').textContent=story[k+1]
 }
 return button
 }))
})
if(byId('listen')){
 byId('listen').onclick=()=>{
  if(clip)return stopVoice()
  const a=new Audio(recordings[selected])
  clip=a
  const fail=()=>{
   if(a!==clip)return
   stopVoice()
   byId('audioNote').textContent=t('Falha ao carregar. Toque para tentar de novo.','Could not load audio. Tap to retry.')
  }
  a.onerror=fail
  a.onended=()=>{if(a===clip)stopVoice()}
  a.ontimeupdate=()=>{if(a===clip)clockVoice(Math.floor(a.currentTime))}
  byId('listen').classList.add('active')
  byId('listen').setAttribute('aria-label',t('Parar','Stop'))
  byId('audioNote').textContent=note
  clockVoice(0)
  a.play().catch(fail)
 }
 window.addEventListener('pagehide',stopVoice)
}
bind('filter',i=>{
 const rows=[['Studio Lima',92,0],['Atlas',87,1],['Studio Lima',92,2],['Bossa',74,0]]
 const filtered=rows.filter(row=>!i||row[2]===0)
 byId('count').textContent=filtered.length+' / '+rows.length
 byId('records').innerHTML=filtered.map(([n,score,k])=>`<div class="row"><span>${n}</span><small>${t(['Revisar','Já contatado','Duplicado'],['Review','Contacted','Duplicate'])[k]}</small><b>${score}</b></div>`).join('')+'<small>'+t('Pontuação de 0 a 100. Nenhuma mensagem enviada.','Score out of 100. No messages sent.')+'</small>'
})
bind('qty',i=>{
 byId('total').textContent=new Intl.NumberFormat(t('pt-BR','en-US'),{style:'currency',currency:'BRL'}).format([49,89,139][i])
 const b=byId('submitQuote'), reset=()=>{
 b.textContent=t('Enviar para revisão','Queue for review')
 byId('statusQuote').textContent=t('Rascunho local','Local draft')
 b.onclick=()=>{b.textContent=t('Voltar ao rascunho','Back to draft');byId('statusQuote').textContent=t('Na fila de revisão • Simulação','Queued for review • Simulation');b.onclick=reset}
 }
 reset()
})
if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&window.IntersectionObserver){
 const view=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting){e.target.classList.add('seen');view.unobserve(e.target)}
 }),{threshold:.06})
 document.querySelectorAll('.case,.details article,.services article').forEach(el=>view.observe(el))
}

const validTargets=['#powerfit','#emporio','#work','#services','#about','#contact','#voice','#whatsapp','#leads','#quoteflow']
function syncTargets(){
 const hash=validTargets.includes(location.hash)?location.hash:''
 document.querySelectorAll('.lang a').forEach(a=>a.hash=hash)
}
window.addEventListener('hashchange',syncTargets)
syncTargets()
if(validTargets.includes(location.hash)){
 document.fonts.ready.then(()=>(function(){const target=document.getElementById(location.hash.slice(1));if(!target)return;const folded=target.closest('details');if(folded)folded.open=true;target.scrollIntoView({behavior:'instant'})})())
}
