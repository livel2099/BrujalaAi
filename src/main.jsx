import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  BookOpen,
  Brain,
  CheckCircle2,
  Clipboard,
  ClipboardCheck,
  Compass,
  Eye,
  FileSearch,
  HeartHandshake,
  Info,
  Link as LinkIcon,
  Lock,
  Menu,
  RefreshCcw,
  Scale,
  Search,
  ShieldCheck,
  Sparkles,
  Trash2,
  X
} from 'lucide-react';
import './styles.css';

const BRAND = {
  product: 'BrújulaAI',
  maker: 'LIVEL',
  logo: '/livel-fundador.jpeg',
  tagline: 'Orientación humana contra el caos informativo'
};

const sampleTexts = [
  {
    label: 'IA y empleo',
    text: 'La inteligencia artificial va a eliminar todos los trabajos en menos de dos años. Las empresas ya no necesitarán empleados humanos y millones de personas quedarán sin futuro.'
  },
  {
    label: 'Crisis económica',
    text: 'URGENTE: según fuentes internas, el sistema económico podría colapsar esta semana. Sacá tu dinero ahora antes de que sea demasiado tarde.'
  },
  {
    label: 'Tecnología y sociedad',
    text: 'Un nuevo informe sugiere que la automatización podría transformar muchas tareas laborales, aunque el impacto dependerá del sector, la educación y las políticas de adaptación.'
  }
];

const learningGuides = [
  {
    title: 'Pausá antes de compartir',
    description: 'Los mensajes diseñados para acelerar una reacción suelen usar miedo, enojo o urgencia.',
    icon: HeartHandshake
  },
  {
    title: 'Buscá la fuente original',
    description: 'Verificá autor, fecha, documento completo, institución y metodología antes de tomarlo como referencia.',
    icon: Search
  },
  {
    title: 'Separá hechos de opiniones',
    description: 'Una afirmación puede incluir datos reales y, al mismo tiempo, una interpretación exagerada.',
    icon: Brain
  },
  {
    title: 'Cuidá el contexto',
    description: 'Las predicciones sobre economía, salud, política o empleo necesitan fechas, límites y comparación.',
    icon: Scale
  }
];

const sourceTypes = [
  'Organismos públicos oficiales',
  'Universidades y centros de investigación',
  'Medios con historial editorial verificable',
  'Informes técnicos con metodología clara',
  'Especialistas identificables y con trayectoria'
];

const redFlags = [
  'Promete certezas absolutas sobre temas complejos.',
  'Pide actuar o reenviar de inmediato.',
  'No muestra autor, fecha ni fuente original.',
  'Usa enemigos difusos o frases imposibles de comprobar.',
  'Mezcla datos reales con conclusiones extremas.'
];

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

function normalizeText(value) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function pushSignal(signals, signal) {
  if (!signals.some((item) => item.type === signal.type)) {
    signals.push(signal);
  }
}

function analyzeText(input) {
  const text = input.trim();
  if (!text) return null;

  const normalized = normalizeText(text);
  const signals = [];
  let risk = 24;

  const alarmWords = [
    'urgente',
    'colapsar',
    'todos',
    'nunca',
    'siempre',
    'eliminar',
    'sin futuro',
    'demasiado tarde',
    'ya no',
    'millones',
    'nadie',
    'crisis total'
  ];
  const foundAlarmWords = alarmWords.filter((word) => normalized.includes(word));
  if (foundAlarmWords.length > 0) {
    risk += Math.min(34, foundAlarmWords.length * 8);
    pushSignal(signals, {
      type: 'Lenguaje alarmista',
      severity: 'Alta',
      description: 'Usa expresiones que pueden generar miedo o reacción inmediata antes de permitir una evaluación tranquila.',
      recommendation: 'Leé el mensaje sin urgencia y buscá evidencia externa antes de compartirlo.'
    });
  }

  const hasSource = /(fuente|informe|estudio|universidad|ministerio|organismo|paper|reporte|segun|datos|metodologia|investigacion)/i.test(normalized);
  if (!hasSource) {
    risk += 20;
    pushSignal(signals, {
      type: 'Falta de fuentes claras',
      severity: 'Media',
      description: 'No se identifican fuentes verificables, autores, instituciones o datos concretos.',
      recommendation: 'Pedí fuente original, fecha, autor y documento completo.'
    });
  }

  const absoluteClaims = ['todos', 'nadie', 'siempre', 'nunca', 'el 100%', 'sin excepcion', 'todo el mundo'];
  const foundAbsolute = absoluteClaims.filter((word) => normalized.includes(word));
  if (foundAbsolute.length > 0) {
    risk += 16;
    pushSignal(signals, {
      type: 'Generalización extrema',
      severity: 'Media',
      description: 'Presenta un escenario absoluto. Los temas sociales, económicos y tecnológicos suelen tener matices.',
      recommendation: 'Buscá datos segmentados por país, sector, fecha y población afectada.'
    });
  }

  const hasNuance = /(podria|podrian|dependera|segun|sugiere|posible|probable|aunque|depende|metodologia|parcial|contexto)/i.test(normalized);
  if (hasNuance) {
    risk -= 18;
    pushSignal(signals, {
      type: 'Presencia de matices',
      severity: 'Baja',
      description: 'Reconoce incertidumbre, condiciones o límites. Eso suele mejorar la calidad inicial del mensaje.',
      recommendation: 'Verificá que los matices estén respaldados por datos y no sean solo apariencia de neutralidad.'
    });
  }

  const hasCallToAction = /(comparti|reenvia|saca tu dinero|hacelo ahora|no esperes|antes de que|difundi|copia y pega)/i.test(normalized);
  if (hasCallToAction) {
    risk += 18;
    pushSignal(signals, {
      type: 'Llamado urgente a actuar',
      severity: 'Alta',
      description: 'Intenta acelerar una decisión. En información sensible conviene verificar antes de actuar o compartir.',
      recommendation: 'Esperá, consultá fuentes oficiales y evitá decisiones financieras, médicas o legales basadas solo en este mensaje.'
    });
  }

  const sensitiveTopic = /(salud|medic|finanza|dinero|banco|seguridad|legal|denuncia|eleccion|politica|crisis)/i.test(normalized);
  if (sensitiveTopic) {
    risk += 8;
    pushSignal(signals, {
      type: 'Tema sensible',
      severity: 'Media',
      description: 'El contenido toca decisiones que pueden afectar bienestar, dinero, seguridad o derechos.',
      recommendation: 'Contrastá con fuentes oficiales o profesionales calificados antes de tomar decisiones.'
    });
  }

  const finalRisk = Math.max(5, Math.min(95, risk));
  const category = finalRisk >= 70
    ? 'Riesgo alto de manipulación'
    : finalRisk >= 40
      ? 'Riesgo moderado'
      : 'Riesgo bajo inicial';
  const confidence = finalRisk >= 70
    ? 'Baja confiabilidad inicial'
    : finalRisk >= 40
      ? 'Requiere verificación'
      : 'Confiabilidad razonable inicial';

  const facts = [];
  const opinions = [];
  const assumptions = [];

  if (/ia|inteligencia artificial|automatizacion/i.test(normalized)) {
    facts.push('El contenido trata sobre inteligencia artificial, automatización o cambio tecnológico.');
    assumptions.push('Puede estar extrapolando impactos futuros sin suficiente contexto.');
  }
  if (/trabajo|empleo|despido|empleados|laboral/i.test(normalized)) {
    facts.push('El texto vincula tecnología o crisis con empleo y condiciones laborales.');
  }
  if (/colapsar|crisis|economia|economico|dinero/i.test(normalized)) {
    facts.push('El texto aborda una situación económica sensible o potencialmente alarmante.');
    assumptions.push('Puede estar presentando un escenario extremo sin explicar datos, plazos o metodología.');
  }
  if (foundAlarmWords.length > 0) {
    opinions.push('El tono emocional del mensaje sugiere una interpretación alarmista de los hechos.');
  }
  if (hasNuance) {
    facts.push('El texto reconoce condiciones, incertidumbre o dependencia del contexto.');
  }
  if (facts.length === 0) {
    facts.push('El contenido contiene afirmaciones que deberían verificarse con fuentes externas antes de aceptarse.');
  }
  if (opinions.length === 0) {
    opinions.push('Parte del contenido puede ser interpretación, encuadre editorial o predicción.');
  }
  if (assumptions.length === 0) {
    assumptions.push('Falta revisar si la afirmación se sostiene con datos actualizados, fuentes confiables y contexto suficiente.');
  }
  if (signals.length === 0) {
    pushSignal(signals, {
      type: 'Sin alertas fuertes',
      severity: 'Baja',
      description: 'No aparecen señales evidentes de urgencia, generalización o falta total de contexto.',
      recommendation: 'Aun así, verificá fuente, fecha y alcance antes de compartir.'
    });
  }

  return {
    risk: finalRisk,
    category,
    confidence,
    signals,
    facts,
    opinions,
    assumptions,
    humanSummary: finalRisk >= 70
      ? 'Este contenido debería leerse con mucha cautela. Muestra señales típicas de mensajes diseñados para generar miedo o urgencia.'
      : finalRisk >= 40
        ? 'Este contenido puede contener información útil, pero necesita verificación y más contexto antes de compartirse.'
        : 'El contenido parece más equilibrado que un mensaje alarmista, aunque conviene revisar fuente, fecha y contexto.',
    nextSteps: [
      'Buscar la fuente original del contenido.',
      'Comparar la afirmación con al menos dos fuentes confiables e independientes.',
      'Revisar fecha, autor, metodología y contexto.',
      'Evitar compartir si el mensaje genera urgencia emocional pero no aporta evidencia.'
    ]
  };
}

function formatAnalysis(analysis) {
  return [
    `Resultado: ${analysis.category}`,
    `Riesgo estimado: ${analysis.risk}%`,
    `Confiabilidad: ${analysis.confidence}`,
    '',
    analysis.humanSummary,
    '',
    'Señales detectadas:',
    ...analysis.signals.map((signal) => `- ${signal.type}: ${signal.recommendation}`),
    '',
    'Próximos pasos:',
    ...analysis.nextSteps.map((step) => `- ${step}`)
  ].join('\n');
}

function Pill({ children, tone = 'slate' }) {
  return <span className={`pill pill-${tone}`}>{children}</span>;
}

function IconButton({ label, children, onClick, className = '' }) {
  return (
    <button type="button" aria-label={label} title={label} onClick={onClick} className={cx('icon-button', className)}>
      {children}
    </button>
  );
}

function Button({ children, variant = 'primary', onClick, className = '' }) {
  return (
    <button type="button" onClick={onClick} className={cx('btn', `btn-${variant}`, className)}>
      {children}
    </button>
  );
}

function Panel({ children, className = '' }) {
  return <section className={cx('panel', className)}>{children}</section>;
}

function SectionTitle({ icon: Icon, title, description }) {
  return (
    <div className="section-title">
      <div className="section-icon"><Icon size={20} /></div>
      <div>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
    </div>
  );
}

function RiskMeter({ value }) {
  const label = value >= 70 ? 'Alto' : value >= 40 ? 'Moderado' : 'Bajo';
  const tone = value >= 70 ? 'danger' : value >= 40 ? 'warning' : 'good';

  return (
    <div className="risk-meter">
      <div className="risk-head">
        <span>Riesgo estimado</span>
        <strong>{label} · {value}%</strong>
      </div>
      <div className="risk-track" aria-hidden="true">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.55 }}
          className={`risk-fill ${tone}`}
        />
      </div>
      <small>Orientación inicial. No reemplaza verificación humana ni fuentes oficiales.</small>
    </div>
  );
}

function MiniList({ icon: Icon, title, items }) {
  return (
    <div className="mini-list">
      <h4><Icon size={16} /> {title}</h4>
      {items.map((item) => <p key={item}>{item}</p>)}
    </div>
  );
}

function ResultPanel({ analysis, hasDraftChanges, onCopy, copied }) {
  if (!analysis) {
    return (
      <Panel className="result-panel empty-panel">
        <Compass size={44} />
        <h2>Ingresá un contenido para comenzar</h2>
        <p>BrújulaAI te ayuda a detectar señales de urgencia, falta de fuentes y generalizaciones antes de compartir.</p>
      </Panel>
    );
  }

  const riskTone = analysis.risk >= 70 ? 'red' : analysis.risk >= 40 ? 'amber' : 'green';

  return (
    <Panel className="result-panel">
      <div className="result-toolbar">
        <div>
          <span className="eyebrow">Resultado</span>
          <h2>Lectura orientativa</h2>
        </div>
        <IconButton label={copied ? 'Resultado copiado' : 'Copiar resultado'} onClick={onCopy}>
          {copied ? <ClipboardCheck size={19} /> : <Clipboard size={19} />}
        </IconButton>
      </div>

      <div className="pill-row">
        <Pill tone={riskTone}>{analysis.category}</Pill>
        <Pill tone="blue">{analysis.confidence}</Pill>
        {hasDraftChanges && <Pill tone="amber">Hay cambios sin analizar</Pill>}
      </div>

      <RiskMeter value={analysis.risk} />

      <div className="human-box">
        <HeartHandshake size={20} />
        <div>
          <strong>Resumen humano</strong>
          <p>{analysis.humanSummary}</p>
        </div>
      </div>

      <div>
        <h3 className="subhead"><AlertTriangle size={19} /> Señales detectadas</h3>
        <div className="signal-list">
          {analysis.signals.map((signal, index) => (
            <div className="signal" key={`${signal.type}-${index}`}>
              <div className="signal-head">
                <strong>{signal.type}</strong>
                <Pill tone={signal.severity === 'Alta' ? 'red' : signal.severity === 'Media' ? 'amber' : 'green'}>{signal.severity}</Pill>
              </div>
              <p>{signal.description}</p>
              <small>{signal.recommendation}</small>
            </div>
          ))}
        </div>
      </div>

      <div className="three-cols">
        <MiniList icon={CheckCircle2} title="Hechos" items={analysis.facts} />
        <MiniList icon={Eye} title="Opiniones" items={analysis.opinions} />
        <MiniList icon={Sparkles} title="Supuestos" items={analysis.assumptions} />
      </div>

      <div className="steps-box">
        <h3><Compass size={19} /> Próximos pasos</h3>
        {analysis.nextSteps.map((step) => <p key={step}>{step}</p>)}
      </div>
    </Panel>
  );
}

function AnalyzerView() {
  const [input, setInput] = useState(sampleTexts[0].text);
  const [submittedText, setSubmittedText] = useState(sampleTexts[0].text);
  const [copied, setCopied] = useState(false);
  const analysis = useMemo(() => analyzeText(submittedText), [submittedText]);
  const hasDraftChanges = input.trim() !== submittedText.trim();

  const submitAnalysis = () => {
    setSubmittedText(input.trim());
    setCopied(false);
  };

  const clearInput = () => {
    setInput('');
    setSubmittedText('');
    setCopied(false);
  };

  const useSample = (sample) => {
    setInput(sample.text);
    setSubmittedText(sample.text);
    setCopied(false);
  };

  const copyResult = async () => {
    if (!analysis || !navigator.clipboard) return;
    await navigator.clipboard.writeText(formatAnalysis(analysis));
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <section className="workspace-head">
        <div>
          <span className="eyebrow">Herramienta pública</span>
          <h1>Analizá un mensaje antes de creerlo o compartirlo</h1>
          <p>Pegá una noticia, posteo o texto viral. Recibí una lectura inicial con señales de alerta, puntos a verificar y pasos concretos.</p>
        </div>
        <div className="brand-lockup" aria-label="Desarrollado por LIVEL">
          <img src={BRAND.logo} alt="LIVEL" />
          <div>
            <span>por</span>
            <strong>{BRAND.maker}</strong>
          </div>
        </div>
      </section>

      <section className="analysis-grid">
        <Panel>
          <SectionTitle
            icon={FileSearch}
            title="Contenido a revisar"
            description="No pegues datos personales, contraseñas, documentos privados ni información sensible."
          />
          <div className="sample-row" aria-label="Ejemplos para probar">
            {sampleTexts.map((sample) => (
              <button type="button" key={sample.label} onClick={() => useSample(sample)}>
                {sample.label}
              </button>
            ))}
          </div>
          <textarea
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Pegá acá el contenido a analizar..."
            aria-label="Contenido a analizar"
          />
          <div className="note-row">
            <small>El análisis se calcula en tu navegador y funciona como orientación inicial.</small>
            <div className="action-row">
              <Button variant="secondary" onClick={clearInput}>
                <Trash2 size={17} /> Limpiar
              </Button>
              <Button onClick={submitAnalysis}>
                <RefreshCcw size={17} /> Analizar
              </Button>
            </div>
          </div>
        </Panel>

        <ResultPanel
          analysis={analysis}
          hasDraftChanges={hasDraftChanges}
          onCopy={copyResult}
          copied={copied}
        />
      </section>

      <section className="assurance-strip" aria-label="Criterios de uso seguro">
        <div><Lock size={18} /><span>Privacidad primero</span></div>
        <div><ShieldCheck size={18} /><span>Sin juicios absolutos</span></div>
        <div><LinkIcon size={18} /><span>Verificación con fuentes</span></div>
      </section>
    </motion.div>
  );
}

function LearningView() {
  return (
    <motion.section initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="two-grid">
      <Panel>
        <SectionTitle
          icon={BookOpen}
          title="Guía de lectura crítica"
          description="Hábitos simples para revisar información sin formación técnica."
        />
        <div className="guide-grid">
          {learningGuides.map((guide) => (
            <div className="guide" key={guide.title}>
              <guide.icon size={24} />
              <h3>{guide.title}</h3>
              <p>{guide.description}</p>
            </div>
          ))}
        </div>
      </Panel>

      <Panel>
        <SectionTitle
          icon={Compass}
          title="Método Brújula"
          description="Una secuencia corta para bajar la ansiedad y decidir mejor."
        />
        <div className="method-grid">
          {[
            ['1', 'Pausar', 'No reacciones de inmediato ante mensajes que buscan miedo, enojo o urgencia.'],
            ['2', 'Identificar', 'Separá qué se afirma, quién lo dice, cuándo lo dice y con qué evidencia.'],
            ['3', 'Contrastar', 'Compará con fuentes confiables, independientes y actualizadas.'],
            ['4', 'Decidir', 'Compartí, guardá, ignorá o pedí ayuda según el nivel de confiabilidad.']
          ].map(([number, title, text]) => (
            <div key={title}>
              <strong>{number}</strong>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </Panel>
    </motion.section>
  );
}

function SourcesView() {
  return (
    <motion.section initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="two-grid">
      <Panel>
        <SectionTitle
          icon={LinkIcon}
          title="Fuentes recomendadas"
          description="Usá estas categorías como punto de partida antes de confiar en una afirmación."
        />
        <div className="source-list">
          {sourceTypes.map((source) => (
            <div key={source}>
              <CheckCircle2 size={18} />
              <span>{source}</span>
            </div>
          ))}
        </div>
      </Panel>

      <Panel>
        <SectionTitle
          icon={AlertTriangle}
          title="Señales de alerta"
          description="Patrones frecuentes en mensajes que intentan manipular o acelerar decisiones."
        />
        <div className="source-list warning-list">
          {redFlags.map((flag) => (
            <div key={flag}>
              <AlertTriangle size={18} />
              <span>{flag}</span>
            </div>
          ))}
        </div>
      </Panel>
    </motion.section>
  );
}

function PrivacyView() {
  return (
    <motion.section initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="two-grid">
      <Panel>
        <SectionTitle
          icon={Lock}
          title="Privacidad y cuidado"
          description="La herramienta está pensada para revisar texto, no para procesar información personal."
        />
        {[
          ['No subas datos sensibles', 'Evitá nombres completos, teléfonos, documentos, direcciones, contraseñas, historias clínicas o datos financieros privados.'],
          ['Orientación, no sentencia', 'BrújulaAI muestra señales de riesgo y próximos pasos. No declara verdades absolutas.'],
          ['Temas delicados', 'En salud, seguridad, finanzas o asuntos legales, contrastá con fuentes oficiales y profesionales calificados.']
        ].map(([title, text]) => (
          <div className="ethic-item" key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </Panel>

      <Panel className="calm-panel">
        <Info size={28} />
        <h2>Una brújula, no un juez</h2>
        <p>El objetivo es ayudarte a hacer mejores preguntas, reconocer señales problemáticas y verificar con calma antes de actuar.</p>
        <div className="calm-note">
          <ShieldCheck size={20} />
          <span>Si un mensaje te exige actuar ya, ese apuro también es información.</span>
        </div>
      </Panel>
    </motion.section>
  );
}

function App() {
  const [activeTab, setActiveTab] = useState('analizar');
  const [mobileOpen, setMobileOpen] = useState(false);

  const tabs = [
    { id: 'analizar', label: 'Analizar', icon: FileSearch },
    { id: 'aprender', label: 'Aprender', icon: BookOpen },
    { id: 'fuentes', label: 'Fuentes', icon: LinkIcon },
    { id: 'privacidad', label: 'Privacidad', icon: Lock }
  ];

  const changeTab = (id) => {
    setActiveTab(id);
    setMobileOpen(false);
  };

  return (
    <div className="app">
      <header className="topbar">
        <button type="button" className="brand" onClick={() => changeTab('analizar')} aria-label="Ir al analizador">
          <div className="brand-mark"><Compass size={24} /></div>
          <div>
            <div className="brand-row">
              <span>{BRAND.product}</span>
              <Pill tone="blue">por {BRAND.maker}</Pill>
            </div>
            <p>{BRAND.tagline}</p>
          </div>
        </button>

        <nav className="desktop-nav" aria-label="Navegación principal">
          {tabs.map((tab) => (
            <button
              type="button"
              key={tab.id}
              onClick={() => changeTab(tab.id)}
              className={activeTab === tab.id ? 'active' : ''}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        <IconButton label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setMobileOpen(!mobileOpen)} className="mobile-menu">
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </IconButton>
      </header>

      {mobileOpen && (
        <nav className="mobile-nav" aria-label="Navegación móvil">
          {tabs.map((tab) => (
            <button type="button" key={tab.id} onClick={() => changeTab(tab.id)} className={activeTab === tab.id ? 'active' : ''}>
              <tab.icon size={17} /> {tab.label}
            </button>
          ))}
        </nav>
      )}

      <main>
        {activeTab === 'analizar' && <AnalyzerView />}
        {activeTab === 'aprender' && <LearningView />}
        {activeTab === 'fuentes' && <SourcesView />}
        {activeTab === 'privacidad' && <PrivacyView />}
      </main>

      <footer>
        <span>BrújulaAI</span>
        <span>Desarrollado por LIVEL</span>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
