import { useState } from 'react';
import { 
  Building2, 
  Database, 
  Users, 
  Share2, 
  Briefcase, 
  Target, 
  DollarSign, 
  ShoppingCart, 
  Percent,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  TrendingUp,
  BarChart3,
  Calculator
} from 'lucide-react';
import './App.css';

const questions = [
  {
    id: 'isOwner',
    title: "Siz biznes egasimisiz?",
    icon: <Building2 size={28} />,
    type: 'choice',
    options: [
      { label: "Ha, biznes egasiman", value: true },
      { label: "Yo'q, menejerman", value: false }
    ]
  },
  {
    id: 'hasCRM',
    title: "Sizda CRM tizimi mavjudmi?",
    icon: <Database size={28} />,
    type: 'choice',
    options: [
      { label: "Ha, mavjud", value: true },
      { label: "Yo'q", value: false }
    ]
  },
  {
    id: 'hasSalesDept',
    title: "Alohida sotuv bo'limi (Menejerlar) bormi?",
    icon: <Users size={28} />,
    type: 'choice',
    options: [
      { label: "Ha, jamoam bor", value: true },
      { label: "Yo'q, o'zim sotaman", value: false }
    ]
  },
  {
    id: 'socialMediaStatus',
    title: "Ijtimoiy tarmoqlaringiz holati qanday? (Upakovka)",
    icon: <Share2 size={28} />,
    type: 'choice',
    options: [
      { label: "Zo'r holatda", value: 'good' },
      { label: "O'rtacha", value: 'average' },
      { label: "Endi boshladik/Yomon", value: 'bad' }
    ]
  },
  {
    id: 'industry',
    title: "Biznesingiz qaysi sohada?",
    icon: <Briefcase size={28} />,
    type: 'text',
    placeholder: "Masalan: Ta'lim, Savdo, Xizmat ko'rsatish..."
  },
  {
    id: 'adPlatform',
    title: "Asosiy reklama platformangiz?",
    icon: <Target size={28} />,
    type: 'choice',
    options: [
      { label: "Instagram", value: 'Instagram' },
      { label: "Facebook", value: 'Facebook' },
      { label: "Telegram", value: 'Telegram' },
      { label: "Google / Boshqa", value: 'Boshqa' }
    ]
  },
  {
    id: 'revenueGoal',
    title: "Oylik DAROMAD maqsadingiz qancha?",
    icon: <DollarSign size={28} />,
    type: 'number',
    prefix: "$",
    placeholder: "10000"
  },
  {
    id: 'avgCheck',
    title: "O'rtacha chek qancha?",
    icon: <ShoppingCart size={28} />,
    type: 'number',
    prefix: "$",
    placeholder: "60"
  },
  {
    id: 'conversion',
    title: "Sotuv konversiyasi necha foiz?",
    icon: <Percent size={28} />,
    type: 'number',
    prefix: "%",
    placeholder: "30"
  }
];

function App() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);

  const handleChoice = (id, value) => {
    setAnswers(prev => ({ ...prev, [id]: value }));
    setTimeout(() => {
      handleNext();
    }, 400);
  };

  const handleInputChange = (id, value) => {
    setAnswers(prev => ({ ...prev, [id]: value }));
  };

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      setShowResult(true);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const currentQ = questions[currentStep];
  const isAnswered = answers[currentQ.id] !== undefined && answers[currentQ.id] !== '';

  const renderResult = () => {
    const revGoal = Number(answers.revenueGoal) || 0;
    const avgCheck = Number(answers.avgCheck) || 1; // prevent div by zero
    const conv = Number(answers.conversion) || 1;

    const reqCustomers = Math.ceil(revGoal / avgCheck);
    const reqLeads = Math.ceil(reqCustomers / (conv / 100));
    
    // Benchmarks
    const minBudget = Math.ceil(reqLeads * 0.8);
    const maxBudget = Math.ceil(reqLeads * 1.5);

    const hasCRM = answers.hasCRM;
    const hasSales = answers.hasSalesDept;

    return (
      <div className="dashboard">
        <div className="dashboard-header">
          <h2 className="app-title">Marketing va Byudjet Auditi</h2>
          <p className="app-subtitle">Sizning biznesingiz uchun maxsus hisobot</p>
        </div>

        <div className="dashboard-grid">
          {/* Funnel Metric */}
          <div className="metric-card">
            <div className="metric-header">
              <Users size={20} className="text-accent-gold" />
              <span>Kerakli mijozlar</span>
            </div>
            <div className="metric-value">{reqCustomers} <span style={{fontSize: '1rem', color: 'var(--text-secondary)'}}>ta</span></div>
            <div className="metric-subtext">Maqsad: ${revGoal} / Chek: ${avgCheck}</div>
          </div>

          <div className="metric-card">
            <div className="metric-header">
              <Target size={20} className="text-accent-gold" />
              <span>Kerakli lidlar (So'rov)</span>
            </div>
            <div className="metric-value highlight">{reqLeads} <span style={{fontSize: '1rem', color: 'var(--text-secondary)'}}>ta</span></div>
            <div className="metric-subtext">Konversiya: {conv}%</div>
          </div>

          {/* Budget Metric */}
          <div className="metric-card" style={{ gridColumn: '1 / -1' }}>
            <div className="metric-header">
              <Calculator size={20} className="text-accent-gold" />
              <span>Taxminiy Reklama Byudjeti ({answers.adPlatform})</span>
            </div>
            <div style={{ display: 'flex', gap: '2rem', marginTop: '1rem' }}>
              <div>
                <div className="metric-subtext">Minimal</div>
                <div className="metric-value">${minBudget}</div>
              </div>
              <div style={{width: '2px', background: 'var(--border-light)'}}></div>
              <div>
                <div className="metric-subtext">Optimal</div>
                <div className="metric-value highlight">${maxBudget}</div>
              </div>
            </div>
            <div className="metric-subtext" style={{marginTop: '1rem'}}>
              *O'rtacha lid narxi $0.8 - $1.5 deb olindi (Benchmark)
            </div>
          </div>
        </div>

        {/* Warnings */}
        {(!hasCRM || !hasSales) && (
          <div className="warning-box">
            <div className="warning-title">
              <AlertTriangle size={24} />
              Muhim Ogohlantirishlar (Samaradorlik jarimasi)
            </div>
            <ul className="list-items" style={{marginTop: '1rem'}}>
              {!hasCRM && <li>CRM yo'qligi sababli yo'qotishlar (+20% qimmatlashish ehtimoli)</li>}
              {!hasSales && <li>Sotuvchilar yo'qligi sababli past konversiya (+20% ehtimoliy pasayish)</li>}
            </ul>
            <p style={{marginTop: '1rem', color: 'var(--text-secondary)', fontSize: '0.95rem'}}>
              Sizda tizim to'liq bo'lmagani uchun real byudjet aslida mo'ljaldagidan 40% gacha qimmatroq tushishi mumkin.
            </p>
          </div>
        )}

        {/* Recommendations */}
        <div className="recommendations-box">
          <div className="recommendation-title">
            <Lightbulb size={24} />
            Tavsiyalar
          </div>
          <ul className="list-items" style={{marginTop: '1rem'}}>
            {!hasCRM && <li>CRM tizimi (AmoCRM yoki Bitrix24) o'rnating, bu byudjetni sezilarli darajada tejaydi.</li>}
            {!hasSales && <li>Lidlar kuyib ketmasligi uchun alohida professional sotuv menejeri yollang.</li>}
            <li>Reklamani kichik summa (Test) bilan boshlab, CPL (Cost Per Lead - bitta lid narxi) ni aniqlab oling.</li>
            {answers.socialMediaStatus !== 'good' && <li>Ijtimoiy tarmoqlar upakovkasini yaxshilang, bu mijoz ishonchini oshiradi.</li>}
          </ul>
        </div>

        <div style={{textAlign: 'center', marginTop: '3rem'}}>
          <button 
            className="btn-secondary" 
            onClick={() => {
              setShowResult(false);
              setCurrentStep(0);
              setAnswers({});
            }}
          >
            Boshidan boshlash
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="app-container">
      <div className="glass-card">
        {!showResult ? (
          <>
            <div className="app-header">
              <h1 className="app-title">Biznes Audit</h1>
              <p className="app-subtitle">Savollarga javob bering va o'z biznesingizning moliyaviy, marketing va byudjet tahlilini oling.</p>
            </div>

            <div className="progress-container">
              <div 
                className="progress-bar" 
                style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
              ></div>
            </div>

            <div className="question-block animate-fade-in" key={currentQ.id}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ color: 'var(--accent-gold)' }}>{currentQ.icon}</div>
                <h2 className="question-title" style={{marginBottom: 0}}>{currentQ.title}</h2>
              </div>

              {currentQ.type === 'choice' && (
                <div className="options-grid">
                  {currentQ.options.map((opt, idx) => (
                    <button
                      key={idx}
                      className={`option-btn ${answers[currentQ.id] === opt.value ? 'selected' : ''}`}
                      onClick={() => handleChoice(currentQ.id, opt.value)}
                    >
                      {answers[currentQ.id] === opt.value && <CheckCircle2 size={18} />}
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}

              {(currentQ.type === 'text' || currentQ.type === 'number') && (
                <div className="input-group animate-slide-right">
                  <div className="input-wrapper">
                    {currentQ.prefix && (
                      <span className="input-prefix">{currentQ.prefix}</span>
                    )}
                    <input
                      type={currentQ.type}
                      className={`input-field ${currentQ.prefix ? 'with-prefix' : ''}`}
                      placeholder={currentQ.placeholder}
                      value={answers[currentQ.id] || ''}
                      onChange={(e) => handleInputChange(currentQ.id, e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && isAnswered) handleNext();
                      }}
                      autoFocus
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="nav-buttons">
              <button 
                className="btn-secondary" 
                onClick={handlePrev}
                style={{ visibility: currentStep === 0 ? 'hidden' : 'visible' }}
              >
                <ArrowLeft size={20} /> Orqaga
              </button>
              
              <button 
                className="btn-primary" 
                onClick={handleNext}
                disabled={!isAnswered && currentQ.type !== 'choice'} // choices auto advance mostly
              >
                {currentStep === questions.length - 1 ? 'Natijani ko\'rish' : 'Keyingisi'} <ArrowRight size={20} />
              </button>
            </div>
          </>
        ) : (
          renderResult()
        )}
      </div>
    </div>
  );
}

export default App;
