(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smooth = t => t * t * (3 - 2 * t);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const desk = matchMedia('(min-width: 1200px)');
  const NS = 'http://www.w3.org/2000/svg';
  const mk = (n, a = {}, p) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  const css = getComputedStyle(document.documentElement);
  const TYPE = { cond: css.getPropertyValue('--t-cond').trim(), latent: css.getPropertyValue('--t-latent').trim(), image: css.getPropertyValue('--t-image').trim(), model: css.getPropertyValue('--t-model').trim() };

  /* ================= i18n ================= */
  const I18N = {
    en: {
      skip: 'Skip to content', nav_how: 'How it works', nav_video: 'Video', nav_local: 'Local', nav_dl: 'Download',
      h1a: 'AI images and video.', h1b: 'On your own computer.',
      lede: 'Local by default, no subscription, no server queue: your graphics card does the work. Write a sentence and generate; open the nodes in the Workflow tab when you want to change how it is made.', cta_meta1: 'Windows 10 and 11 · NVIDIA and AMD', cta_meta2: 'Free and open source, GPL-3.0 · Beta 0.27', nav_docs: 'Docs',
      cta: 'Download for Windows', note_play: 'pick a scene, press play', note_drag: 'now drag a node', note_tap: 'it is live, pick a scene', a_next: 'Next scene', a_lang: 'Language', a_sections: 'Sections', a_subject: 'Scene', a_untangle: 'A tangled twelve-node graph untangles into four nodes as you scroll', a_reel: 'Videos made with FramesUI', a_play: 'Play', a_snd: 'Film sound', w_snd: 'Sound', ci_img: 'Image', ci_mot: 'Motion', w_steps: 'steps', w_pause: 'Pause', w_play: 'Play', mk_t2i: 'Text to image', mk_ref: 'From a reference', mk_style: 'In the look of a reference', mk_i2v: 'Image to video',
      made_h: 'Everything here came out of FramesUI.', made_p: 'Text to image, a face or a product carried into new scenes, a look borrowed from another picture, and image to video. Point at a frame to read the prompt that made it.', note_dl: 'starts here',
      n_prompt: 'Prompt', n_look: 'Latent', n_sample: 'Sample', n_frame: 'Frame', n_model: 'Model',
      s_desert: 'Desert', s_silk: 'Silk', s_whale: 'Whale', s_rain: 'Rain', r_film: 'Film', r_jelly: 'Jellyfish', r_perfume: 'Perfume', a_model: 'Model',
      t_desert: 'Astronaut in the desert', t_silk: 'Silk in motion', t_whale: 'Whale above the clouds', t_rain: 'Portrait in the rain',
      f_steps: 'Steps', f_len: 'Length', f_size: 'Size', f_run: 'Run', made: 'Made in FramesUI', h_latent: 'Empty latent', h_frame_v: 'Save video', a_made: 'made in FramesUI',
      st_step: 'step', st_done: 'done', steps_w: 'steps', st_need: 'connect', st_noout: 'no output', st_wait: 'waiting for input',
      u_a_h: 'You know this graph.', u_a_p: 'Twelve boxes, two reroutes and a missing node before the first image.',
      u_b_h: 'Same idea. Only what matters.', u_b_p: 'FramesUI installs the engine, picks what fits your card and turns any workflow into a simple screen. The nodes stay one click away.',
      u_nodes: 'nodes', u_missing: 'missing', u_t_h: 'Missing node type', u_t_p: 'LoRA Loader is not installed. Install it, restart, then queue again.', h_prompt: 'Prompt text', h_model: 'Load model', h_sample: 'Sampler', h_frame: 'Save image', f_seed: 'Seed',
      v_h: 'One frame is an image. The next one is video.',
      v_p: 'Text to video and image to video sit next to your images, with Wan 2.2 or, with sound, LTX 2.3. The clips are pictures made with Z-Image and set in motion with LTX 2.3, all inside FramesUI. The film uses the app’s models too, then was cut and mixed in an editor.',
      v_film: '25 shots, one car, one driver and one giant Cue. Cut, retouched and mixed outside the app, with recordings of real engines.',
      statement: 'Your GPU. Your files. Your graph. Everything runs on your computer, and what you make stays on your PC unless you choose a paid model.',
      keys: ['GPU.', 'files.', 'graph.'],
      c_h: 'Start with one sentence.', c_p: 'Free and open source. Windows 10 and 11 or Linux (beta), NVIDIA and AMD cards, about 25 GB free.', cta_linux: 'Linux (beta):',
      foot_note: 'The graph runs in your browser. The images and videos were made in FramesUI.',
      nav_product: 'Product', a_menu: 'Menu', mn_create: 'Create', mn_change: 'Change', mn_build: 'Build', mn_manage: 'Manage', mn_res: 'Resources',
      mi_image: 'Images', mi_image_d: 'Write what you want to see and generate. Each result keeps its text and model.',
      mi_video: 'Video', mi_video_d: 'Text to video or image to video, with Wan 2.2 or, with sound, LTX 2.3.',
      mi_styles: 'Studio styles', mi_styles_d: 'Each style brings an example and adds the light, lens and finish.',
      mi_prompts: 'Write in your language', mi_prompts_d: 'Translated on your computer before generating, in a few seconds.',
      mi_edit: 'Edit', mi_edit_d: 'Say what to change. Outside the change, the pixels stay the same.',
      mi_upscale: 'Upscale', mi_upscale_d: '2x or 4x larger, recreating the detail, side by side with the original.',
      mi_cutout: 'Remove background', mi_cutout_d: 'Cuts out the subject and saves a transparent PNG in about a second.',
      mi_nodes: 'Node editor', mi_nodes_d: 'Build your own workflow. It stays light even with hundreds of nodes.',
      mi_templates: 'Templates', mi_templates_d: 'More than 270 workflows, each marked fits, slow or does not fit on your card.',
      mi_comfy: 'ComfyUI workflows', mi_comfy_d: 'Open the .json or the .png you already have, with the models already on your disk.',
      mi_models: 'Models', mi_models_d: 'What each file on your disk is for, and what stops working before you remove it.',
      mi_ext: 'Extensions', mi_ext_d: 'Community node packs, from a curated list and in a reviewed version.',
      mi_card: 'Your card', mi_card_d: 'What fits, what will be slow, and what to do with 6 to 12 GB.',
      mc_t: 'Every scene here was made in FramesUI', mc_go: 'Make your first image', mc_read: 'Read the guide',
      mr_install: 'Install', mr_help: 'Troubleshooting', mr_rel: 'Releases',
      sp_h: 'The details.', sp_p: 'Tested on an AMD Radeon RX 9070 and an NVIDIA GeForce RTX 5070 Ti, both with 16 GB.',
      sp1_k: 'Cards', sp1_d: 'GeForce RTX or GTX, Radeon RX 7000 or 9000, on Windows 10 and 11 (64-bit) or Linux (beta).',
      sp2_k: 'Disk', sp2_d: 'free: the engine takes close to 10 GB, and each image model 5 to 20 GB.',
      sp3_k: 'Models', sp3_d: 'and Krea-2 for images, FLUX.2 Klein 4B to edit, Wan 2.2 and LTX 2.3 for video.',
      sp4_k: 'Templates', sp4_d: 'ready-made workflows from the engine, each marked fits, slow or does not fit on your card.',
      sp5_d: 'workflows open in the node editor, including the ones inside .png images.',
      sp6_k: 'Languages', sp7_k: 'Privacy', sp7_d: 'the engine listens only on your computer, and what you make stays there unless you choose a paid model.',
      sp8_k: 'License', sp8_d: 'free and open source. The engine is Frames Engine, built on ComfyUI and kept in step with it.',
      nav_app: 'The app', ap_h: 'A simple screen in front. The graph one click behind.',
      ap1_h: 'Write it. Press Generate.', ap1_p: 'In the recording: Z-Image Turbo, 8 steps, a 1344 × 768 image in 3 seconds.',
      ap2_h: 'Video on the same screen.', ap2_p: 'Open a ready-made workflow such as LTX 2.3 image to video and you get only its fields: image, format, duration, seed.',
      ap3_h: 'The nodes, when you want them.', ap3_p: 'The Workflow tab is the full node editor. Drop a ComfyUI workflow, a .json or a .png, and it opens there.',
      ap_src: 'Real screens from FramesUI, on a GeForce RTX 5070 Ti and a Radeon RX 9070, both with 16 GB.',
      ap_a0: 'FramesUI generating an image from one sentence', ap_a1: 'FramesUI Video tab with the LTX 2.3 image to video workflow open as a simple form', ap_a2: 'FramesUI Workflow tab showing the node editor with a ten-node workflow',
      mi_carousel: 'Carousel', mi_carousel_d: 'An Instagram carousel from a topic, with the slides in one look and the text set for you.',
      mi_agent: 'Cue, the agent', mi_agent_d: 'Say what you want. Cue plans the steps, you approve, and it checks the result.',
      nav_cue: 'Cue', cu_k: 'The agent in FramesUI', cu_h: 'Meet Cue. Say it your way.',
      cu_p: 'Cue reads what you ask, looks at your image and writes a plan. Nothing runs until you say so, and every step is checked when it is done. All of it on your graphics card.',
      cu1_h: 'Plans first', cu1_p: 'You read the steps, change them or drop one, then run.',
      cu2_h: 'Sees your image', cu2_p: 'Qwen3-VL 4B looks before it plans and checks after.',
      cu3_h: 'Typos welcome', cu3_p: 'Slang, haste and mixed languages are fine.',
      cu_more: 'How Cue works', a_cue: 'Cue, the FramesUI agent. Click to say hello.', a_cuepick: 'Example requests',
      cu_agent: 'Agent', cu_work: 'Working on', cu_run: 'Run {n} steps', cu_checked: 'Checked the result',
      cu_open: 'Open image', cu_attach: 'Attach', cu_review: 'Review before running', cu_wiki: 'Wikipedia', cu_ph: 'Describe your idea or add a reference...', cu_ph_open: 'What should the agent do with this image, or make new?',
      cu_m_idle: 'idle', cu_m_listening: 'listening', cu_m_thinking: 'thinking', cu_m_working: 'working', cu_m_happy: 'done',
      mc_new: 'New: Cue, the agent', mc_new_d: 'Say it your way. Cue plans, you approve, it checks.', mc_meet: 'Meet Cue',
      title: 'FramesUI: free local AI image and video generator for Windows and Linux',
      desc: 'Make AI images and video on your own PC with your NVIDIA or AMD card. Free and open source, local by default, no subscription. Opens ComfyUI workflows.'
    },
    pt: {
      skip: 'Pular para o conteúdo', nav_how: 'Como funciona', nav_video: 'Vídeo', nav_local: 'Local', nav_dl: 'Baixar',
      h1a: 'Imagem e vídeo com IA.', h1b: 'No seu computador.',
      lede: 'Local por padrão, sem assinatura e sem fila de servidor: a sua placa de vídeo faz o trabalho. Escreva uma frase e gere; abra os nós na aba Fluxo quando quiser mudar como é feito.', cta_meta1: 'Windows 10 e 11 · NVIDIA e AMD', cta_meta2: 'Grátis e de código aberto, GPL-3.0 · Beta 0.27', nav_docs: 'Documentação',
      cta: 'Baixar para Windows', note_play: 'escolhe e dá play', note_drag: 'agora arrasta um nó', note_tap: 'tá vivo, escolhe uma cena', a_next: 'Próxima cena', a_lang: 'Idioma', a_sections: 'Seções', a_subject: 'Cena', a_untangle: 'Um grafo emaranhado de doze nós se desfaz em quatro conforme você rola', a_reel: 'Vídeos feitos com o FramesUI', a_play: 'Reproduzir', a_snd: 'Som do filme', w_snd: 'Som', ci_img: 'Imagem', ci_mot: 'Movimento', w_steps: 'passos', w_pause: 'Pausar', w_play: 'Continuar', mk_t2i: 'Texto para imagem', mk_ref: 'Com uma referência', mk_style: 'No visual de uma referência', mk_i2v: 'Imagem para vídeo',
      made_h: 'Tudo aqui saiu do FramesUI.', made_p: 'Texto para imagem, um rosto ou um produto levado para outras cenas, o visual emprestado de outra foto, e imagem para vídeo. Aponte para um quadro para ler o prompt que o criou.', note_dl: 'começa aqui',
      n_prompt: 'Prompt', n_look: 'Latente', n_sample: 'Amostra', n_frame: 'Frame', n_model: 'Modelo',
      s_desert: 'Deserto', s_silk: 'Seda', s_whale: 'Baleia', s_rain: 'Chuva', r_film: 'Filme', r_jelly: 'Água-viva', r_perfume: 'Perfume', a_model: 'Modelo',
      t_desert: 'Astronauta no deserto', t_silk: 'Seda em movimento', t_whale: 'Baleia sobre as nuvens', t_rain: 'Retrato na chuva',
      f_steps: 'Passos', f_len: 'Duração', f_size: 'Tamanho', f_run: 'Gerar', made: 'Feito no FramesUI', h_latent: 'Latente vazia', h_frame_v: 'Salvar vídeo', a_made: 'feito no FramesUI',
      st_step: 'passo', st_done: 'pronto', steps_w: 'passos', st_need: 'conecte', st_noout: 'sem saída', st_wait: 'aguardando entrada',
      u_a_h: 'Você conhece esse grafo.', u_a_p: 'Doze caixas, dois reroutes e um nó faltando antes da primeira imagem.',
      u_b_h: 'A mesma ideia. Só o que importa.', u_b_p: 'O FramesUI instala o motor, escolhe o que cabe na sua placa e transforma qualquer fluxo numa tela simples. Os nós ficam a um clique.',
      u_nodes: 'nós', u_missing: 'faltando', u_t_h: 'Tipo de nó ausente', u_t_p: 'O LoRA Loader não está instalado. Instale, reinicie e mande de novo.', h_prompt: 'Texto do prompt', h_model: 'Carregar modelo', h_sample: 'Amostrador', h_frame: 'Salvar imagem', f_seed: 'Seed',
      v_h: 'Um frame é uma imagem. O próximo já é vídeo.',
      v_p: 'Texto para vídeo e imagem para vídeo ficam ao lado das suas imagens, com Wan 2.2 ou, com som, LTX 2.3. Os clipes são imagens feitas com Z-Image e postas em movimento com LTX 2.3, tudo dentro do FramesUI. O filme também usa os modelos do app e depois foi montado e mixado num editor.',
      v_film: '25 cenas, um carro, um motorista e um Cue gigante. Montagem, retoque e som foram feitos fora do app, com motores reais gravados.',
      statement: 'Sua GPU. Seus arquivos. Seu grafo. Tudo roda no seu computador, e o que você cria fica no seu PC, a não ser que você escolha um modelo pago.',
      keys: ['GPU.', 'arquivos.', 'grafo.'],
      c_h: 'Comece com uma frase.', c_p: 'Grátis e de código aberto. Windows 10 e 11 ou Linux (beta), placas NVIDIA e AMD, cerca de 25 GB livres.', cta_linux: 'Linux (beta):',
      foot_note: 'O grafo roda no seu navegador. As imagens e os vídeos foram feitos no FramesUI.',
      nav_product: 'Produto', a_menu: 'Menu', mn_create: 'Criar', mn_change: 'Ajustar', mn_build: 'Montar', mn_manage: 'Organizar', mn_res: 'Recursos',
      mi_image: 'Imagens', mi_image_d: 'Escreva o que quer ver e gere. Cada resultado guarda o texto e o modelo.',
      mi_video: 'Vídeo', mi_video_d: 'Texto para vídeo ou imagem para vídeo, com Wan 2.2 ou, com som, LTX 2.3.',
      mi_styles: 'Estilos de estúdio', mi_styles_d: 'Cada estilo traz um exemplo e acrescenta luz, lente e acabamento.',
      mi_prompts: 'Escreva em português', mi_prompts_d: 'Traduzido no seu computador antes de gerar, em poucos segundos.',
      mi_edit: 'Editar', mi_edit_d: 'Diga o que mudar. Fora da mudança, os pixels continuam os mesmos.',
      mi_upscale: 'Ampliar', mi_upscale_d: '2x ou 4x maior, recriando o detalhe, lado a lado com a original.',
      mi_cutout: 'Remover fundo', mi_cutout_d: 'Recorta o assunto e salva um PNG transparente em cerca de um segundo.',
      mi_nodes: 'Editor de nós', mi_nodes_d: 'Monte o seu próprio fluxo. Continua leve mesmo com centenas de nós.',
      mi_templates: 'Fluxos prontos', mi_templates_d: 'Mais de 270 fluxos, cada um marcado: cabe, fica lento ou não cabe na sua placa.',
      mi_comfy: 'Fluxos do ComfyUI', mi_comfy_d: 'Abra o .json ou o .png que você já tem, com os modelos que já estão no seu disco.',
      mi_models: 'Modelos', mi_models_d: 'Para que serve cada arquivo no disco, e o que para de funcionar antes de remover.',
      mi_ext: 'Extensões', mi_ext_d: 'Pacotes de nós da comunidade, de uma lista curada e numa versão revisada.',
      mi_card: 'Sua placa', mi_card_d: 'O que cabe, o que fica lento e o que fazer com 6 a 12 GB.',
      mc_t: 'Cada cena aqui foi feita no FramesUI', mc_go: 'Faça a sua primeira imagem', mc_read: 'Ler o guia (em inglês)',
      mr_install: 'Instalar', mr_help: 'Solução de problemas', mr_rel: 'Versões',
      sp_h: 'Os detalhes.', sp_p: 'Testado numa AMD Radeon RX 9070 e numa NVIDIA GeForce RTX 5070 Ti, as duas de 16 GB.',
      sp1_k: 'Placas', sp1_d: 'GeForce RTX ou GTX, Radeon RX 7000 ou 9000, no Windows 10 e 11 (64 bits) ou no Linux (beta).',
      sp2_k: 'Disco', sp2_d: 'livres: o motor ocupa perto de 10 GB, e cada modelo de imagem, de 5 a 20 GB.',
      sp3_k: 'Modelos', sp3_d: 'e Krea-2 para imagem, FLUX.2 Klein 4B para editar, Wan 2.2 e LTX 2.3 para vídeo.',
      sp4_k: 'Fluxos prontos', sp4_d: 'do motor, cada um marcado: cabe, fica lento ou não cabe na sua placa.',
      sp5_d: 'os fluxos abrem no editor de nós, inclusive os que vêm dentro de imagens .png.',
      sp6_k: 'Idiomas', sp7_k: 'Privacidade', sp7_d: 'o motor só escuta no seu computador, e o que você cria fica nele, a não ser que você escolha um modelo pago.',
      sp8_k: 'Licença', sp8_d: 'grátis e de código aberto. O motor é o Frames Engine, feito sobre o ComfyUI e acompanhando as versões dele.',
      nav_app: 'O app', ap_h: 'Uma tela simples na frente. O grafo a um clique.',
      ap1_h: 'Escreva. Aperte Gerar.', ap1_p: 'Pode escrever em português: o FramesUI traduz no seu computador. Na gravação, uma imagem 1344 × 768 em 8 passos e 6 segundos.',
      ap2_h: 'Vídeo na mesma tela.', ap2_p: 'Abra um fluxo pronto, como LTX 2.3 imagem para vídeo, e você vê só os campos dele: imagem, formato, duração, seed.',
      ap3_h: 'Os nós, quando você quiser.', ap3_p: 'A aba Fluxo é o editor de nós completo. Solte um workflow do ComfyUI, em .json ou .png, e ele abre ali.',
      ap_src: 'Telas reais do FramesUI, numa GeForce RTX 5070 Ti e numa Radeon RX 9070, as duas de 16 GB.',
      ap_a0: 'O FramesUI gerando uma imagem a partir de uma frase', ap_a1: 'Aba Vídeo do FramesUI com o fluxo LTX 2.3 imagem para vídeo aberto como um formulário simples', ap_a2: 'Aba Fluxo do FramesUI mostrando o editor de nós com um fluxo de dez nós',
      mi_carousel: 'Carrossel', mi_carousel_d: 'Um carrossel do Instagram a partir de um tema, com os slides no mesmo visual e o texto já diagramado.',
      mi_agent: 'Cue, o agente', mi_agent_d: 'Diga o que quer. O Cue monta os passos, você aprova e ele confere o resultado.',
      nav_cue: 'Cue', cu_k: 'O agente do FramesUI', cu_h: 'Conheça o Cue. Peça do seu jeito.',
      cu_p: 'O Cue lê o que você pede, olha a sua imagem e monta um plano. Nada roda antes do seu sim, e cada passo é conferido quando termina. Tudo na sua placa de vídeo.',
      cu1_h: 'Plano primeiro', cu1_p: 'Você lê os passos, muda ou tira um, e só então executa.',
      cu2_h: 'Enxerga a imagem', cu2_p: 'O Qwen3-VL 4B olha antes de planejar e confere depois.',
      cu3_h: 'Pode escrever errado', cu3_p: 'Gíria, pressa e idiomas misturados: ele entende.',
      cu_more: 'Como o Cue funciona (em inglês)', a_cue: 'Cue, o agente do FramesUI. Clique para dar oi.', a_cuepick: 'Pedidos de exemplo',
      cu_agent: 'Agente', cu_work: 'Trabalhando em', cu_run: 'Executar {n} passos', cu_checked: 'Conferiu o resultado',
      cu_open: 'Imagem aberta', cu_attach: 'Anexar', cu_review: 'Revisar antes de executar', cu_wiki: 'Wikipédia', cu_ph: 'Descreva sua ideia ou adicione uma referência...', cu_ph_open: 'O que o agente deve fazer com esta imagem, ou o que deve criar?',
      cu_m_idle: 'em espera', cu_m_listening: 'ouvindo', cu_m_thinking: 'analisando', cu_m_working: 'gerando', cu_m_happy: 'pronto',
      mc_new: 'Novo: Cue, o agente', mc_new_d: 'Peça do seu jeito. O Cue planeja, você aprova, ele confere.', mc_meet: 'Conhecer o Cue',
      title: 'FramesUI: gerador de imagem e vídeo com IA grátis, no seu PC',
      desc: 'Crie imagens e vídeos com IA no seu próprio PC, com sua placa NVIDIA ou AMD. Grátis e de código aberto, local por padrão e sem assinatura. Abre workflows do ComfyUI.'
    }
  };
  let lang = 'en';
  const ptPath = /^\/pt-BR(\/|$)/.test(location.pathname);
  try { lang = localStorage.getItem('fui-lang') || 'en'; } catch (e) {}
  if (ptPath) lang = 'pt';
  if (!I18N[lang]) lang = 'en';
  let booted = false;
  const t = k => I18N[lang][k];
  const langHooks = [];
  function setLang(l) {
    l = I18N[l] ? l : 'en';
    if (booted && l === lang) return;
    lang = l; booted = true;
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    document.title = t('title');
    $$('[data-i18n]').forEach(el => { const v = t(el.dataset.i18n); if (v != null) el.textContent = v; });
    $$('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
    $$('[data-i18n-alt]').forEach(el => { el.alt = t(el.dataset.i18nAlt); });
    $$('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    const md = $('meta[name="description"]'); if (md) md.content = t('desc');
    try { localStorage.setItem('fui-lang', lang); } catch (e) {}
    // each language has its own address, so a shared or reloaded page opens in the language it was read in
    const path = lang === 'pt' ? '/pt-BR/' : '/';
    if (/^\/(pt-BR\/?)?(index\.html)?$/.test(location.pathname) && location.pathname !== path) history.replaceState(history.state, '', path + location.search + location.hash);
    langHooks.forEach(f => f());
  }
  $$('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

  /* ================= real renders ================= */
  // Four scenes generated by the FramesUI engine (app repo: src/renderer/assets/vitrine/origem.json). Desert and whale:
  // Z-Image-Turbo Int8 at 1536 × 864, 8 steps; LTX 2.3 image to video at 1280 × 704, 5 s, seed 11. Silk and rain are the
  // 2026-12-17 renders: Z-Image-Turbo Int8 at 1344 × 768, 8 steps; LTX 2.3 at 1280 × 704 for 5.8 s; upscaled 1.5× with
  // SeedVR2 (the same files as the video reel, in /media/reel).
  const SCENES = {
    desert: { f: 'deserto', seed: 7, w: 1536, h: 864, vs: 11, dur: '5', prompt: 'Cinematic wide shot, a lone astronaut seen from behind walking across vast orange sand dunes at dusk toward a colossal glowing rectangular portal of warm white light standing upright in the desert, long shadow, footprints, dust haze, volumetric light, anamorphic lens, film grain, deep teal sky with first stars, epic scale, shot on 65mm film' },
    silk: { f: 'seda', dir: 'reel/', seed: 101, w: 1344, h: 768, vs: 11, dur: '5.8', prompt: 'Cinematic medium-wide shot of a model in a flowing translucent burnt-orange silk gown standing in a field of tall golden grass at sunset, strong backlight rim light through her hair, fabric catching the wind, warm haze, shallow depth of field, fashion film still, 85mm, Kodak Vision3' },
    whale: { f: 'baleia', seed: 21, w: 1536, h: 864, vs: 11, dur: '5', prompt: 'Cinematic surreal wide shot, a gigantic humpback whale gliding through golden clouds above a misty mountain valley with a tiny village at sunrise, god rays, birds flying beside it, awe, volumetric light, matte film color grade, photorealistic, IMAX' },
    rain: { f: 'chuva', dir: 'reel/', seed: 404, w: 1344, h: 768, vs: 22, dur: '5.8', prompt: 'Extreme cinematic close-up of a young woman in heavy night rain in a neon-lit city, water running down her face, amber and teal neon reflections in her eyes, anamorphic oval bokeh, skin texture, moody, 85mm lens, shot on 35mm film, cinematic color grade' }
  };
  // Every clip ships as AV1 and, for browsers without it, H.264. The reel's five also have a small cut (1120 × 616, "-s")
  // for the wall, the hero, the Cue demo and phones; only the cinema stage on a large screen plays the 1600 × 880 one.
  const AV1 = document.createElement('video').canPlayType('video/mp4; codecs="av01.0.08M.10"') !== '';
  const thrifty = !!(navigator.connection && navigator.connection.saveData), small = thrifty || matchMedia('(max-width: 820px)').matches;
  const clip = p => p + (AV1 ? '.av1.mp4' : '.mp4');
  const plays = (v, src) => (v.currentSrc || v.src).endsWith(src);
  // a browser that says it plays AV1 and then can't gets the H.264 file
  document.addEventListener('error', e => {
    const v = e.target;
    if (v.tagName !== 'VIDEO' || !v.error || v.error.code < 3 || !v.src.includes('.av1.mp4')) return;
    v.src = v.src.replace('.av1.mp4', '.mp4'); const p = v.play(); if (p) p.catch(() => {});
  }, true);
  const SKEYS = Object.keys(SCENES);
  for (const k of SKEYS) { const s = SCENES[k], b = `/media/${s.dir || ''}${s.f}`; s.img = b + '.jpg'; s.thumb = b + '-t.webp'; s.vid = clip(s.dir ? b + '-s' : b); s.dim = s.w + ' × ' + s.h; }
  const still = k => { const s = SCENES[k]; if (!s.im) { s.im = new Image(); s.im.decoding = 'async'; s.im.src = s.img; s.ready = s.im.decode().catch(() => {}); } return s; };
  still('desert');
  addEventListener('load', () => (window.requestIdleCallback || setTimeout)(() => SKEYS.forEach(still)), { once: true });

  /* ================= hero graph ================= */
  const stage = $('#stage'), wiresSvg = $('#wires');
  const P = { subject: 'desert', mode: 'image', steps: 8 };
  const nodes = {};
  const DEPTH = { prompt: 14, model: 20, look: 24, sample: 32, frame: 46 };   // parallax depth per node
  $$('.node', stage).forEach(el => {
    nodes[el.dataset.node] = { el, z: DEPTH[el.dataset.node] || 16, fx: parseFloat(el.style.getPropertyValue('--fx')), fy: parseFloat(el.style.getPropertyValue('--fy')), ox: 0, oy: 0, vx: 0, vy: 0, w: 0, h: 0, last: '' };
  });
  const WIRES = [
    { from: 'prompt.out', to: 'sample.a', type: 'cond' },
    { from: 'look.out', to: 'sample.b', type: 'latent' },
    { from: 'sample.out', to: 'frame.in', type: 'image' },
    { from: 'model.out', to: 'sample.m', type: 'model' }
  ].map(w => {
    const c = TYPE[w.type];
    w.a = $(`[data-port="${w.from}"]`); w.b = $(`[data-port="${w.to}"]`);
    w.a.wire = w; w.b.wire = w;
    w.g = mk('g', { class: 'wire' }, wiresSvg);
    w.glow = mk('path', { class: 'wire-glow', stroke: c }, w.g);
    w.base = mk('path', { class: 'wire-base', stroke: c }, w.g);
    w.flow = mk('path', { class: 'wire-flow', stroke: c }, w.g);
    w.comet = mk('path', { class: 'wire-comet', stroke: c, pathLength: 100, style: `color:${c}` }, w.g);
    w.on = true; w.sag = 0; w.sv = 0; w.pm = null;
    return w;
  });
  const pend = { g: mk('g', { class: 'wire wire-pending' }, wiresSvg) };
  pend.base = mk('path', { class: 'wire-base' }, pend.g); pend.flow = mk('path', { class: 'wire-flow' }, pend.g);
  pend.g.style.display = 'none';
  let wiresDirty = true, wiresLive = false, wiring = null;
  const portXY = (p, sr) => { const b = p.getBoundingClientRect(); return [b.left + b.width / 2 - sr.left, b.top + b.height / 2 - sr.top]; };
  const f1 = v => v.toFixed(1);
  function wirePath(x1, y1, x2, y2, sag, vert) {
    if (vert) { const k = Math.max(24, Math.abs(y2 - y1) * .5); return `M${f1(x1)} ${f1(y1)}C${f1(x1)} ${f1(y1 + k)},${f1(x2)} ${f1(y2 - k)},${f1(x2)} ${f1(y2)}`; }
    const dx = Math.abs(x2 - x1), k = Math.max(Math.min(48, dx * .6 + 12), dx * .5, Math.min(150, Math.abs(y2 - y1) * .32));
    return `M${f1(x1)} ${f1(y1)}C${f1(x1 + k)} ${f1(y1 + sag)},${f1(x2 - k)} ${f1(y2 + sag)},${f1(x2)} ${f1(y2)}`;
  }
  // Each wire is a rope: its slack lags behind fast moves of either end and swings back on a spring.
  function drawWires(steps) {
    const sr = stage.getBoundingClientRect(), vert = !desk.matches;
    wiresLive = false;
    for (const w of WIRES) {
      if (!w.on) continue;
      const [x1, y1] = portXY(w.a, sr), [x2, y2] = portXY(w.b, sr);
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, rest = Math.min(Math.hypot(x2 - x1, y2 - y1) * .06, 22);
      if (vert || reduce) { w.sag = 0; w.sv = 0; }
      else {
        if (!w.pm) w.sag = w.sag || rest;
        else w.sv += clamp(-(my - w.pm[1]) * .35 + Math.abs(mx - w.pm[0]) * .12, -30, 30);
        for (let k = 0; k < steps; k++) { w.sv = (w.sv + (rest - w.sag) * .12) * .84; w.sag += w.sv; }
        if (Math.abs(w.sv) > .02 || Math.abs(rest - w.sag) > .08) wiresLive = true;
      }
      w.pm = [mx, my];
      const d = wirePath(x1, y1, x2, y2, w.sag, vert);
      w.glow.setAttribute('d', d); w.base.setAttribute('d', d); w.flow.setAttribute('d', d); w.comet.setAttribute('d', d);
    }
    if (wiring) {
      const [ax, ay] = portXY(wiring.anchor, sr);
      const [ex, ey] = wiring.hot ? portXY(wiring.target, sr) : [wiring.x, wiring.y];
      const d = wiring.anchor.classList.contains('out') ? wirePath(ax, ay, ex, ey, 0, false) : wirePath(ex, ey, ax, ay, 0, false);
      pend.base.setAttribute('d', d); pend.flow.setAttribute('d', d);
    }
  }
  function comet(w, delay = 0) {
    if (reduce || !w.on) return;
    w.comet.animate([{ strokeDashoffset: 12 }, { strokeDashoffset: -100 }], { duration: 650, delay, easing: 'cubic-bezier(.4,0,.2,1)' });
  }

  // drag with spring follow; arrow keys move a focused node
  const noteHero = $('#noteHero');
  let drag = null, userMoved = false, noteKey = 'note_play', movedAt = 0;
  function moveNode(n, nx, ny) {
    nx = clamp(nx, 0, gw - n.w); ny = clamp(ny, 0, gh - n.h);
      n.ox += n.fx * gw - nx; n.oy += n.fy * gh - ny;   // keep the visual where it was; the spring closes the gap
    userMoved = true; movedAt = gw;
    n.fx = nx / gw; n.fy = ny / gh;
    n.el.style.setProperty('--fx', n.fx); n.el.style.setProperty('--fy', n.fy);
  }
  for (const key in nodes) {
    const n = nodes[key], head = $('.node-head', n.el);
    head.tabIndex = 0;
    n.el.addEventListener('pointerdown', e => {
      if (!desk.matches || e.button > 0 || e.target.closest('input,button,canvas,.port')) return;
      drag = { n, id: e.pointerId, dx: e.clientX - n.fx * gw, dy: e.clientY - n.fy * gh };
      n.el.setPointerCapture(e.pointerId); n.el.classList.add('is-drag'); noteHero.classList.add('gone');
    });
    n.el.addEventListener('pointermove', e => { if (drag && drag.n === n && e.pointerId === drag.id) moveNode(n, e.clientX - drag.dx, e.clientY - drag.dy); });
    const end = () => { if (drag && drag.n === n) { n.el.classList.remove('is-drag'); drag = null; } };
    n.el.addEventListener('pointerup', end); n.el.addEventListener('pointercancel', end);
    head.addEventListener('keydown', e => {
      const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      if (!d || !desk.matches) return;
      e.preventDefault(); const s = e.shiftKey ? 48 : 16;
      moveNode(n, n.fx * gw + d[0] * s, n.fy * gh + d[1] * s); noteHero.classList.add('gone');
    });
  }

  // the pointer is a light: nodes tilt to face it, shift by depth and cast their shadow away from it
  const lite = { x: 0, y: 0, a: 0 };
  let liteA = -1;
  function stepNodes(steps) {
    const d = desk.matches;
    for (let k = 0; k < steps; k++) {            // fixed 60 Hz steps, so springs feel the same at any refresh rate
      lite.a = lerp(lite.a, ptr.on ? 1 : 0, .07);
      if (ptr.on) { lite.x = lerp(lite.x, ptr.tx, .16); lite.y = lerp(lite.y, ptr.ty, .16); }
      for (const key in nodes) {
        const n = nodes[key];
        if (reduce || !d) { n.ox = n.oy = n.vx = n.vy = 0; continue; }
        n.vx = (n.vx - n.ox * .16) * .7; n.vy = (n.vy - n.oy * .16) * .7; n.ox += n.vx; n.oy += n.vy;
        if (Math.abs(n.ox) + Math.abs(n.oy) + Math.abs(n.vx) + Math.abs(n.vy) < .05) n.ox = n.oy = n.vx = n.vy = 0;
      }
    }
    const a = reduce || !d || lite.a < .004 ? 0 : lite.a;
    let moved = false;
    for (const key in nodes) {
      const n = nodes[key];
      let tf = '';
      if (d && (a || n.ox || n.oy || n.vx || n.vy)) {
        const rx = (lite.x - (n.fx * gw + n.w / 2)) / gw, ry = (lite.y - (n.fy * gh + n.h / 2)) / gh;
        const px = n.ox - (lite.x / gw - .5) * n.z * a, py = n.oy - (lite.y / gh - .5) * n.z * a;
        tf = `perspective(1000px) translate3d(${px.toFixed(2)}px,${py.toFixed(2)}px,0) rotateX(${(-ry * 16 * a).toFixed(2)}deg) rotateY(${(rx * 18 * a).toFixed(2)}deg) rotate(${clamp(n.vx * .12, -5, 5).toFixed(2)}deg)`;
        if (a) {
          const st = n.el.style;
          st.setProperty('--mx', (lite.x - n.fx * gw - px).toFixed(0) + 'px'); st.setProperty('--my', (lite.y - n.fy * gh - py).toFixed(0) + 'px');
          st.setProperty('--sx', (-rx * 56 * a).toFixed(1)); st.setProperty('--sy', (-ry * 56 * a).toFixed(1));
        }
      }
      if (tf !== n.last) { n.el.style.transform = tf; n.last = tf; moved = true; }
    }
    const la = +a.toFixed(2);
    if (la !== liteA) { liteA = la; stage.style.setProperty('--la', la); }
    if (moved) wiresDirty = true;
  }

  // render: the sampler replays a real FramesUI output through a denoise, then the full-res still or the LTX clip takes over
  const out = $('#out'), octx = out.getContext('2d');
  const W = out.width, H = out.height;
  const off = document.createElement('canvas'); off.width = W; off.height = H;
  const offctx = off.getContext('2d', { willReadFrequently: true });
  const img = octx.createImageData(W, H);
  const shot = $('#shot'), outImg = $('#outImg'), outVid = $('#outVid'), frameTitle = $('#frameTitle'), shotTc = $('#shotTc');
  let shotFr = -1;
  outVid.addEventListener('playing', () => { if (vidMode()) shot.classList.add('is-vid'); });
  let target = null, run = null, genId = 0;
  const statusEl = $('#status'), barEl = $('#bar'), metaEl = $('#meta');
  function paint(q) {
    const inv = 1 - q, b = Math.max(1, Math.round(inv * inv * 34)), d = img.data, n = inv * inv;
    for (let by = 0; by < H; by += b) for (let bx = 0; bx < W; bx += b) {
      const i = (Math.min(H - 1, by + (b >> 1)) * W + Math.min(W - 1, bx + (b >> 1))) * 4;
      const r = lerp(target[i], Math.random() * 255, n), g = lerp(target[i + 1], Math.random() * 255, n), bl = lerp(target[i + 2], Math.random() * 255, n);
      const ye = Math.min(H, by + b), xe = Math.min(W, bx + b);
      for (let y = by; y < ye; y++) { let j = (y * W + bx) * 4; for (let x = bx; x < xe; x++, j += 4) { d[j] = r; d[j + 1] = g; d[j + 2] = bl; d[j + 3] = 255; } }
    }
    octx.putImageData(img, 0, 0);
  }
  const missing = () => WIRES.filter(w => !w.on);
  const vidMode = () => P.mode === 'video';
  function setMeta() {
    const s = SCENES[P.subject];
    metaEl.textContent = missing().length ? t('st_wait') : vidMode() ? `1280 × 704 · LTX 2.3 · ${s.dur} s · seed ${s.vs}` : `${s.dim} · Z-Image-Turbo · ${P.steps} ${t('steps_w')} · seed ${s.seed}`;
  }
  // the nodes say what the real run used
  function applyMode() {
    const v = vidMode(), s = SCENES[P.subject];
    $('#sizeOut').textContent = v ? '1280 × 704' : s.dim;
    const l = $('#row1L'); l.dataset.i18n = v ? 'f_len' : 'f_steps'; l.textContent = t(l.dataset.i18n);
    $('#row1V').textContent = v ? s.dur + ' s' : String(P.steps);
    $('#seedOut').textContent = v ? s.vs : s.seed;
    frameTitle.dataset.i18n = v ? 'h_frame_v' : 'h_frame'; frameTitle.textContent = t(frameTitle.dataset.i18n);
    outImg.alt = `${t('t_' + P.subject)}, ${t('a_made')}`;
    setMeta();
  }
  // Reflect a broken graph honestly: the sampler names what it needs, the frame waits.
  function updateGraph() {
    const miss = missing(), inMiss = miss.filter(w => w.to !== 'frame.in');
    WIRES.forEach(w => w.b.classList.toggle('is-empty', !w.on));
    nodes.sample.el.classList.toggle('is-starved', inMiss.length > 0);
    nodes.frame.el.classList.toggle('is-starved', miss.length > 0);
    if (miss.length) {
      run = null; wiresSvg.classList.remove('is-running'); nodes.sample.el.classList.remove('is-live'); nodes.frame.el.classList.remove('is-rendering'); barEl.style.width = '0%';
      statusEl.textContent = inMiss.length ? `${t('st_need')} ${t({ prompt: 'h_prompt', model: 'h_model', look: 'h_latent' }[inMiss[0].from.split('.')[0]])}` : t('st_noout');
    }
    statusEl.classList.toggle('is-warn', miss.length > 0);
    setMeta();
    return miss.length === 0;
  }
  async function generate() {
    if (!updateGraph()) return;
    const id = ++genId, s = still(P.subject);
    await s.ready;
    if (id !== genId || !updateGraph()) return;
    // cover-fit the still into the preview canvas, then denoise towards it
    const iw = s.im.naturalWidth || s.w, ih = s.im.naturalHeight || s.h, k = Math.max(W / iw, H / ih);
    offctx.drawImage(s.im, (W - iw * k) / 2, (H - ih * k) / 2, iw * k, ih * k);
    target = offctx.getImageData(0, 0, W, H).data;
    outVid.pause(); shot.classList.remove('is-img', 'is-vid');
    comet(WIRES[0]); comet(WIRES[3], 50); comet(WIRES[1], 100); comet(WIRES[2], 400); wiresSvg.classList.add('is-running');
    nodes.sample.el.classList.add('is-live'); nodes.frame.el.classList.add('is-rendering'); amb.classList.add('is-dim');
    run = { start: performance.now() + (reduce ? 0 : 300), dur: reduce ? 0 : (vidMode() ? 2200 : 1300), last: -1, n: vidMode() ? 24 : P.steps };
  }
  // Until the visitor touches the hero, the graph plays itself: prompt, image, then the same scene through
  // LTX 2.3 as video, then the next scene. Any click, drag or key in the hero hands it over.
  let auto = !reduce, autoT = 0;
  const stopAuto = () => { if (!auto) return; auto = false; clearTimeout(autoT); stage.classList.remove('is-auto'); };
  const pick = (attr, v) => $$('[data-' + attr + ']').forEach(x => x.setAttribute('aria-pressed', String(x.dataset[attr] === v)));
  const heroIn = () => !M.stage || (M.stage.top + M.stage.h > scrollY && M.stage.top < scrollY + innerHeight);
  const heroSeen = () => heroIn() && !document.hidden;
  function director() {
    if (!auto) return;
    if (!heroSeen() || run) { autoT = setTimeout(director, 900); return; }
    if (!vidMode()) { P.mode = 'video'; pick('model', 'video'); applyMode(); generate(); return; }
    const nk = SKEYS[(SKEYS.indexOf(P.subject) + 1) % SKEYS.length];
    P.subject = nk; P.mode = 'image'; pick('subject', nk); pick('model', 'image');
    typePrompt(); applyMode(); autoT = setTimeout(() => { if (auto) generate(); }, 1500);
  }
  if (auto) stage.classList.add('is-auto');
  stage.addEventListener('pointerdown', e => { if (e.pointerType !== 'touch') stopAuto(); }, true);
  stage.addEventListener('click', stopAuto, true);
  stage.addEventListener('keydown', stopAuto, true);
  const bgv = $('#bgv'), bgI = $$('img', bgv), bgV = $('video', bgv);
  let bgOn = 0, bgK = 'desert';
  bgV.addEventListener('playing', () => bgV.classList.add('is-on'));
  // The background never stops: it plays the current scene's clip from the first frame of the page, and when
  // the scene changes it fades to the new still while the new clip loads, then back into motion.
  function bgScene(k) {
    const s = SCENES[k];
    if (k !== bgK) { bgK = k; bgOn ^= 1; bgI[bgOn].src = s.img; bgI.forEach((im, i) => im.classList.toggle('is-on', i === bgOn)); bgV.classList.remove('is-on'); bgV.src = s.vid; }
    if (!reduce && bgV.paused && heroIn()) { const p = bgV.play(); if (p) p.catch(() => {}); }
  }
  function finish() {
    const s = SCENES[P.subject];
    if (auto) { clearTimeout(autoT); autoT = setTimeout(director, vidMode() ? 6200 : 1600); }
    nodes.frame.el.classList.remove('is-rendering');
    if (vidMode() && !reduce) {
      if (!plays(outVid, s.vid)) outVid.src = s.vid;
      outVid.currentTime = 0;
      if (heroIn()) { const p = outVid.play(); if (p) p.catch(() => {}); }   // scrolled away: it starts when the hero is back
    }
    if (!outImg.src.endsWith(s.img)) outImg.src = s.img;
    shot.classList.add('is-img'); bgScene(P.subject);
    if (!reduce) out.animate([{ filter: 'brightness(1.35)' }, { filter: 'brightness(1)' }], { duration: 650, easing: 'cubic-bezier(.16,1,.3,1)' });
    nodes.frame.el.classList.add('is-live'); setTimeout(() => nodes.frame.el.classList.remove('is-live'), 500);
    if (userRan && noteKey === 'note_play' && desk.matches && !noteHero.classList.contains('gone')) {
      noteKey = 'note_drag'; noteHero.classList.remove('drawn');
      setTimeout(() => { noteText(); noteHero.classList.add('drawn'); }, reduce ? 0 : 700);
    }
    const f = nodes.frame; ripple(f.fx * gw + f.w / 2, f.fy * gh + f.h * .55);
  }
  function stepRun(now) {
    if (!run) return;
    const e = run.dur ? clamp((now - run.start) / run.dur) : 1;
    if (now < run.start) return;
    const s = Math.floor(e * run.n);
    if (s !== run.last) {
      run.last = s; paint(s / run.n);
      statusEl.textContent = e < 1 ? (vidMode() ? `${Math.round(e * 100)}%` : `${t('st_step')} ${s}/${run.n}`) : t('st_done');
      barEl.style.width = (s / run.n * 100) + '%';
    }
    if (e >= 1) { run = null; wiresSvg.classList.remove('is-running'); nodes.sample.el.classList.remove('is-live'); finish(); }
  }
  let genTimer = 0;
  const queue = () => { clearTimeout(genTimer); genTimer = setTimeout(generate, 90); };

  // controls
  const promptText = $('#promptText'); let typeTimer = 0;
  function typePrompt(instant) {
    const full = SCENES[P.subject].prompt; clearInterval(typeTimer);
    if (instant || reduce) { promptText.textContent = full; promptText.classList.remove('is-typing'); return; }
    let i = 0; promptText.textContent = ''; promptText.classList.add('is-typing');
    typeTimer = setInterval(() => { i += 4; promptText.textContent = full.slice(0, i); if (i >= full.length) { clearInterval(typeTimer); promptText.classList.remove('is-typing'); } }, 16);
  }
  const pillGroup = (attr, set) => $$(`[data-${attr}]`).forEach(b => b.addEventListener('click', () => {
    set(b.dataset[attr]); $$(`[data-${attr}]`).forEach(x => x.setAttribute('aria-pressed', String(x === b))); queue();
  }));
  let userRan = false;
  pillGroup('subject', v => { P.subject = v; userRan = true; typePrompt(); applyMode(); });
  pillGroup('model', v => { P.mode = v; userRan = true; applyMode(); });
  $('#run').addEventListener('click', () => { userRan = true; queue(); });
  const nextScene = () => { const b = $$('[data-subject]'); b[(SKEYS.indexOf(P.subject) + 1) % b.length].click(); };
  promptText.addEventListener('click', nextScene);
  promptText.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); nextScene(); } });

  // Pull a wire: grab an output to lay a new one, grab a connected end to lift it off its input.
  // Every output has exactly one input of its type, so the matching port lights up and pulls the wire in.
  const SNAP = 46;
  const ring = (p, col) => { if (!reduce) p.animate([{ boxShadow: `0 0 0 0 ${col}aa` }, { boxShadow: `0 0 0 16px ${col}00` }], { duration: 650, easing: 'cubic-bezier(.16,1,.3,1)' }); };
  function setWire(w, on) {
    if (w.on === on) return;
    w.on = on; w.g.style.display = on ? '' : 'none'; w.pm = null;
    if (on) { w.sag = -14; w.sv = 0; ring(w.b, TYPE[w.type]); ring(w.a, TYPE[w.type]); comet(w); }
    else if (!reduce) w.b.animate([{ translate: '0 -50%' }, { translate: '-4px -50%' }, { translate: '3px -50%' }, { translate: '0 -50%' }], { duration: 280 });
    wiresDirty = true;
    if (updateGraph() && on) queue();
  }
  function wireMove(e) {
    if (!wiring || e.pointerId !== wiring.id) return;
    const sr = stage.getBoundingClientRect();
    wiring.x = e.clientX - sr.left; wiring.y = e.clientY - sr.top;
    const [tx, ty] = portXY(wiring.target, sr), hot = Math.hypot(tx - wiring.x, ty - wiring.y) < SNAP;
    if (hot !== wiring.hot) { wiring.hot = hot; wiring.target.classList.toggle('is-hot', hot); }
    wiresDirty = true;
  }
  function wireEnd(e) {
    if (!wiring || e.pointerId !== wiring.id) return;
    const { w, hot, target } = wiring;
    target.classList.remove('is-target', 'is-hot'); stage.classList.remove('is-wiring');
    pend.g.style.display = 'none'; wiring = null;
    if (hot) setWire(w, true);
    wiresDirty = true;
  }
  $$('.port', stage).forEach(p => p.addEventListener('pointerdown', e => {
    const w = p.wire;
    if (!w || !desk.matches || e.button > 0) return;
    e.preventDefault(); e.stopPropagation();
    const anchor = w.on || p.classList.contains('out') ? w.a : w.b;
    if (w.on) setWire(w, false);
    wiring = { w, anchor, target: anchor === w.a ? w.b : w.a, id: e.pointerId, x: 0, y: 0, hot: false };
    pend.base.setAttribute('stroke', TYPE[w.type]); pend.flow.setAttribute('stroke', TYPE[w.type]); pend.g.style.display = '';
    wiring.target.classList.add('is-target'); stage.classList.add('is-wiring'); noteHero.classList.add('gone');
    wireMove(e);
  }));
  addEventListener('pointermove', wireMove); addEventListener('pointerup', wireEnd); addEventListener('pointercancel', wireEnd);

  // Dot field, built like Buzzy's hero: a 13 px grid of faint dots that part around the pointer on springs,
  // and a ring that runs out through them when a render lands.
  const grid = $('#grid'), gctx = grid.getContext('2d');
  const ptr = { tx: 0, ty: 0, on: false };
  const GAP = 13, R = 120;
  let gw = 0, gh = 0, gridDirty = true, sLeft = 0, sTop = 0, D = new Float32Array(0), ND = 0, gridLive = false;
  const ripples = [];
  function sizeGrid() {
    const r = stage.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
    gw = r.width; gh = r.height; sLeft = r.left + scrollX; sTop = r.top + scrollY;
    grid.width = gw * dpr; grid.height = gh * dpr; gctx.setTransform(dpr, 0, 0, dpr, 0, 0); gridDirty = true;
    for (const k in nodes) { nodes[k].w = nodes[k].el.offsetWidth; nodes[k].h = nodes[k].el.offsetHeight; }
    const cols = Math.ceil(gw / GAP), rows = Math.ceil(gh / GAP); ND = cols * rows; D = new Float32Array(ND * 6);
    for (let y = 0, i = 0; y < rows; y++) for (let x = 0; x < cols; x++, i += 6) { D[i] = x * GAP + GAP / 2; D[i + 1] = y * GAP + GAP / 2; }
    ambSize();
  }
  // the render lights the floor: two layers crossfade when a new scene lands, and the pool follows the Save node
  const amb = $('#amb'), ambL = $$('i', amb);
  let ambK = '', ambI = 0, ambTf = '', ambAx = 0, ambAy = 0;
  function ambScene(k) {
    amb.classList.remove('is-dim');
    if (k === ambK) return;
    ambK = k; ambI ^= 1;
    ambL[ambI].style.backgroundImage = `url(/media/amb/${SCENES[k].f}.png)`;
    ambL.forEach((l, i) => l.classList.toggle('is-on', i === ambI));
    amb.classList.add('is-on');
  }
  function ambSize() {
    const f = nodes.frame;
    amb.style.setProperty('--aw', Math.round(f.w * 2.2) + 'px'); amb.style.setProperty('--ah', Math.round(f.h * 2.2) + 'px');
    ambAx = f.el.offsetLeft + f.w / 2; ambAy = f.el.offsetTop + f.h / 2; ambTf = '';
  }
  function ambStep() {
    const f = nodes.frame, d = desk.matches;
    const x = d ? f.fx * gw + f.ox + f.w / 2 : ambAx, y = d ? f.fy * gh + f.oy + f.h / 2 : ambAy;
    const tf = `translate3d(${Math.round(x - f.w * 1.1)}px,${Math.round(y - f.h * 1.1)}px,0)`;
    if (tf !== ambTf) { ambTf = tf; amb.style.transform = tf; }
  }
  const gL = [NaN, NaN, NaN];
  function ripple(x, y) { if (!reduce) { ripples.push({ x, y, t: performance.now() }); gridLive = true; } }
  function stepGrid(steps, now) {
    if (reduce) return false;
    const a = lite.a < .004 ? 0 : lite.a;
    for (let r = ripples.length - 1; r >= 0; r--) if (now - ripples[r].t > 1800) ripples.splice(r, 1);
    if (!a && !ripples.length && !gridLive) return false;
    if (!steps || (!ripples.length && !gridLive && Math.abs(lite.x - gL[0]) < .05 && Math.abs(lite.y - gL[1]) < .05 && Math.abs(a - gL[2]) < .002)) return false;
    gL[0] = lite.x; gL[1] = lite.y; gL[2] = a;
    const lx = lite.x, ly = lite.y, R2 = R * R, rp = ripples.map(r => ({ x: r.x, y: r.y, rad: (now - r.t) * .75, f: 1 - (now - r.t) / 1800 }));
    let live = false;
    for (let k = 0; k < steps; k++) for (let i = 0; i < ND * 6; i += 6) {
      const x = D[i], y = D[i + 1];
      let tx = 0, ty = 0;
      if (a) {
        const dx = x - lx, dy = y - ly, d2 = dx * dx + dy * dy;
        if (d2 < R2) { const d = Math.sqrt(d2) || 1, f = 1 - d / R, p = f * f * R * .5 * a; tx = dx / d * p; ty = dy / d * p; }
      }
      for (const r of rp) {
        const dx = x - r.x, dy = y - r.y, d = Math.sqrt(dx * dx + dy * dy) || 1, w = Math.abs(d - r.rad);
        if (w < 46) { const p = (1 - w / 46) * 10 * r.f; tx += dx / d * p; ty += dy / d * p; }
      }
      let ox = D[i + 2], oy = D[i + 3], vx = D[i + 4], vy = D[i + 5];
      if (tx || ty || ox || oy || vx || vy) {
        vx = (vx + (tx - ox) * .14) * .76; vy = (vy + (ty - oy) * .14) * .76; ox += vx; oy += vy;
        if (Math.abs(vx) + Math.abs(vy) < .004 && Math.abs(ox - tx) + Math.abs(oy - ty) < .02) { ox = tx; oy = ty; vx = vy = 0; }
        else live = true;
        D[i + 2] = ox; D[i + 3] = oy; D[i + 4] = vx; D[i + 5] = vy;
      }
    }
    gridLive = live;
    return true;
  }
  function drawGrid() {
    gctx.clearRect(0, 0, gw, gh);
    const lo = new Path2D(), hi = new Path2D();
    for (let i = 0; i < ND * 6; i += 6) {
      const ox = D[i + 2], oy = D[i + 3], m = Math.abs(ox) + Math.abs(oy);
      (m > 3 ? hi : lo).rect(D[i] + ox - 1, D[i + 1] + oy - 1, 2, 2);
    }
    gctx.fillStyle = 'rgb(255 255 255 / .25)'; gctx.fill(lo);
    gctx.fillStyle = 'rgb(255 255 255 / .5)'; gctx.fill(hi);
  }

  const copyEl = $('.hero-copy'), LOWER = ['prompt', 'model', 'look', 'sample'];
  // Hero composition on desktop: the copy centred over the scene, the inputs down the left edge, the sampler under
  // the copy and the output on the right. Each node drops only below the lines of copy in its own columns, so the
  // output can rise beside the button while the title keeps its space; the stage grows if a short screen needs it.
  function layHero() {
    const Wd = stage.clientWidth, H0 = stage.clientHeight, compact = stage.classList.contains('is-compact');
    const W = k => nodes[k].el.offsetWidth, Hh = k => nodes[k].el.offsetHeight;
    const pad = Math.round(clamp(Wd * .035, 24, 56)), g = compact ? 16 : 26, noteH = noteHero.offsetHeight - 6;
    const ink = $$('h1 .line > span, .lede, .actions > *', copyEl).map(el => {
      let x = el.offsetLeft, y = el.offsetTop, p = el.offsetParent;
      while (p && p !== stage) { x += p.offsetLeft; y += p.offsetTop; p = p.offsetParent; }
      return { l: x, r: x + el.offsetWidth, t: y, b: y + el.offsetHeight };
    });
    const ct = Math.min(...ink.map(b => b.t));
    const below = (x0, x1, y0) => ink.reduce((y, b) => (b.r > x0 - 28 && b.l < x1 + 28 ? Math.max(y, b.b + g) : y), y0);
    const pos = {};
    let y = below(pad, pad + W('prompt'), Math.max(ct - 6, 12) + noteH);
    pos.prompt = [pad, y]; y += Hh('prompt') + g;
    pos.model = [pad + 22, y]; y += Hh('model') + g;
    pos.look = [pad, y];
    const leftB = y + Hh('look');
    const sx = Math.round(Math.max(pad + W('prompt') + 72, Wd / 2 - W('sample') / 2 - Wd * .08));
    pos.sample = [sx, below(sx, sx + W('sample'), 0) + 6];
    const fr = nodes.frame.el, ledeB = Math.max(...ink.slice(0, 3).map(b => b.b));
    const fw = Math.round(clamp(Wd - pad - (sx + W('sample')) - 72, 300, Math.min(620, Wd * .32)));
    fr.style.width = fw + 'px';
    const fx = Wd - pad - fw;
    pos.frame = [fx, below(fx, fx + fw, ledeB + g)];
    const B = Math.max(leftB, pos.sample[1] + Hh('sample'), pos.frame[1] + fr.offsetHeight);
    return { pos, need: B + (compact ? 20 : 36), H0, Wd, cl: pad, noteTop: pos.prompt[1] - noteH };
  }
  function fitHero() {
    if (!desk.matches) { stage.style.height = ''; stage.classList.remove('is-compact'); noteHero.style.top = noteHero.style.left = ''; nodes.frame.el.style.width = ''; return; }
    if (userMoved && Math.abs(movedAt - stage.clientWidth) < 80) return;
    userMoved = false;
    stage.style.height = ''; stage.classList.remove('is-compact');
    let L = layHero();
    if (L.need > L.H0) { stage.classList.add('is-compact'); L = layHero(); }
    const H = Math.max(L.H0, Math.ceil(L.need));
    if (H > L.H0) stage.style.height = H + 'px';
    for (const k in nodes) {
      const n = nodes[k], [x, y] = L.pos[k];
      n.fx = x / L.Wd; n.fy = y / H; n.el.style.setProperty('--fx', n.fx); n.el.style.setProperty('--fy', n.fy);
    }
    noteHero.style.top = Math.round(L.noteTop) + 'px'; noteHero.style.left = Math.round(L.cl - 8) + 'px';
  }
  stage.addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return;
    ptr.tx = e.clientX - sLeft + scrollX; ptr.ty = e.clientY - sTop + scrollY;
    if (lite.a < .02) { lite.x = ptr.tx; lite.y = ptr.ty; }
    ptr.on = true;
  });
  stage.addEventListener('pointerleave', () => { ptr.on = false; });

  /* ================= marquee ================= */
  const track = $('.marquee-track'), set0 = $('.mq-set');
  for (let i = 0; i < 3; i++) track.appendChild(set0.cloneNode(true));
  let mqX = 0, mqW = 0, mqDir = -1;

  /* ================= untangle ================= */
  // A ComfyUI-style default graph (twelve nodes, two reroutes, one missing LoRA) folds into the four FramesUI nodes
  // of the hero, and the Save image node develops the real desert render. Layout lives on a fixed design canvas.
  const U = $('#how'), ufit = $('#ufit'), ucv = $('#ucv'), uwires = $('#uwires'), unodes = $('#unodes'), ucount = $('#ucount'), uA = $('.u-a'), uB = $('.u-b');
  // wire colours by data type, as the app's Workflow editor draws them (src/renderer/flow/FlowEditor.tsx)
  const UTY = { model: TYPE.model, clip: '#f2d45a', vae: '#ef6f6c', cond: TYPE.cond, latent: TYPE.latent, image: TYPE.image, int: '#b9c3d6' };
  const UN = [
    { l: 'Load Checkpoint', o: [['MODEL', 'model'], ['CLIP', 'clip'], ['VAE', 'vae']], m: [30, 40], mm: [8, 10], keep: 'model' },
    { l: 'LoRA Loader', i: [['model', 'model'], ['clip', 'clip']], o: [['MODEL', 'model'], ['CLIP', 'clip']], m: [250, 12], mm: [254, 0], to: 0, err: 1 },
    { l: 'CLIP Text Encode (+)', i: [['clip', 'clip']], o: [['CONDITIONING', 'cond']], m: [560, 150], mm: [230, 150], keep: 'prompt' },
    { l: 'CLIP Text Encode (−)', i: [['clip', 'clip']], o: [['CONDITIONING', 'cond']], m: [250, 300], mm: [0, 212], to: 2 },
    { l: 'Empty Latent Image', o: [['LATENT', 'latent']], m: [20, 440], mm: [10, 650], to: 8 },
    { l: 'Primitive', o: [['INT', 'int']], m: [60, 230], mm: [240, 300], to: 8 },
    { rr: 'clip', m: [480, 40], mm: [190, 120], to: 2 },
    { rr: 'latent', m: [700, 440], mm: [200, 600], to: 8 },
    { l: 'KSampler', i: [['model', 'model'], ['positive', 'cond'], ['negative', 'cond'], ['latent_image', 'latent'], ['seed', 'int']], o: [['LATENT', 'latent']], m: [780, 170], mm: [10, 330], keep: 'sample' },
    { l: 'VAE Loader', o: [['VAE', 'vae']], m: [450, 470], mm: [250, 420], to: 11 },
    { l: 'VAE Decode', i: [['samples', 'latent'], ['vae', 'vae']], o: [['IMAGE', 'image']], m: [1000, 380], mm: [250, 630], to: 11 },
    { l: 'Save Image', i: [['images', 'image']], m: [1010, 60], mm: [10, 520], keep: 'frame' }
  ];
  // tangled wires: [from node, out row, to node, in row]
  const UE = [[0, 0, 1, 0], [0, 1, 1, 1], [1, 0, 8, 0], [1, 1, 6, 0], [6, 0, 2, 0], [6, 0, 3, 0], [2, 0, 8, 1], [3, 0, 8, 2], [4, 0, 7, 0], [7, 0, 8, 3], [5, 0, 8, 4], [8, 0, 10, 0], [9, 0, 10, 1], [10, 0, 11, 0]];
  // the FramesUI graph: [from, port, to, port, type]; ports per node are [kind, y fraction side by side, x fraction stacked]
  const UC = [[2, 0, 8, 0, 'cond'], [0, 0, 8, 1, 'model'], [8, 2, 11, 0, 'image']];
  const UB = { prompt: [['o', .5, .5]], model: [['o', .5, .5]], sample: [['i', .45, .3], ['i', .74, .7], ['o', .5, .5]], frame: [['i', .5, .5]] };
  const UBW = { h: { prompt: [236, 114], model: [212, 82], sample: [232, 110], frame: [360] }, v: { prompt: [200, 114], model: [200, 82], sample: [232, 110], frame: [400] } };
  const UCL = { h: { prompt: [70, 96], model: [94, 330], sample: [430, 230], frame: [780, 150] }, v: { prompt: [10, 10], model: [220, 30], sample: [99, 210], frame: [15, 420] } };
  const port = c => `<i class="un-p" style="color:${UTY[c]}"></i>`;
  const UBH = {
    prompt: `<div class="un-b"><div class="un-h"><span data-k="h_prompt"></span></div><div class="un-bd"><p class="well"><span class="un-txt">${SCENES.desert.prompt}</span></p></div></div>${port('cond')}`,
    model: `<div class="un-b"><div class="un-h"><span data-k="h_model"></span></div><div class="un-bd"><p class="well">Z-Image Turbo Int8</p></div></div>${port('model')}`,
    sample: `<div class="un-b"><div class="un-h"><span data-k="h_sample"></span><em class="un-go"><svg viewBox="0 0 10 10" aria-hidden="true"><path d="M2 1l7 4-7 4z" fill="currentColor"/></svg><span data-k="f_run"></span></em></div><div class="un-bd"><div class="un-row"><span data-k="f_steps"></span><b class="un-bar"><i></i></b><span class="un-st">0/8</span></div><div class="un-row"><span data-k="f_seed"></span><span class="well">7</span></div></div></div>${port('cond')}${port('model')}${port('image')}`,
    frame: `<div class="un-b"><div class="un-h"><i class="od"></i><span data-k="h_frame"></span></div><div class="un-img"><img src="/media/deserto.jpg" alt="" width="1536" height="864" loading="lazy" decoding="async"></div><p class="un-foot">1536 × 864 · Z-Image Turbo · seed 7</p></div>${port('image')}`
  };
  const rows = (arr, cls) => `<ul class="${cls}">${(arr || []).map(([lab, ty]) => `<li><i style="color:${UTY[ty]}"></i><span>${lab}</span></li>`).join('')}</ul>`;
  UN.forEach(n => {
    const el = document.createElement('div');
    el.className = 'un' + (n.rr ? ' is-rr' : '') + (n.keep ? ' is-keep' : '');
    const a = n.rr ? `<div class="un-a"><i style="color:${UTY[n.rr]}"></i><i style="color:${UTY[n.rr]}"></i></div>`
                   : `<div class="un-a"><div class="un-h"><span>${n.l}</span>${n.err ? '<em class="un-err"></em>' : ''}</div><div class="un-io">${rows(n.i, 'in')}${rows(n.o, 'out')}</div></div>`;
    el.innerHTML = a + (n.keep ? UBH[n.keep] : '');
    unodes.appendChild(el);
    n.el = el; n.a = el.firstElementChild; n.s = 1; n.ox = n.oy = 0;
    n.aw = n.rr ? 56 : 168; n.ah = n.rr ? 24 : 42 + Math.max((n.i || []).length, (n.o || []).length, 1) * 20;
    el.style.width = n.aw + 'px'; el.style.height = n.ah + 'px';
    if (n.keep) { n.b = $('.un-b', el); n.bp = $$('.un-p', el); }
    if (n.err) n.te = $('.un-err', el);
  });
  const uSamp = UN[8], uFrame = UN[11], uBar = $('.un-bar', uSamp.el), uSt = $('.un-st', uSamp.el), uImg = $('img', uFrame.el);
  const gE = mk('g', {}, uwires), gC = mk('g', {}, uwires);
  UE.forEach(e => { const n = UN[e[0]]; e.el = mk('path', { class: 'u-edge', stroke: UTY[n.rr || n.o[e[1]][1]] }, gE); });
  UC.forEach(e => {
    e.el = mk('path', { class: 'u-clean', stroke: UTY[e[4]] }, gC);
    e.fl = mk('path', { class: 'u-flow' }, gC);
    e.cm = mk('path', { class: 'u-comet', stroke: UTY[e[4]], pathLength: 100, style: `color:${UTY[e[4]]}` }, gC);
  });
  let uVert = false, uL = 'h', uLast = -1, uDone = false, uLive = false;
  const uBS = key => { const [w, h] = UBW[uL][key]; return [w, key === 'frame' ? 70 + (w - 20) * 9 / 16 : h]; };
  function uLayout() {
    uVert = innerWidth < 800; uL = uVert ? 'v' : 'h';
    const VW = uVert ? 430 : 1200, VH = uVert ? 720 : 560;
    ucv.style.width = VW + 'px'; ucv.style.height = VH + 'px';
    uwires.setAttribute('viewBox', `0 0 ${VW} ${VH}`);
    const W = ufit.clientWidth, H = ufit.clientHeight, k = Math.max(.3, Math.min(W / VW, H / VH, 1.3));
    ucv.style.transform = `translate(${((W - VW * k) / 2).toFixed(1)}px,${((H - VH * k) / 2).toFixed(1)}px) scale(${k.toFixed(4)})`;
    UN.forEach(n => {
      n.mp = uVert ? n.mm : n.m;
      if (n.keep) n.bp.forEach((e, j) => {
        const [kind, fh, fv] = UB[n.keep][j];
        e.style.left = (uVert ? fv * 100 : kind === 'o' ? 100 : 0) + '%';
        e.style.top = (uVert ? (kind === 'o' ? 100 : 0) : fh * 100) + '%';
      });
    });
    uLast = -1;
  }
  function uText() {
    $$('[data-k]', ucv).forEach(e => { e.textContent = t(e.dataset.k); });
    UN.forEach(n => { if (n.te) n.te.textContent = '! ' + t('u_missing'); });
    uLast = -1;
  }
  langHooks.push(uText);
  const f1u = v => v.toFixed(1);
  // tangled wires always leave sideways, the way ComfyUI draws them, so the ones running backwards loop
  const hCurve = ([x1, y1], [x2, y2]) => { const k = Math.max(40, Math.abs(x2 - x1) * .5); return `M${f1u(x1)} ${f1u(y1)}C${f1u(x1 + k)} ${f1u(y1)},${f1u(x2 - k)} ${f1u(y2)},${f1u(x2)} ${f1u(y2)}`; };
  const vCurve = ([x1, y1], [x2, y2]) => { const k = Math.max(30, Math.abs(y2 - y1) * .5); return `M${f1u(x1)} ${f1u(y1)}C${f1u(x1)} ${f1u(y1 + k)},${f1u(x2)} ${f1u(y2 - k)},${f1u(x2)} ${f1u(y2)}`; };
  const aPort = (n, kind, r) => [n.x + (kind === 'o' ? n.w - 10 * n.s : 10 * n.s), n.y + (n.rr ? 12 : 46 + r * 20) * n.s];
  const bPort = (n, j) => {
    const [kind, fh, fv] = UB[n.keep][j];
    return uVert ? [n.x + n.w * fv, n.y + (kind === 'o' ? n.h : 0)] : [n.x + (kind === 'o' ? n.w : 0), n.y + n.h * fh];
  };
  const uU = p => clamp((p - .18) / .6);   // scroll share to untangle progress: a little dwell on the tangle and on the clean graph
  function uRender(p) {
    if (Math.abs(p - uLast) < .0005) return; uLast = p;
    const u = uU(p), cl = UCL[uL];
    UN.forEach((n, i) => {
      const ui = smooth(clamp(u * 1.35 - i * .03));
      if (n.keep) {
        const k = smooth(clamp((ui - .55) / .4)), [bw, bh] = uBS(n.keep), c = cl[n.keep];
        n.w = lerp(n.aw, bw, k); n.h = lerp(n.ah, bh, k);
        n.x = lerp(n.mp[0], c[0], ui) + n.ox * (1 - ui); n.y = lerp(n.mp[1], c[1], ui) + n.oy * (1 - ui);
        n.el.style.width = f1u(n.w) + 'px'; n.el.style.height = f1u(n.h) + 'px';
        n.a.style.opacity = 1 - clamp(k * 2); n.b.style.opacity = clamp(k * 2 - 1);
        n.bp.forEach(e => { e.style.opacity = k; });
        n.el.style.transform = `translate(${f1u(n.x)}px,${f1u(n.y)}px)`;
      } else {
        const tg = UN[n.to], [bw, bh] = uBS(tg.keep), c = cl[tg.keep];
        n.s = lerp(1, .5, ui); n.w = n.aw * n.s; n.h = n.ah * n.s;
        n.x = lerp(n.mp[0], c[0] + (bw - n.w) / 2, ui) + n.ox * (1 - ui); n.y = lerp(n.mp[1], c[1] + (bh - n.h) / 2, ui) + n.oy * (1 - ui);
        n.el.style.opacity = 1 - smooth(clamp((ui - .3) / .5));
        n.el.style.transform = `translate(${f1u(n.x)}px,${f1u(n.y)}px) scale(${n.s.toFixed(3)})`;
      }
      if (n.err) { n.el.classList.toggle('is-err', ui < .3); n.te.style.opacity = 1 - clamp(ui / .3); }
    });
    const eo = 1 - smooth(clamp((u - .3) / .5)), co = smooth(clamp((u - .7) / .3));
    gE.style.opacity = (eo * .8).toFixed(3);
    if (eo > 0) UE.forEach(e => e.el.setAttribute('d', hCurve(aPort(UN[e[0]], 'o', e[1]), e.pull || aPort(UN[e[2]], 'i', e[3]))));
    gC.style.opacity = co.toFixed(3);
    if (co > 0) UC.forEach(e => {
      const d = (uVert ? vCurve : hCurve)(bPort(UN[e[0]], e[1]), bPort(UN[e[2]], e[3]));
      e.el.setAttribute('d', d); e.fl.setAttribute('d', d); e.cm.setAttribute('d', d);
    });
    // the sampler runs its eight steps, then the frame develops
    let run = smooth(clamp((u - .7) / .2)), dev = smooth(clamp((u - .84) / .16));
    if (uRe && u >= .995) { const e = performance.now() - uRe; run = clamp(e / 1400); dev = smooth(clamp((e - 1150) / 900)); }
    uvid.style.opacity = (.32 + co * .33).toFixed(3);
    uBar.style.setProperty('--b', run.toFixed(3));
    uSt.textContent = Math.round(run * 8) + '/8';
    uImg.style.filter = dev >= 1 ? '' : `blur(${f1u((1 - dev) * 16)}px) brightness(${(.45 + dev * .55).toFixed(3)})`;
    uImg.style.opacity = (.3 + dev * .7).toFixed(3);
    const clean = u >= .995;
    if (clean !== uLive) { uLive = clean; uFrame.el.classList.toggle('is-live', clean); }
    uwires.classList.toggle('is-clean', clean);
    if (clean && !uDone && !reduce) UC.forEach((e, i) => e.cm.animate([{ strokeDashoffset: 10 }, { strokeDashoffset: -100 }], { duration: 900, delay: i === 2 ? 420 : 0, easing: 'cubic-bezier(.4,0,.2,1)' }));
    if (clean) uDone = true; else if (u < .9) uDone = false;
    ucount.textContent = Math.round(lerp(12, 4, smooth(clamp((u - .2) / .7))));
    const sw = smooth(clamp((u - .5) / .25));
    uA.style.opacity = 1 - clamp(sw * 2); uB.style.opacity = clamp(sw * 2 - 1);   // one headline leaves before the other lands
    uA.style.transform = `translateY(${-sw * 14}px)`; uB.style.transform = `translateY(${(1 - sw) * 14}px)`;
    uA.style.pointerEvents = sw > .5 ? 'none' : ''; uA.setAttribute('aria-hidden', sw > .5); uB.setAttribute('aria-hidden', sw <= .5);
  }

  /* the graph is being used: a cursor works the tangle the way a ComfyUI session goes (drag a node, pull a wire
     loose and plug it back, run into the missing LoRA), then, once it is four nodes, picks the next scene and runs
     it. The clip of the current scene plays behind, soft. None of it runs with reduced motion. */
  const ughost = $('#ughost'), uring = $('#uring'), uspot = $('#uspot'), utoast = $('#utoast'), uvid = $('.u-vid');
  const uTxt = $('.un-txt', UN[2].el), uFoot = $('.un-foot', uFrame.el), uSeedW = $('.un-row .well', uSamp.el), UPI = 10;
  let gMode = null, gQ = [], gS = null, gP = [600, 600], gType = null, uRe = 0, uScene = 'desert', uSeen = false;
  const eio = x => x < .5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2;
  const uAt = (i, fx, fy) => () => { const n = UN[i]; return [n.x + n.w * fx, n.y + n.h * fy]; };
  const uHd = (i, fx) => () => { const n = UN[i]; return [n.x + n.w * fx, n.y + 15 * n.s]; };
  const uSeedP = () => aPort(UN[8], 'i', 4), uGo = () => { const n = UN[8]; return [n.x + n.w - 30, n.y + 15]; };
  const TANGLE = () => [
    { to: uHd(0, .42), d: 800, w: 150 },
    { down: 0 },
    { by: () => uVert ? [80, 36] : [60, 58], d: 1100, drag: 0 },
    { up: 1, w: 250 },
    { to: uSeedP, d: 950, w: 100 },
    { down: 'wire' },
    { by: () => [-150, 84], d: 750, drag: 'wire' },
    { by: () => [76, -128], d: 650, drag: 'wire' },
    { to: uSeedP, d: 520, drag: 'wire' },
    { up: 1, w: 350 },
    { to: uHd(1, .8), d: 950, w: 100 },
    { click: () => uToast(true), w: 2600 },
    { fn: () => uToast(false), to: uHd(0, .42), d: 1000 },
    { down: 0 },
    { by: () => [-UN[0].ox, -UN[0].oy], d: 1000, drag: 0 },
    { up: 1, w: 1100 }
  ];
  const CLEAN = () => [
    { to: uAt(2, .55, .72), d: 1100, w: 150 },
    { click: uNext, w: 1000 },
    { to: uGo, d: 950, w: 120 },
    { click: uRun, w: 4300 }
  ];
  function uRing(s) {
    uring.style.transform = `translate(${f1u(gP[0])}px,${f1u(gP[1])}px)`;
    uring.animate([{ scale: .2, opacity: .9 }, { scale: s * 1.5, opacity: 0 }], { duration: 520, easing: 'cubic-bezier(.2,.7,.3,1)' });
  }
  function uToast(on) {
    if (on) {
      const n = UN[1];
      utoast.style.transform = `translate(${f1u(Math.min(n.x + 24, (uVert ? 430 : 1200) - 272))}px,${f1u(n.y + n.ah + 12)}px)`;
      n.el.animate([{ translate: '0 0' }, { translate: '-5px 0' }, { translate: '5px 0' }, { translate: '-3px 0' }, { translate: '0 0' }], { duration: 380 });
    }
    utoast.classList.toggle('is-on', on);
  }
  function uLetGo() { ughost.classList.remove('is-down'); UE[UPI].pull = null; UN.forEach(n => n.el.classList.remove('is-grab')); }
  function uNext() { uScene = SKEYS[(SKEYS.indexOf(uScene) + 1) % SKEYS.length]; gType = { t0: performance.now(), s: SCENES[uScene].prompt }; }
  function uVid() {
    const s = SCENES[uScene], src = s.vid;
    if (uvid.getAttribute('src') !== src) { uvid.poster = s.img; uvid.src = src; }
    if (uSeen && !reduce) { const pr = uvid.play(); if (pr) pr.catch(() => {}); }
  }
  function uRun() {
    const s = SCENES[uScene];
    uRe = performance.now(); gType = null; uTxt.textContent = s.prompt;
    uImg.src = s.img; uFoot.textContent = `${s.dim} · Z-Image Turbo · seed ${s.seed}`; uSeedW.textContent = s.seed;
    uFrame.el.classList.remove('is-live'); uSamp.el.classList.add('is-live');
    UC.forEach((e, i) => e.cm.animate([{ strokeDashoffset: 10 }, { strokeDashoffset: -100 }], { duration: 900, delay: i === 2 ? 1300 : 0, easing: 'cubic-bezier(.4,0,.2,1)' }));
    setTimeout(() => { uSamp.el.classList.remove('is-live'); if (gMode === 'clean') uFrame.el.classList.add('is-live'); uVid(); }, 2100);
  }
  function uStep(now) {
    gS = gQ.shift();
    if (!gS) { gQ = (gMode === 'tangle' ? TANGLE : CLEAN)(); gS = gQ.shift(); }
    gS.t0 = now; gS.from = gP.slice();
    if (gS.fn) gS.fn();
    const b = gS.by && gS.by();
    gS.dest = gS.to ? gS.to() : b ? [gP[0] + b[0], gP[1] + b[1]] : gP.slice();
    if (typeof gS.drag === 'number') gS.o0 = [UN[gS.drag].ox, UN[gS.drag].oy];
    if ('down' in gS) { ughost.classList.add('is-down'); if (gS.down === 'wire') UE[UPI].pull = gP.slice(); else UN[gS.down].el.classList.add('is-grab'); uRing(.6); }
    if (gS.up) uLetGo();
    if (gS.click) { ughost.classList.add('is-down'); setTimeout(() => ughost.classList.remove('is-down'), 150); uRing(1); gS.click(); }
    gS.w = gS.w ?? ('down' in gS ? 160 : 0);
  }
  function uGhost(now, p, visible) {
    if (visible !== uSeen) { uSeen = visible; if (!visible) uvid.pause(); else uVid(); }
    const u = uU(p), mode = !visible || reduce ? null : u < .04 ? 'tangle' : u >= .995 ? 'clean' : null;
    if (mode !== gMode) {
      gMode = mode; gQ = []; gS = null; uToast(false); uLetGo();
      ughost.classList.toggle('is-on', !!mode); uspot.classList.toggle('is-on', !!mode);
      if (mode) { const n = UN[mode === 'tangle' ? 8 : 11]; gP = [n.x + n.w * .5, n.y + n.h + 70]; }   // walks in from under the graph
    }
    if (gType) { const k = Math.min(gType.s.length, Math.round((now - gType.t0) / 7)); uTxt.textContent = gType.s.slice(0, k); if (k >= gType.s.length) gType = null; }
    if (!mode) {   // scrolled away mid-gesture: the dragged node eases home
      UN.forEach(n => { if (n.ox || n.oy) { n.ox *= .86; n.oy *= .86; if (Math.abs(n.ox) + Math.abs(n.oy) < .4) n.ox = n.oy = 0; uLast = -1; } });
      return;
    }
    if (!gS) uStep(now);
    const e = now - gS.t0, d = gS.d || 0, k = d ? eio(clamp(e / d)) : 1;
    const [x0, y0] = gS.from, [x1, y1] = gS.dest, dx = x1 - x0, dy = y1 - y0, arc = Math.sin(Math.PI * k) * .1;
    gP = [x0 + dx * k - dy * arc, y0 + dy * k + dx * arc];
    if (typeof gS.drag === 'number') { const n = UN[gS.drag]; n.ox = gS.o0[0] + gP[0] - x0; n.oy = gS.o0[1] + gP[1] - y0; }
    else if (gS.drag === 'wire') UE[UPI].pull = gP.slice();
    if (e >= d + gS.w) uStep(now);
    const tf = `translate(${f1u(gP[0])}px,${f1u(gP[1])}px)`;
    ughost.style.transform = tf; uspot.style.transform = tf;
    uLast = -1;
  }

  /* ================= cinema stage ================= */
  // First, the orange car film (2026-12-27): 25 shots from Z-Image, FLUX.2 Klein, LTX 2.3 and PAN2, cut, retouched and
  // mixed outside the app; the only one with sound, 24 fps, 20 s. Then four LTX 2.3 clips made in FramesUI on 2026-12-17 (app repo: src/renderer/assets/vitrine/origem.json): a Z-Image
  // Turbo still (1344 × 768, 8 steps), image to video at 1280 × 704 for 5.8 s, upscaled 1.5× with SeedVR2, served at
  // 1600 × 880. Each opens on its first frame: the still sits, the motion prompt runs down the wire, the frame moves.
  const REEL = [
    { f: 'filme', film: true, get m() { return t('v_film'); } },
    { f: 'seda', m: 'Slow cinematic orbit around the model as a warm wind lifts her long burnt-orange silk gown in slow motion, the fabric ripples and flows, her hair blows softly, golden grass sways, backlight flickers through the fabric, elegant natural motion' },
    { f: 'medusa', m: 'The glowing jellyfish pulses gently and glides upward through the dark water, its long tentacles trailing and swaying gracefully, tiny particles drift, light rays shimmer, the camera slowly drifts along with it, calm and majestic' },
    { f: 'perfume', m: 'Slow macro push in toward the perfume bottle, golden droplets fall in slow motion and splash softly on the wet black stone, light refractions dance through the amber glass, luxury commercial, smooth' },
    { f: 'chuva', m: 'Heavy rain falls in slow motion, water runs down her face, she slowly lifts her eyes to look straight into the camera and blinks, neon bokeh shimmers behind her, very slow push in, subtle natural motion' }
  ];
  for (const r of REEL) { r.img = `/media/reel/${r.f}.jpg`; r.vid = clip(`/media/reel/${r.f}${small ? '-s' : ''}`); }
  // motion prompts for the wall's video tiles (silk and rain are the same clips as the reel)
  const MOTION = {
    desert: 'The astronaut walks steadily away from the camera toward the glowing portal, footsteps pressing into the sand, dust drifting in the wind, the portal light gently pulsing, slow cinematic dolly forward, smooth natural motion',
    silk: REEL[1].m,
    whale: 'The giant whale glides slowly forward through the clouds, its tail and fins moving gracefully, clouds drifting, birds flying, sunlight rays shifting, slow aerial camera move, majestic',
    rain: REEL[4].m
  };
  const cine = $('#cine'), cAmb = $('.cine-amb', cine), cStill = $('.cine-still', cine), cVid = $('.cine-vid', cine), cTc = $('.cine-tc', cine), cDim = $('.cine-dim', cine), cPrompt = $('.cine-prompt', cine), cPlay = $('.cine-play', cine), cSnd = $('.cine-snd', cine), cMade = $$('.cine-chip .mono', cine);
  const cReel = $$('.cine-reel button', cine), cBars = cReel.map(b => $('i', b));
  let cI = 0, cPhase = 'idle', cT0 = 0, cSeen = false, cFr = -1, cTyped = -1, cLang = lang;
  cVid.addEventListener('ended', () => cineGo((cI + 1) % REEL.length));
  cVid.addEventListener('playing', () => {
    cine.classList.add('is-live'); cPhase = 'play';
    cDim.textContent = `${cVid.videoWidth} × ${cVid.videoHeight} · ${REEL[cI].film ? 24 : 25} fps`;
    // warm the next cut, once, so it rolls at once
    const nx = REEL[(cI + 1) % REEL.length];
    if (!nx.warm && !thrifty) { nx.warm = true; new Image().src = nx.img; fetch(nx.vid).catch(() => {}); }
  });
  function cineGo(i, now = performance.now()) {
    cI = i; const s = REEL[i];
    cReel.forEach((b, n) => { b.setAttribute('aria-pressed', n === i); cBars[n].style.transform = 'scaleX(' + (n < i ? 1 : 0) + ')'; });
    cine.classList.remove('is-live', 'is-run', 'is-cut', 'is-clean'); void cStill.offsetWidth;
    cStill.src = s.img; cAmb.src = s.img; cine.classList.add('is-cut');
    cVid.pause(); cSound(false); cSnd.hidden = !s.film; cine.classList.toggle('is-film', !!s.film);
    cMade.forEach(e => { e.hidden = ('film' in e.dataset) !== !!s.film; });
    cVid.preload = 'auto'; cVid.src = s.vid;
    cPrompt.textContent = ''; cTyped = -1; cFr = -1; cTc.textContent = 'F 0000';
    cPhase = reduce ? 'wait' : 'still'; cT0 = now;
    cPlay.hidden = !reduce;
  }
  // the film always opens silent; asking for the sound starts it over, so the quiet before the engine is heard too
  function cSound(on) { cVid.muted = !on; cSnd.setAttribute('aria-pressed', on); }
  cSnd.addEventListener('click', () => {
    const on = cVid.muted; cSound(on); if (!on) return;
    cVid.currentTime = 0;
    if (cPhase !== 'play') { cPlay.hidden = true; cPhase = 'start'; cT0 = performance.now(); cine.classList.add('is-run'); }
    cinePlay();
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) cVid.pause(); });
  function cinePlay() { const p = cVid.play(); if (p) p.catch(() => { cPhase = 'wait'; cPlay.hidden = false; }); }
  cReel.forEach((b, n) => b.addEventListener('click', () => cineGo(n)));
  cPlay.addEventListener('click', () => { cPlay.hidden = true; cPhase = 'run'; cT0 = performance.now() - 1e4; });
  function stepCine(now, visible) {
    if (visible !== cSeen) {
      cSeen = visible;
      if (!visible) cVid.pause();
      else if (cPhase === 'idle') cineGo(0, now);
      else if (cPhase === 'play' && cVid.paused && !cVid.ended) cinePlay();
    }
    if (!visible) return;
    const tt = now - cT0, m = REEL[cI].m;
    if (cLang !== lang) { cLang = lang; if (cTyped >= 0) cTyped = 0; }
    // every clip rolls the moment it is cut to; the motion prompt types itself over the moving frame
    if (cPhase === 'still') { cPhase = 'start'; cT0 = now; cine.classList.add('is-run'); cinePlay(); }
    else if ((cPhase === 'start' || cPhase === 'play') && cTyped < m.length) {
      const n = Math.min(m.length, Math.floor(tt / 1500 * m.length));
      if (n !== cTyped) { cTyped = n; cPrompt.textContent = m.slice(0, n); }
    }
    else if (cPhase === 'run') {
      const n = Math.min(m.length, Math.floor(tt / 1500 * m.length));
      if (n !== cTyped) { cTyped = n; cPrompt.textContent = m.slice(0, n); }
      if (tt > 1700) { cPhase = 'start'; cPrompt.textContent = m; cine.classList.add('is-run'); cinePlay(); }
    }
    if (cPhase === 'play') {
      const d = cVid.duration || 5.8, ct = cVid.currentTime, fr = Math.floor(ct * (REEL[cI].film ? 24 : 25));
      // once it is read, the caption leaves the film alone: its title sits where the words were
      cine.classList.toggle('is-clean', !!REEL[cI].film && ct > 6);
      if (fr !== cFr) { cFr = fr; cTc.textContent = 'F ' + String(fr).padStart(4, '0'); cBars[cI].style.transform = 'scaleX(' + (ct / d).toFixed(4) + ')'; }
    }
  }

  /* ================= made in FramesUI: the wall ================= */
  // Real outputs from the FramesUI engine, read from the PNGs' own workflow metadata (prompt, model, steps, size).
  // ref: the pictures the model was given. The people are FramesUI renders too: the portrait is the app's
  // "Portrait photo" style card (Z-Image, seed 2004) and the chef is the woman from the rain scene.
  const MADE = [
    [
      { f: 'neon', w: 1152, h: 896, k: 't2i', m: 'Krea 2 Turbo · 8', p: 'a lone figure in a long coat on a wet neon street at night, cinematic still, dramatic lighting, shallow depth of field, film grain' },
      { v: 'desert' },
      { f: 'pescador', w: 1216, h: 832, k: 'ref', m: 'FLUX.2 Klein 4B · 4', ref: ['retrato', 'ilustracao'], p: 'Image 1 shows a person. Show this exact same person, with the same face, age, skin texture, hair, facial hair and eyes. The person fishing on a small boat on a lake. Render it in the same style as image 2.' },
      { f: 'gato', w: 1344, h: 768, k: 't2i', m: 'Krea 2 Turbo · 8', p: 'an orange cat sleeping on a window with rain, soft afternoon light' },
      { f: 'astronauta', w: 832, h: 1216, k: 'ref', m: 'FLUX.2 Klein 4B · 4', ref: ['retrato'], p: 'A portrait of this person as an astronaut inside a spaceship, soft window light. Keep the identity of the person from image 1.' },
      { v: 'whale' },
      { f: 'raposa-rua', w: 1216, h: 832, k: 'style', m: 'FLUX.2 Klein 4B · 4', ref: ['cinematico'], p: 'A fox crossing a quiet road. Render it in the same style as image 1: the same color palette, lighting, time of day, weather, mood and technique.' },
      { f: 'cabana', w: 1344, h: 768, k: 't2i', m: 'Juggernaut XL · 25', p: 'a small wooden cabin by a mountain lake at dawn, mist, landscape photo' },
      { f: 'relogio', w: 1024, h: 1024, k: 'ref', m: 'FLUX.2 Klein 4B · 4', ref: ['produto'], p: 'The product on a marble table in a bright kitchen, advertising photo. The product is exactly the product from image 1, with the same shape, colors and label.' }
    ],
    [
      { f: 'retrato', w: 896, h: 1152, k: 't2i', m: 'Z-Image Turbo · 8', p: 'close-up portrait of an elderly fisherman with a weathered face and a grey beard, wool cap, soft side window light, 85mm portrait photography, detailed skin texture, dark background' },
      { f: 'paris', w: 1216, h: 832, k: 'ref', m: 'FLUX.2 Klein 4B · 4', ref: ['retrato'], p: 'The person sitting in a cafe in Paris, reading a newspaper, morning light, photo. Keep the identity of the person from image 1.' },
      { v: 'silk' },
      { f: 'farol', w: 1344, h: 768, k: 't2i', m: 'Z-Image Turbo · 8', p: 'a lighthouse on a cliff at sunset, crashing waves, cinematic photo' },
      { f: 'chef', w: 832, h: 1216, k: 'ref', m: 'FLUX.2 Klein 4B · 4', ref: ['chuva'], p: 'Image 1 shows a person. Show this exact same person, with the same face, age, skin texture, hair and eyes. The woman as a chef in a busy restaurant kitchen, photo.' },
      { f: 'farol-ilustra', w: 1216, h: 832, k: 'style', m: 'FLUX.2 Klein 4B · 4', ref: ['ilustracao'], p: 'A lighthouse on a cliff above the sea. Render it in the same style as image 1.' },
      { v: 'rain' },
      { f: 'raposa-neve', w: 1344, h: 768, k: 't2i', m: 'Z-Image Turbo · 8', p: 'a red fox sitting in fresh snow, soft morning light, wildlife photo' },
      { f: 'cafe', w: 1344, h: 768, k: 't2i', m: 'Krea 2 Turbo · 8', p: 'a cup of coffee on a wooden table, steam rising, product photo' }
    ]
  ];
  const madeSec = $('#made'), madeRows = $('#madeRows'), madeBtn = $('.made-pause', madeSec);
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const ROWS = MADE.map((items, r) => {
    const row = document.createElement('div'); row.className = 'made-row'; madeRows.appendChild(row);
    const tiles = items.map((it, i) => {
      const fig = document.createElement('figure'); fig.className = 'tile'; fig.tabIndex = 0;
      fig.style.setProperty('--d', (-((i * 3.7 + r * 5) % 16)).toFixed(1) + 's');
      let media, ar, cap;
      if (it.v) {
        const s = SCENES[it.v]; ar = 1280 / 704;
        media = '<video muted loop playsinline preload="none" poster="' + s.img + '" data-src="' + s.vid + '"></video>';
        cap = { k: 'i2v', m: `Z-Image Turbo → LTX 2.3 · ${s.dur} s`, p: MOTION[it.v], dim: '1280 × 704' };
      } else {
        ar = it.w / it.h;
        media = '<img src="/media/made/' + it.f + '.webp" alt="" loading="lazy" decoding="async" width="' + Math.round(560 * ar) + '" height="560">';
        cap = { k: it.k, m: it.m, p: it.p, ref: it.ref, dim: it.w + ' × ' + it.h };
      }
      const refs = cap.ref ? '<span class="tile-refs">' + cap.ref.map(n => '<img src="/media/made/ref/' + n + '.webp" alt="" width="96" height="120" loading="lazy">').join('') + '</span>' : '';
      const steps = /· \d+$/.test(cap.m) ? ' <span data-k="w_steps"></span>' : '';
      fig.innerHTML = '<div class="tile-media">' + media + '</div><figcaption><span class="tile-k" data-k="mk_' + cap.k + '"></span><p>' + esc(cap.p) + '</p><span class="tile-m mono">' + refs + '<span>' + esc(cap.m) + steps + ' · ' + cap.dim + '</span></span></figcaption>';
      return { fig, ar, x: 0, w: 0, shown: true, vid: $('video', fig) };
    });
    tiles.forEach(T => row.appendChild(T.fig));
    return { row, tiles, s: 0, v: r ? 24 : -24, k: 1, hover: false, total: 0 };
  });
  const madeText = () => $$('[data-k]', madeRows).forEach(e => { e.textContent = t(e.dataset.k); });
  let madeOn = false, madePaused = reduce;
  function sizeMade() {
    const h = Math.round(clamp(innerWidth * .19, 190, 300)), gap = 12;
    ROWS.forEach(R => {
      R.row.style.height = h + 'px'; let x = 0;
      R.tiles.forEach(T => { T.w = Math.round(h * T.ar); T.fig.style.width = T.w + 'px'; T.x = x; x += T.w + gap; });
      R.total = x; R.lead = Math.round(h * 1.9) + gap;
    });
  }
  if (reduce) { madeRows.classList.add('is-static'); madeBtn.setAttribute('aria-pressed', 'true'); $('span', madeBtn).dataset.i18n = 'w_play'; }
  ROWS.forEach(R => {
    R.row.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') R.hover = true; });
    R.row.addEventListener('pointerleave', () => { R.hover = false; });
    R.row.addEventListener('focusin', () => { R.hover = true; });
    R.row.addEventListener('focusout', () => { R.hover = false; });
    R.tiles.forEach(T => T.fig.addEventListener('click', e => {
      if (e.pointerType === 'mouse') return;
      const o = !T.fig.classList.contains('is-open');
      $$('.tile.is-open', madeRows).forEach(x => x.classList.remove('is-open'));
      T.fig.classList.toggle('is-open', o); ROWS.forEach(Q => { Q.hover = false; }); R.hover = o;
    }));
  });
  // a tile's clip loads when it is about to enter and plays only while it is on screen
  function tileVid(T) {
    if (!T.vid) return;
    if (!madeOn || madePaused || !T.shown) { T.vid.pause(); return; }
    if (!T.vid.getAttribute('src')) T.vid.src = T.vid.dataset.src;
    const p = T.vid.play(); if (p) p.catch(() => {});
  }
  function madeVids(on) {
    madeOn = on;
    ROWS.forEach(R => R.tiles.forEach(tileVid));
  }
  madeBtn.addEventListener('click', () => {
    madePaused = !madePaused; madeBtn.setAttribute('aria-pressed', madePaused);
    const sp = $('span', madeBtn); sp.dataset.i18n = madePaused ? 'w_play' : 'w_pause'; sp.textContent = t(sp.dataset.i18n);
    madeVids(madeOn);
  });
  function stepMade(dt, visible) {
    if (visible !== madeOn && (!visible || reduce)) madeVids(visible);
    if (!visible || reduce) return;
    const vw = innerWidth, s = dt / 1000, boost = 1 + Math.min(4, Math.abs(vel) * .12);
    ROWS.forEach(R => {
      R.k = lerp(R.k, R.hover || madePaused ? 0 : 1, 1 - Math.pow(.004, s));
      R.s += R.v * boost * R.k * s;
      R.tiles.forEach(T => {
        const x = ((T.x + R.s) % R.total + R.total) % R.total - R.lead;
        const show = x < vw + 20 && x + T.w > -20;
        if (show !== T.shown) { T.fig.style.visibility = show ? '' : 'hidden'; T.shown = show; if (madeOn) tileVid(T); }
        if (T.vid && !show && !madePaused && x < vw + 500 && x + T.w > -500 && !T.vid.getAttribute('src')) { T.vid.preload = 'auto'; T.vid.src = T.vid.dataset.src; }
        if (show) T.fig.style.transform = 'translate3d(' + x.toFixed(1) + 'px,0,0)';
      });
    });
    if (!madeOn) madeVids(true);
  }

  /* ================= statement ================= */
  const statement = $('#statement'); let words = [];
  function splitStatement() {
    const keys = t('keys'), txt = t('statement');
    statement.textContent = '';
    words = txt.split(' ').map((w, i, arr) => {
      const s = document.createElement('span'); s.className = 'w' + (keys.includes(w) ? ' key' : ''); s.textContent = w;
      statement.append(s, i < arr.length - 1 ? ' ' : ''); return s;
    });
    statement.setAttribute('aria-label', txt);
  }
  langHooks.push(splitStatement);
  /* ================= product menu ================= */
  // Every entry is a page of the docs; hovering one shows that screen of the app on the card at the left.
  const MENU = [
    ['mn_create', [['mi_agent', 'agent', 'agent', '1.5 58% 40%'], ['mi_carousel', 'carousel', 'carousel', '1.5 100% 30%'], ['mi_image', 'first-image', 'result', '1.75 29% 14%'], ['mi_video', 'video', 'video', '1.7 28% 12%'], ['mi_styles', 'styles', 'styles', '1.9 40% 70%'], ['mi_prompts', 'prompts', '@reel/seda']]],
    ['mn_change', [['mi_edit', 'edit', 'edited', '2 32% 12%'], ['mi_upscale', 'upscale', 'upscale', '1.5 24% 10%'], ['mi_cutout', 'remove-background', 'cutout', '2 32% 12%']]],
    ['mn_build', [['mi_nodes', 'node-editor', 'editor', '1.7 50% 35%'], ['mi_templates', 'templates', 'templates', '1.6 62% 42%'], ['mi_comfy', 'comfyui-workflows', 'simple-mode', '1.5 18% 12%']]],
    ['mn_manage', [['mi_models', 'models', 'models', '1.7 15% 8%'], ['mi_ext', 'extensions', 'extensions', '1.6 57% 22%'], ['mi_card', 'your-card', 'home', '1.25 35% 10%']]],
  ];
  const PT_SHOTS = new Set(['agent', 'carousel', 'cutout', 'result', 'video', 'styles', 'upscale', 'editor', 'templates', 'simple-mode', 'models', 'extensions', 'home', 'settings', 'edit', 'edited']);
  const mShot = s => s[0] === '@' ? `/media/${s.slice(1)}.jpg` : `/media/${lang === 'pt' && PT_SHOTS.has(s) ? 'pt-BR' : 'en'}/${s}.jpg`;
  const GH = 'https://github.com/joshsegatt/FramesUI';
  const UP = '<svg viewBox="0 0 256 256" aria-hidden="true"><path d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"/></svg>';
  const mega = $('#mega'), pmBtn = $('#pmBtn'), mnBtn = $('#mnBtn'), scrim = $('#megaScrim'), mCard = $('#megaCard'), mImgs = $$('.mega-media img', mega);
  let megaOpen = false, megaT = 0, mAt = 0, mOn = 0, mSrc = '/media/baleia.jpg', mHot = null;
  const wide = () => innerWidth >= 1200;
  function buildMega() {
    let i = 0;
    $('#megaSec').innerHTML = `<ul>${[['#how', 'nav_how'], ['#app', 'nav_app'], ['#cue', 'nav_cue'], ['#video', 'nav_video'], ['#local', 'nav_local'], ['/guide/', 'nav_docs']].map(([h, k]) => `<li style="--i:${i++}"><a href="${h}">${t(k)}</a></li>`).join('')}</ul>`;
    $('#megaCols').innerHTML = MENU.map(([k, items]) => `<div><p class="mega-k">${t(k)}</p><ul>${items.map(([n, g, s, c = '']) => `<li style="--i:${i++}"><a href="/guide/${g}" data-n="${n}" data-s="${s}" data-c="${c}">${t(n)}</a></li>`).join('')}</ul></div>`).join('');
    $('#megaRes').innerHTML = `<span class="mega-k">${t('mn_res')}</span><a href="/guide/">${t('nav_docs')}</a><a href="/guide/install">${t('mr_install')}</a><a href="/guide/troubleshooting">${t('mr_help')}</a><a href="${GH}/releases/latest">${t('mr_rel')}${UP}</a><a href="${GH}">GitHub${UP}</a>`;
    cardShow(mHot && $(`a[data-n="${mHot}"]`, mega));
  }
  // two stacked images: the next one loads hidden, then crossfades in, so a slow image never flashes empty
  function cardImg(src, crop = '') {
    if (src === mSrc) return; mSrc = src;
    const next = mImgs[1 - mOn], [z = 1, x = '50%', y = '50%'] = crop.split(' ').filter(Boolean);
    const go = () => { if (mSrc !== src) return; next.style.transformOrigin = `${x} ${y}`; next.style.transform = `scale(${z})`; mImgs[mOn].classList.remove('is-on'); next.classList.add('is-on'); mOn = 1 - mOn; };
    if (next.getAttribute('src') === src && next.complete) go(); else { next.onload = go; next.src = src; }
  }
  function cardShow(a) {
    $$('.mega-cols a.is-on', mega).forEach(x => x.classList.remove('is-on'));
    mHot = a ? a.dataset.n : null;
    if (a) {
      a.classList.add('is-on');
      cardImg(mShot(a.dataset.s), a.dataset.c);
      $('#megaT').textContent = t(a.dataset.n); $('#megaD').textContent = t(a.dataset.n + '_d'); $('#megaG').textContent = t('mc_read');
      mCard.href = a.getAttribute('href');
    } else {
      cardImg('/media/baleia.jpg');
      $('#megaT').textContent = t('mc_t'); $('#megaD').textContent = `${t('t_whale')} · Z-Image Turbo + LTX 2.3`; $('#megaG').textContent = t('mc_go');
      mCard.href = '/guide/first-image';
    }
  }
  function setMega(o) {
    clearTimeout(megaT);
    if (o === megaOpen) return; megaOpen = o; if (o) mAt = performance.now();
    mega.classList.toggle('is-open', o); mega.inert = !o;
    $('#nav').classList.toggle('is-menu', o);
    scrim.classList.toggle('is-on', o && wide());
    pmBtn.setAttribute('aria-expanded', o); mnBtn.setAttribute('aria-expanded', o);
    document.documentElement.classList.toggle('is-locked', o && !wide());
    if (!o) megaT = setTimeout(() => cardShow(null), 450);
  }
  buildMega(); langHooks.push(buildMega);
  const hover = matchMedia('(hover: hover)').matches;
  // a click right after the hover opened it would otherwise shut it again
  pmBtn.addEventListener('click', () => { if (megaOpen && performance.now() - mAt < 400) return; setMega(!megaOpen); });
  mnBtn.addEventListener('click', () => setMega(!megaOpen));
  scrim.addEventListener('click', () => setMega(false));
  if (hover) {
    const later = (o, ms) => { clearTimeout(megaT); megaT = setTimeout(() => setMega(o), ms); };
    pmBtn.addEventListener('pointerenter', e => { if (e.pointerType !== 'mouse') return; if (!megaOpen) later(true, 90); else clearTimeout(megaT); });
    [pmBtn, mega].forEach(el => el.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' && wide()) later(false, 240); }));
    mega.addEventListener('pointerenter', () => clearTimeout(megaT));
  }
  const mItems = () => $$('a[href]', mega).filter(a => a.getClientRects().length);
  pmBtn.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown' || (e.key === 'Tab' && !e.shiftKey && megaOpen)) { e.preventDefault(); setMega(true); setTimeout(() => { const f = mItems()[0]; if (f) f.focus(); }, 30); }
  });
  mega.addEventListener('keydown', e => {
    if (e.key !== 'Tab' || !wide()) return;
    const f = mItems(), i = f.indexOf(document.activeElement);
    if (e.shiftKey && i === 0) { e.preventDefault(); pmBtn.focus(); }
    else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); setMega(false); pmBtn.nextElementSibling.focus(); }
  });
  mega.addEventListener('pointerover', e => { const a = e.target.closest('.mega-cols a'); if (a && a.dataset.n !== mHot) cardShow(a); });
  mega.addEventListener('focusin', e => { const a = e.target.closest('.mega-cols a'); if (a) cardShow(a); });
  mega.addEventListener('click', e => { if (e.target.closest('a')) setMega(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && megaOpen) { setMega(false); (wide() ? pmBtn : mnBtn).focus(); } });
  document.addEventListener('pointerdown', e => { if (megaOpen && !e.target.closest('#mega, #pmBtn, #mnBtn')) setMega(false); });
  // keyboard: tabbing out of the panel (and its button) closes it
  document.addEventListener('focusin', e => { if (megaOpen && !e.target.closest('#mega, #pmBtn, #mnBtn')) setMega(false); });
  let megaWide = wide();
  addEventListener('resize', () => { if (wide() !== megaWide) { megaWide = wide(); setMega(false); } });

  /* ================= spec sheet ================= */
  // cells rise in one after another the first time the grid is seen, and the figures count up to their value
  const specGrid = $('.specs-grid');
  $$('.spec', specGrid).forEach((c, i) => c.style.setProperty('--i', i));
  if (!reduce) {
    specGrid.classList.add('pre');
    const nums = $$('b[data-n]', specGrid);
    nums.forEach(b => { b.textContent = '0' + (b.dataset.s || ''); });
    new IntersectionObserver((es, ob) => es.forEach(e => {
      if (!e.isIntersecting) return;
      ob.disconnect(); specGrid.classList.remove('pre');
      const t0 = performance.now();
      const tick = now => {
        const k = clamp((now - t0 - 150) / 1100), q = 1 - Math.pow(1 - k, 3);
        nums.forEach(b => { b.textContent = Math.round(+b.dataset.n * q) + (b.dataset.s || ''); });
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }), { threshold: .2 }).observe(specGrid);
  }
  // the whale clip under the statement: loads two screens early, plays only on screen, drifts in scale with scroll
  const localSec = $('#local'), localVid = $('#localVid'), localCap = $('#localCap');
  let localSrc = false, localOn = false, localLs = '';
  langHooks.push(() => { localCap.textContent = `${t('t_whale')} · Z-Image Turbo + LTX 2.3 · ${t('a_made')}`; });
  function stepLocal(y, vh, visible) {
    if (!localSrc && !reduce && M.loc.top < y + vh * 2) { localSrc = true; localVid.src = SCENES.whale.vid; }
    if (visible !== localOn) { localOn = visible; if (visible && localSrc) { const p = localVid.play(); if (p) p.catch(() => {}); } else localVid.pause(); }
    if (visible && !reduce) {
      const ls = (1.14 - clamp((y + vh - M.loc.top) / (M.loc.h + vh)) * .12).toFixed(4);
      if (ls !== localLs) { localLs = ls; localVid.style.setProperty('--ls', ls); }
    }
  }

  /* ================= close wires ================= */
  const closeSec = $('#download'), closeSvg = $('#closeWires'), dl = $('#dl');
  function drawClose() {
    closeSvg.textContent = '';
    const s = closeSec.getBoundingClientRect(), b = dl.getBoundingClientRect();
    const bl = b.left - s.left, br = b.right - s.left, cy = b.top - s.top + b.height / 2;
    const cols = [TYPE.cond, TYPE.latent, TYPE.image, TYPE.model, TYPE.image, TYPE.cond];
    [.14, .5, .88].forEach((fy, i) => {
      const y = s.height * fy, ey = cy + (i - 1) * 12;
      const kL = Math.max(60, bl * .55), kR = Math.max(60, (s.width - br) * .55);
      const dL = `M0 ${y}C${kL} ${y},${bl - kL} ${ey},${bl} ${ey}`, dR = `M${s.width} ${y}C${s.width - kR} ${y},${br + kR} ${ey},${br} ${ey}`;
      [[dL, cols[i]], [dR, cols[i + 3]]].forEach(([d, c]) => { mk('path', { d, class: 'cw-base', stroke: c }, closeSvg); mk('path', { d, class: 'cw-flow', stroke: c }, closeSvg); });
    });
  }
  dl.addEventListener('click', e => { if (dl.getAttribute('href') === '#') e.preventDefault(); });
  const closeHot = on => () => closeSec.classList.toggle('is-hot', on);
  dl.addEventListener('pointerenter', closeHot(true)); dl.addEventListener('pointerleave', closeHot(false));
  dl.addEventListener('focus', closeHot(true)); dl.addEventListener('blur', closeHot(false));

  /* ================= magnetic buttons ================= */
  if (!reduce && matchMedia('(hover: hover)').matches) $$('.magnetic').forEach(el => {
    el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); el.style.translate = `${(((e.clientX - r.left) / r.width - .5) * 14).toFixed(1)}px ${(((e.clientY - r.top) / r.height - .5) * 10).toFixed(1)}px`; });
    el.addEventListener('pointerleave', () => { el.style.translate = ''; });
  });

  /* ================= the real app ================= */
  // Captures from the app repo (site/public/media). Scroll picks the screen while the section is pinned;
  // stacked, the screens cycle on their own until a step is tapped.
  const appSec = $('#app'), appWin = $('#appWin'), appShots = $$('.app-shot', appWin), appVid = appShots[0];
  const appAmb = $$('.app-amb i', appWin), appRing = $('.app-ring', appWin), appZoom = $('.app-zoom', appWin), appLis = $$('.app-steps li', appSec);
  const appPin = matchMedia('(min-width: 1024px) and (min-height: 600px)');
  // ring targets in % of the 16:10 screen, measured on the 1440 × 900 captures: prompt box, simple form, Workflow tab
  const RING = [[16.6, 58.9, 58.2, 17], [76.7, 9.4, 21.5, 77], [54.4, 1.3, 8.6, 4.1]];
  let appStep = -1, appLoaded = false, appSeen = false, appTapped = false, appAuto = 0, appTf = '';
  function appSrc() {
    if (!appLoaded) return;
    const d = `/media/app/${lang === 'pt' ? 'pt-BR' : 'en'}/`;
    appVid.poster = d + (reduce ? 'generate-end.jpg' : 'generate.jpg');
    if (!reduce) appVid.src = d + 'generate.mp4';
    appShots.slice(1).forEach(im => { im.src = d + im.dataset.file + '.jpg'; });
    appPlay();
  }
  function appPlay() {
    if (reduce || !appLoaded) return;
    if (appStep === 0 && appSeen) { const p = appVid.play(); if (p) p.catch(() => {}); } else appVid.pause();
  }
  function appSet(i) {
    if (i === appStep) return;
    const from = appStep; appStep = i; appAuto = 0;
    appShots.forEach((s, k) => s.classList.toggle('is-on', k === i));
    appAmb.forEach((s, k) => s.classList.toggle('is-on', k === i));
    appLis.forEach((li, k) => {
      li.classList.toggle('is-on', k === i);
      if (k === i) li.firstElementChild.setAttribute('aria-current', 'step'); else li.firstElementChild.removeAttribute('aria-current');
    });
    RING[i].forEach((v, n) => appRing.style.setProperty(['--rx', '--ry', '--rw', '--rh'][n], v));
    // phone zoom: the largest scale that keeps the ring inside the screen, centred where the edges allow
    const [rx, ry, rw, rh] = RING[i], zs = Math.min(1.7, 92 / rw, 92 / rh), org = (a, w) => clamp((50 - (a + w / 2) * zs) / (1 - zs), 0, 100);
    appZoom.style.setProperty('--zs', zs.toFixed(3));
    appZoom.style.setProperty('--ox', org(rx, rw).toFixed(1) + '%');
    appZoom.style.setProperty('--oy', org(ry, rh).toFixed(1) + '%');
    if (i === 0 && from > 0 && appLoaded && !reduce) { try { appVid.currentTime = 0; } catch (e) {} }
    appPlay();
  }
  appSet(0);
  appLis.forEach((li, i) => li.firstElementChild.addEventListener('click', () => {
    appTapped = true;
    if (appPin.matches) scrollTo({ top: M.app.top + (M.app.h - innerHeight) * (i + .5) / 3, behavior: reduce ? 'auto' : 'smooth' });
    else { appSet(i); appLis[i].style.setProperty('--p', 1); }
  }));
  appPin.addEventListener('change', () => { appTf = ''; appWin.style.transform = ''; appLis.forEach(li => li.style.removeProperty('--p')); });
  langHooks.push(appSrc);
  function stepApp(y, vh, dt) {
    if (appPin.matches) {
      const f = clamp((y - M.app.top) / Math.max(1, M.app.h - vh)) * 3, i = Math.min(2, Math.floor(f));
      appSet(i);
      appLis[i].style.setProperty('--p', clamp(f - i).toFixed(3));
      if (!reduce) {
        const e = smooth(clamp((y + vh - M.app.top) / (vh * .95)));
        const tf = e >= 1 ? 'none' : `perspective(1800px) translate3d(0,${((1 - e) * 70).toFixed(1)}px,0) rotateX(${((1 - e) * 20).toFixed(2)}deg) scale(${(.9 + e * .1).toFixed(4)})`;
        if (tf !== appTf) { appTf = tf; appWin.style.transform = tf; }
      }
    } else if (!appTapped && !reduce) {
      const dur = appStep === 0 ? (appVid.duration || 14) * 1000 : 6500;
      appAuto += dt;
      appLis[appStep].style.setProperty('--p', clamp(appAuto / dur).toFixed(3));
      if (appAuto >= dur) appSet((appStep + 1) % 3);
    }
  }

  /* ================= Cue, the agent ================= */
  // Cue is the app's own mascot (cue.js: filmed body, live eyes). He watches the pointer and what the demo does, next to a
  // conversation that builds itself the way the Agent page shows it: the request, what Cue looked at, the plan,
  // Run, each step's real output, the check. The boat run is a real one from the app (recorded in Portuguese);
  // the other two are example requests over real FramesUI renders.
  const IC = {
    sun: 'M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm72,88a64,64,0,1,1-64-64A64.07,64.07,0,0,1,192,128Zm-16,0a48,48,0,1,0-48,48A48.05,48.05,0,0,0,176,128ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z',
    cut: 'M157.73,113.13A8,8,0,0,1,159.82,102L227.48,55.7a8,8,0,0,1,9,13.21l-67.67,46.3a7.92,7.92,0,0,1-4.51,1.4A8,8,0,0,1,157.730,113.13Zm80.87,85.09a8,8,0,0,1-11.12,2.08L136,137.7,93.49,166.78a36,36,0,1,1-9-13.19L121.83,128,84.44,102.41a35.86,35.86,0,1,1,9-13.19l143,97.87A8,8,0,0,1,238.6,198.22ZM80,180a20,20,0,1,0-5.86,14.14A19.85,19.85,0,0,0,80,180ZM74.14,90.13a20,20,0,1,0-28.28,0A19.85,19.85,0,0,0,74.14,90.13Z',
    img: 'M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM48,48H208v77.38l-24.69-24.7a16,16,0,0,0-22.62,0L53.37,208H48ZM208,208H76l96-96,36,36v60ZM96,120A24,24,0,1,0,72,96,24,24,0,0,0,96,120Zm0-32a8,8,0,1,1-8,8A8,8,0,0,1,96,88Z',
    film: 'M216,104H102.09L210,75.51a8,8,0,0,0,5.68-9.84l-8.16-30a15.93,15.93,0,0,0-19.42-11.13L35.81,64.74a15.75,15.75,0,0,0-9.7,7.4,15.51,15.51,0,0,0-1.55,12L32,111.56c0,.14,0,.29,0,.44v88a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V112A8,8,0,0,0,216,104ZM192.16,40l6,22.07-22.62,6L147.42,51.83Zm-66.69,17.6,28.12,16.24-36.94,9.75L88.53,67.37Zm-79.4,44.62-6-22.08,26.5-7L94.69,89.4ZM208,200H48V120H208v80Z'
  };
  const svgI = d => `<svg viewBox="0 0 256 256" aria-hidden="true"><path d="${d}"/></svg>`;
  const CHECK = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const CUE = [
    { k: 'boat', thumb: '/media/cue/boat.webp', real: true,
      open: { img: '/media/cue/boat.webp', t: 'a red paper boat on a calm lake, morning light' },
      en: { pick: 'Night, then no background', me: 'make it night, then remove the background', act: ['Looked at the open image'], say: 'I’ll make it night, then remove the background.',
        steps: ['Relight: Night · from the open image', 'Remove background · from step 1'], done: 'The scene was made night and the background was removed as requested. The paper boat now floats against a black background.',
        out: ['/media/cue/boat-night-en.webp', '/media/cue/boat-cutout-en.webp'], next: ['Expand', 'Relight', 'Upscale'],
        src: 'A real Cue run in FramesUI: its words, its plan and the pictures it made.' },
      pt: { pick: 'Noite e sem fundo', me: 'deixa de noite e depois tira o fundo', act: ['Olhou a imagem aberta'], say: 'Vou mudar a imagem para noite e depois remover o fundo.',
        steps: ['Trocar a luz: Noite · a partir da imagem aberta', 'Remover fundo · a partir do passo 1'], done: 'A imagem foi ajustada para noite e o fundo foi removido, deixando apenas o barco de papel sobre fundo preto.',
        next: ['Expandir o barco de papel', 'Reiluminar o barco de papel', 'Adicionar reflexo no fundo preto'],
        src: 'Uma rodada real do Cue no FramesUI: as palavras dele, o plano e as imagens que ele fez.' },
      steps: [{ tone: 'change', ic: 'sun', out: '/media/cue/boat-night.webp', ms: 2200 }, { tone: 'finish', ic: 'cut', out: '/media/cue/boat-cutout.webp', cut: true, ms: 900 }] },
    { k: 'whale', thumb: SCENES.whale.thumb,
      en: { pick: 'A whale that moves', me: 'a giant whale flying over the clouds at sunrise, then make it move', act: [], say: 'I’ll create the whale above the clouds, then animate it for 5 seconds.',
        steps: ['Create image · Z-Image Turbo, 16:9', 'Animate · from step 1 · LTX 2.3, 5 s'], done: 'The whale glides through the clouds: 5 seconds at 1280 × 704.',
        src: 'Example request. The picture and the clip are real FramesUI renders (Z-Image Turbo + LTX 2.3).' },
      pt: { pick: 'Uma baleia que se mexe', me: 'qero uma baleia gigante voando nas nuvens no nascer do sol e dps faz ela se mexer', act: [], say: 'Vou criar a baleia sobre as nuvens e depois animar por 5 segundos.',
        steps: ['Criar imagem · Z-Image Turbo, 16:9', 'Animar · a partir do passo 1 · LTX 2.3, 5 s'], done: 'A baleia desliza pelas nuvens: 5 segundos em 1280 × 704.',
        src: 'Pedido de exemplo. A imagem e o vídeo são renders reais do FramesUI (Z-Image Turbo + LTX 2.3).' },
      steps: [{ tone: 'create', ic: 'img', out: '/media/baleia.jpg', ms: 1700 }, { tone: 'create', ic: 'film', out: SCENES.whale.vid, img: SCENES.whale.img, vid: true, ms: 2600 }] },
    { k: 'rain', thumb: SCENES.rain.thumb,
      en: { pick: 'Portrait in the rain', me: 'close-up portrait in neon rain, and make her look at the camera slowly', act: [], say: 'I’ll make the portrait, then animate it: rain in slow motion, a slow turn of the eyes.',
        steps: ['Create image · Z-Image Turbo, 16:9', 'Animate · from step 1 · LTX 2.3, 5.8 s'], done: 'Done: she turns her eyes to the camera as the rain falls. 5.8 seconds at 1280 × 704.',
        src: 'Example request. The picture and the clip are real FramesUI renders (Z-Image Turbo + LTX 2.3).' },
      pt: { pick: 'Retrato na chuva', me: 'retrato bem de perto na chuva neon, e faz ela olhar pra câmera devagar', act: [], say: 'Vou fazer o retrato e depois animar: chuva em câmera lenta e um olhar devagar para a câmera.',
        steps: ['Criar imagem · Z-Image Turbo, 16:9', 'Animar · a partir do passo 1 · LTX 2.3, 5,8 s'], done: 'Pronto: ela vira os olhos para a câmera enquanto a chuva cai. 5,8 segundos em 1280 × 704.',
        src: 'Pedido de exemplo. A imagem e o vídeo são renders reais do FramesUI (Z-Image Turbo + LTX 2.3).' },
      steps: [{ tone: 'create', ic: 'img', out: '/media/reel/chuva.jpg', ms: 1700 }, { tone: 'create', ic: 'film', out: SCENES.rain.vid, img: SCENES.rain.img, vid: true, ms: 2600 }] }
  ];
  const cueSec = $('#cue'), cuePet = $('#cuePet'), cueState = $('#cueState');
  const cueCard = $('#cueCard'), cqAsk = $('#cqAsk'), cqCtx = $('#cqCtx'), cqField = $('#cqField'), cqSend = $('#cqSend'), cqNote = $('#cqNote'), cqSay = $('#cqSay');
  const cqFlow = $('#cqFlow'), cqEnd = $('#cqEnd'), cqDone = $('#cqDone'), cqNext = $('#cqNext'), cqGo = $('#cqGo'), cuePicks = $('#cuePicks'), cueSrc = $('#cueSrc');
  let cueI = 0, cueTok = 0, cueVis = false, cueLoaded = false, cueMood = 'idle', cueHold = 0, pet = null;
  // the moods of the app; the label under Cue names the one it is in
  function mood(m) {
    if (m === cueMood && cueState.textContent) return; cueMood = m;
    if (pet) pet.mood(m);
    cueCard.dataset.mood = m; cueState.textContent = t('cu_m_' + m);
  }
  // he looks at the middle of an element, or at a point along it (0 to 1)
  function eye(el, at = .5) {
    if (!pet) return;
    const r = el.getBoundingClientRect(); pet.watch(r.left + r.width * at, r.top + r.height / 2);
  }
  // time only runs while the section is on screen; a newer run cancels this one
  function cw(ms, tok) {
    return new Promise((res, rej) => {
      let left = ms, last = performance.now();
      const tick = () => {
        if (tok !== cueTok) return rej(0);
        const n = performance.now(); if (cueVis) left -= n - last; last = n;
        if (left <= 0) res(); else setTimeout(tick, Math.min(left, 100));
      };
      tick();
    });
  }
  const on = (el, v = true) => { if (v) { void el.offsetWidth; el.classList.add('in'); } else el.classList.remove('in'); };
  const ph = s => t(s.open ? 'cu_ph_open' : 'cu_ph');
  const split = x => { const i = x.indexOf(' · '); return i < 0 ? [x, ''] : [x.slice(0, i), x.slice(i + 3)]; };
  // one node per step (and one for the open image), joined by wires
  function cueNodes(s, L) {
    const parts = [];
    if (s.open) parts.push('<div class="cq-node is-src"><span class="cq-th"><img src="' + s.open.img + '" alt=""></span><span class="cq-lb"><b>' + t('cu_open') + '</b><small>' + s.open.t + '</small></span></div>');
    s.steps.forEach((st, k) => {
      const [h, sub] = split(L.steps[k]);
      const wire = parts.length ? '<i class="cq-wire"><i></i></i>' : '';
      parts.push('<div class="cq-node" data-tone="' + st.tone + '">' + wire + '<span class="cq-th' + (st.cut ? ' is-cut' : '') + '"><i class="cq-noise"></i></span><span class="cq-lb"><span class="cq-ic">' + svgI(IC[st.ic]) + '<svg class="cq-ring" viewBox="0 0 36 36"><circle cx="18" cy="18" r="16.5"/></svg></span><span><b>' + h + '</b><small>' + sub + '</small></span></span></div>');
    });
    cqFlow.innerHTML = parts.join('');
    cqFlow.dataset.n = s.steps.length + (s.open ? 1 : 0);
  }
  function cueOut(node, st, L, k, ms) {
    const th = $('.cq-th', node);
    if (L && L.out) st = { ...st, out: L.out[k] };
    let m;
    if (st.vid && !reduce) { m = document.createElement('video'); m.muted = true; m.loop = true; m.playsInline = true; m.src = st.out; }
    else { m = new Image(); m.alt = ''; m.src = st.vid ? st.img : st.out; }
    m.className = 'cq-out'; m.style.setProperty('--dev', (ms || 0) + 'ms'); th.prepend(m);
    return m;
  }
  function cueReset(s, L) {
    [cqNote, cqSay, cqDone].forEach(el => { el.textContent = ''; on(el, false); });
    cqNext.innerHTML = ''; on(cqNext, false); on(cqGo, false); cqGo.classList.remove('is-press'); on(cqEnd, false);
    cqAsk.classList.remove('is-sent'); cqSend.classList.remove('is-on', 'is-press', 'is-busy');
    cqCtx.hidden = !s.open; if (s.open) cqCtx.src = s.open.img;
    cqField.textContent = ph(s); cqField.className = 'cq-field is-ph';
    cueNodes(s, L); cueSrc.textContent = L.src;
    $$('button', cuePicks).forEach((b, i) => b.setAttribute('aria-pressed', String(i === cueI)));
  }
  const doneHtml = L => '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg><span>' + L.done + '</span>';
  const nextHtml = L => (L.next || []).map((x, n) => '<span style="--d:' + (n * 70) + 'ms">' + x + '</span>').join('');
  // reduced motion: the finished run, still
  function cueStill(s, L) {
    cueReset(s, L);
    cqField.textContent = L.me; cqField.className = 'cq-field'; cqAsk.classList.add('is-sent');
    if (L.act.length) { cqNote.textContent = L.act.join(' · '); on(cqNote); }
    cqSay.textContent = L.say; on(cqSay);
    $$('.cq-node, .cq-wire', cqFlow).forEach(n => n.classList.add('in', 'is-done'));
    $$('.cq-node:not(.is-src)', cqFlow).forEach((n, k) => cueOut(n, s.steps[k], L, k, 0).classList.add('is-sharp'));
    cqDone.innerHTML = doneHtml(L); on(cqDone); cqNext.innerHTML = nextHtml(L); on(cqNext); on(cqEnd);
    mood('happy');
  }
  async function cueRun(i) {
    cueI = i; const tok = ++cueTok, s = CUE[i], L = s[lang] || s.en;
    if (reduce) return cueStill(s, L);
    try {
      cueReset(s, L); mood('idle');
      await cw(650, tok);
      // the request is typed in the ask bar; Cue listens
      mood('listening'); cqField.className = 'cq-field is-typing'; cqSend.classList.add('is-on');
      for (let n = 1; n <= L.me.length; n++) { cqField.textContent = L.me.slice(0, n); eye(cqField, Math.min(.9, n / 70)); await cw(L.me[n - 1] === ' ' ? 38 : 26, tok); }
      cqField.classList.remove('is-typing');
      await cw(380, tok); cqSend.classList.add('is-press'); await cw(160, tok);
      // sent: the bar settles, the send button turns into a spinner while Cue plans
      cqSend.classList.remove('is-press', 'is-on'); cqSend.classList.add('is-busy'); cqAsk.classList.add('is-sent');
      mood('thinking'); await cw(420, tok);
      if (L.act.length) { cqNote.textContent = L.act.join(' · '); on(cqNote); await cw(850, tok); } else await cw(700, tok);
      on(cqSay);
      for (let n = 1; n <= L.say.length; n += 2) { cqSay.textContent = L.say.slice(0, n + 1); await cw(15, tok); }
      cqSay.textContent = L.say; cqSend.classList.remove('is-busy');
      // the plan lands as nodes, the wires draw between them
      for (const nd of $$('.cq-node', cqFlow)) { const w = $('.cq-wire', nd); if (w) { on(w); await cw(130, tok); } on(nd); eye(nd); await cw(170, tok); }
      await cw(250, tok);
      mood('idle'); cqGo.textContent = t('cu_run').replace('{n}', s.steps.length); on(cqEnd); on(cqGo); eye(cqGo);
      await cw(1250, tok); cqGo.classList.add('is-press'); await cw(200, tok); on(cqGo, false);
      // run: a pulse travels each wire, then the output develops out of noise
      mood('working');
      const steps = $$('.cq-node:not(.is-src)', cqFlow);
      if (s.open) $('.cq-node.is-src', cqFlow).classList.add('is-done');
      for (let k = 0; k < steps.length; k++) {
        const node = steps[k], st = s.steps[k], wire = $('.cq-wire', node);
        if (wire) { wire.classList.add('is-flow'); await cw(520, tok); }
        eye(node); node.classList.add('is-run'); node.style.setProperty('--run', st.ms + 'ms');
        const m = cueOut(node, st, L, k, st.ms); await cw(40, tok); m.classList.add('is-sharp');
        await cw(st.ms, tok);
        if (m.tagName === 'VIDEO') { const p = m.play(); if (p) p.catch(() => {}); }
        node.classList.remove('is-run'); node.classList.add('is-done'); if (wire) wire.classList.add('is-done');
        await cw(260, tok);
      }
      mood('happy');
      cqDone.innerHTML = doneHtml(L); on(cqDone);
      if (L.next) { await cw(380, tok); cqNext.innerHTML = nextHtml(L); on(cqNext); }
      await cw(5200, tok);
      cueCard.classList.add('is-out'); await cw(420, tok); cueCard.classList.remove('is-out');
      mood('idle');
      cueRun((i + 1) % CUE.length);
    } catch (e) { /* a newer run took over */ }
  }
  function cuePicksBuild() {
    cuePicks.innerHTML = CUE.map((s, i) => `<button type="button" aria-pressed="${i === cueI}"><img src="${s.thumb}" alt="" width="40" height="40" loading="lazy">${(s[lang] || s.en).pick}</button>`).join('');
    $$('button', cuePicks).forEach((b, i) => b.addEventListener('click', () => cueRun(i)));
  }
  cuePet.addEventListener('click', () => {
    if (pet) pet.hop();
    if (cueMood !== 'idle') return;
    cueState.textContent = t('cu_m_happy'); clearTimeout(cueHold);
    cueHold = setTimeout(() => { if (cueMood === 'idle') cueState.textContent = t('cu_m_idle'); }, 1800);
  });
  addEventListener('pointermove', e => { if (pet && cueVis && e.pointerType !== 'touch') pet.point(e.clientX, e.clientY); }, { passive: true });
  new IntersectionObserver(es => es.forEach(e => {
    cueVis = e.isIntersecting;
    if (cueVis && !cueLoaded) { cueLoaded = true; import('/cue.js').then(m => { pet = m.cue(cuePet); pet.mood(cueMood); }).catch(() => {}); cueRun(0); }
    $$('video', cqFlow).forEach(v => { if (cueVis) { const p = v.play(); if (p) p.catch(() => {}); } else v.pause(); });
  }), { threshold: .2 }).observe(cueSec);
  cuePicksBuild();
  langHooks.push(() => { cuePicksBuild(); if (cueLoaded) cueRun(cueI); });

  /* ================= main loop ================= */
  // Section positions are measured once per layout change, so the loop reads scrollY and nothing else.
  const nav = $('#nav'), M = {}, spyLinks = $$('.nav-links a[href^="#"]').map(a => ({ a, el: document.getElementById(a.getAttribute('href').slice(1)) }));
  function measure() {
    const y = scrollY, r = el => { const b = el.getBoundingClientRect(); return { top: b.top + y, h: b.height }; };
    M.stage = r(stage); M.u = r(U); M.cine = r(cine); M.made = r(madeSec); M.st = r(statement); M.app = r(appSec); M.loc = r(localSec);
    M.spy = spyLinks.map(s => ({ a: s.a, m: r(s.el) }));
  }
  let heroV = true, lastY = scrollY, vel = 0, lastNow = performance.now(), acc = 0, stuck = false, stIdx = -1, spyA = null;
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(50, now - lastNow); lastNow = now;
    acc += dt; let steps = 0; while (acc >= 16.6 && steps < 4) { acc -= 16.6; steps++; } if (steps === 4) acc = 0;
    const y = scrollY, vh = innerHeight, vis = m => m.top + m.h > y && m.top < y + vh;
    vel = lerp(vel, (y - lastY) / Math.max(1, dt) * 16.7, 1 - Math.pow(.82, dt / 16.7)); lastY = y;
    if (Math.abs(vel) > .5) mqDir = vel > 0 ? -1 : 1;
    if ((y > 12) !== stuck) { stuck = y > 12; nav.classList.toggle('is-stuck', stuck); }
    const probe = y + vh * .4, cur = (M.spy.find(s => probe >= s.m.top && probe < s.m.top + s.m.h) || {}).a || null;
    if (cur !== spyA) { if (spyA) spyA.removeAttribute('aria-current'); if (cur) cur.setAttribute('aria-current', 'location'); spyA = cur; }

    const hv = vis(M.stage);
    if (hv !== heroV) { heroV = hv; [bgV, outVid].forEach(v => { if (!hv) v.pause(); else if (!reduce && (v === bgV || (vidMode() && shot.classList.contains('is-img')))) { const p = v.play(); if (p) p.catch(() => {}); } }); }
    if (hv) {
      stepNodes(steps); stepRun(now);
      if (shot.classList.contains('is-vid')) { const fr = Math.floor(outVid.currentTime * 25); if (fr !== shotFr) { shotFr = fr; shotTc.textContent = 'F ' + String(fr).padStart(4, '0'); } }
      if (wiresDirty || wiresLive) { drawWires(steps); wiresDirty = false; }
      if (stepGrid(steps, now) || gridDirty) { drawGrid(); gridDirty = false; }
      ambStep();
    } else if (run) stepRun(now);

    if (!reduce) {
      if (!mqW) mqW = set0.getBoundingClientRect().width;
      mqX += mqDir * (.9 + Math.abs(vel) * .55) * dt / 16.7;
      if (mqW) { if (mqX <= -mqW) mqX += mqW; if (mqX > 0) mqX -= mqW; }
      track.style.transform = `translate3d(${mqX.toFixed(1)}px,0,0) skewX(${clamp(vel * -.25, -10, 10).toFixed(2)}deg)`;
    }

    if (vis(M.u)) { const up = clamp((y - M.u.top) / Math.max(1, M.u.h - vh)); uRender(up); uGhost(now, up, true); } else uGhost(now, 0, false);
    if (!appLoaded && M.app.top < y + vh * 2.5) { appLoaded = true; appSrc(); }
    const appV = vis(M.app);
    if (appV !== appSeen) { appSeen = appV; appPlay(); }
    if (appV) stepApp(y, vh, dt);
    stepLocal(y, vh, vis(M.loc));
    stepCine(now, vis(M.cine));
    stepMade(dt, vis(M.made));
    if (!reduce && vis(M.cine)) cine.style.setProperty('--in', clamp((y + vh - M.cine.top) / (vh * .85)).toFixed(3));
    if (!reduce && words.length && vis(M.st)) {
      const idx = Math.floor(clamp((y + vh * .85 - M.st.top) / (vh * .5)) * (words.length + 1));
      if (idx !== stIdx) { stIdx = idx; words.forEach((w, i) => w.classList.toggle('on', i < idx)); }
    }
  }

  /* ================= boot ================= */
  function relayout() { fitHero(); sizeGrid(); sizeMade(); uLayout(); uText(); drawClose(); measure(); mqW = 0; wiresDirty = true; }
  const noteText = () => { $('span', noteHero).textContent = t(desk.matches ? noteKey : 'note_tap'); };
  desk.addEventListener('change', noteText);
  langHooks.push(() => { madeText(); noteText(); typePrompt(true); applyMode(); fitHero(); sizeGrid(); if (updateGraph() && !run) statusEl.textContent = t('st_done'); wiresDirty = true; mqW = 0; stIdx = -1; requestAnimationFrame(() => { drawClose(); measure(); }); });
  uLayout();
  setLang(lang);
  madeText(); fitHero(); sizeGrid(); sizeMade(); drawClose(); measure();
  if (window.ResizeObserver) new ResizeObserver(measure).observe(document.body);
  // notes draw themselves
  setTimeout(() => noteHero.classList.add('drawn'), reduce ? 0 : 1500);
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('drawn'); e.target.classList.remove('pre'); io.unobserve(e.target); } }), { threshold: .25 });
  $$('[data-draw]').forEach(n => io.observe(n));
  let rz = 0; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(relayout, 120); });
  desk.addEventListener('change', relayout);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { fitHero(); sizeGrid(); wiresDirty = true; mqW = 0; drawClose(); measure(); });
  // nodes animate in; keep wires glued while they do, then run the first render
  const t0 = performance.now(); (function glue() { wiresDirty = true; if (performance.now() - t0 < 1800) requestAnimationFrame(glue); })();
  // The page opens on the finished desert clip, already playing; the graph's own run starts with the next scene.
  if (reduce) generate();
  else {
    P.mode = 'video'; pick('model', 'video'); applyMode();
    if (updateGraph()) { statusEl.textContent = t('st_done'); barEl.style.width = '100%'; finish(); }
  }
  typePrompt(true);
  requestAnimationFrame(frame);
})();
