/* Área do Embaixador v2: telas do dash de marketing (index.html do
   repositório dash-de-mkt) + abas novas (comunicados, roteiros, vídeos,
   indicações, dúvidas) e a Área do Marketing. */
const {
  useState,
  createContext,
  useContext,
  useEffect,
  useRef
} = React;

/* ---------- Cores e estilos base do dash ---------- */
const NB = {
  petroleo: '#002D72',
  azul: '#0072CE',
  azulClaro: '#41B6E6',
  roxo: '#6431E2',
  pink: '#FF40B3',
  amarelo: '#FFE800',
  gelo: '#B8CCEA',
  /* neutros da interface */
  bg: '#F4F7FC',
  card: '#FFFFFF',
  col: '#FAFBFD',
  bd: '#E8EDF5',
  bdSoft: '#EFF3F9',
  txt: '#0B2A5C',
  mut: '#7B879B',
  mut2: '#A9B4C6',
  navy1: '#0B2A5C',
  navy2: '#071E45'
};
const lbl = {
  fontSize: 11,
  fontWeight: 500,
  color: NB.mut2,
  textTransform: 'uppercase',
  letterSpacing: '0.09em',
  display: 'block',
  marginBottom: 7
};
const inp = {
  background: '#fff',
  border: '1px solid ' + NB.bd,
  borderRadius: 10,
  padding: '11px 14px',
  fontSize: 14,
  color: NB.txt,
  width: '100%',
  outline: 'none'
};

/* ---------- Ícones e logo ---------- */
const sw = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round'
};
const IArrowL = ({
  s = 14
}) => /*#__PURE__*/React.createElement("svg", {
  width: s,
  height: s,
  viewBox: "0 0 24 24",
  ...sw
}, /*#__PURE__*/React.createElement("line", {
  x1: "20",
  y1: "12",
  x2: "5",
  y2: "12"
}), /*#__PURE__*/React.createElement("polyline", {
  points: "11 6 5 12 11 18"
}));
const IFile = ({
  s = 15
}) => /*#__PURE__*/React.createElement("svg", {
  width: s,
  height: s,
  viewBox: "0 0 24 24",
  ...sw
}, /*#__PURE__*/React.createElement("path", {
  d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
}), /*#__PURE__*/React.createElement("polyline", {
  points: "14 2 14 8 20 8"
}));
const IExt = ({
  s = 13
}) => /*#__PURE__*/React.createElement("svg", {
  width: s,
  height: s,
  viewBox: "0 0 24 24",
  ...sw
}, /*#__PURE__*/React.createElement("path", {
  d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"
}), /*#__PURE__*/React.createElement("polyline", {
  points: "15 3 21 3 21 9"
}), /*#__PURE__*/React.createElement("line", {
  x1: "10",
  y1: "14",
  x2: "21",
  y2: "3"
}));
const IGlobe = ({
  s = 15
}) => /*#__PURE__*/React.createElement("svg", {
  width: s,
  height: s,
  viewBox: "0 0 24 24",
  ...sw
}, /*#__PURE__*/React.createElement("circle", {
  cx: "12",
  cy: "12",
  r: "9.5"
}), /*#__PURE__*/React.createElement("ellipse", {
  cx: "12",
  cy: "12",
  rx: "4",
  ry: "9.5"
}), /*#__PURE__*/React.createElement("line", {
  x1: "2.5",
  y1: "12",
  x2: "21.5",
  y2: "12"
}));
const ICheck = ({
  s = 15
}) => /*#__PURE__*/React.createElement("svg", {
  width: s,
  height: s,
  viewBox: "0 0 24 24",
  ...sw,
  strokeWidth: "2.6"
}, /*#__PURE__*/React.createElement("polyline", {
  points: "20 6 9 17 4 12"
}));
const IStamp = ({
  s = 18
}) => /*#__PURE__*/React.createElement("svg", {
  width: s,
  height: s,
  viewBox: "0 0 24 24",
  ...sw
}, /*#__PURE__*/React.createElement("path", {
  d: "M5 21h14"
}), /*#__PURE__*/React.createElement("path", {
  d: "M4 17.5h16v-1a2 2 0 0 0-2-2h-3.2l.6-4.3A3.4 3.4 0 0 0 12 6.2a3.4 3.4 0 0 0-3.4 4l.6 4.3H6a2 2 0 0 0-2 2z"
}));
const IDown = ({
  s = 13
}) => /*#__PURE__*/React.createElement("svg", {
  width: s,
  height: s,
  viewBox: "0 0 24 24",
  ...sw
}, /*#__PURE__*/React.createElement("path", {
  d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
}), /*#__PURE__*/React.createElement("polyline", {
  points: "7 10 12 15 17 10"
}), /*#__PURE__*/React.createElement("line", {
  x1: "12",
  y1: "15",
  x2: "12",
  y2: "3"
}));
const ICamera = ({
  s = 16
}) => /*#__PURE__*/React.createElement("svg", {
  width: s,
  height: s,
  viewBox: "0 0 24 24",
  ...sw
}, /*#__PURE__*/React.createElement("path", {
  d: "M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"
}), /*#__PURE__*/React.createElement("circle", {
  cx: "12",
  cy: "13",
  r: "4"
}));
const IHome = ({
  s = 16
}) => /*#__PURE__*/React.createElement("svg", {
  width: s,
  height: s,
  viewBox: "0 0 24 24",
  ...sw
}, /*#__PURE__*/React.createElement("path", {
  d: "M3 10.5 12 3l9 7.5"
}), /*#__PURE__*/React.createElement("path", {
  d: "M5 9.5V21h14V9.5"
}));
const IMega = ({
  s = 16
}) => /*#__PURE__*/React.createElement("svg", {
  width: s,
  height: s,
  viewBox: "0 0 24 24",
  ...sw
}, /*#__PURE__*/React.createElement("path", {
  d: "M3 11v2a1 1 0 0 0 1 1h3l6 4V6L7 10H4a1 1 0 0 0-1 1z"
}), /*#__PURE__*/React.createElement("path", {
  d: "M17 9a4 4 0 0 1 0 6"
}));
const IPen = ({
  s = 16
}) => /*#__PURE__*/React.createElement("svg", {
  width: s,
  height: s,
  viewBox: "0 0 24 24",
  ...sw
}, /*#__PURE__*/React.createElement("path", {
  d: "M12 20h9"
}), /*#__PURE__*/React.createElement("path", {
  d: "M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"
}));
const IVideo = ({
  s = 16
}) => /*#__PURE__*/React.createElement("svg", {
  width: s,
  height: s,
  viewBox: "0 0 24 24",
  ...sw
}, /*#__PURE__*/React.createElement("rect", {
  x: "2",
  y: "6",
  width: "14",
  height: "12",
  rx: "2"
}), /*#__PURE__*/React.createElement("polygon", {
  points: "22 8 16 12 22 16 22 8"
}));
const IUsers = ({
  s = 16
}) => /*#__PURE__*/React.createElement("svg", {
  width: s,
  height: s,
  viewBox: "0 0 24 24",
  ...sw
}, /*#__PURE__*/React.createElement("path", {
  d: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"
}), /*#__PURE__*/React.createElement("circle", {
  cx: "9",
  cy: "7",
  r: "4"
}), /*#__PURE__*/React.createElement("path", {
  d: "M23 21v-2a4 4 0 0 0-3-3.9"
}), /*#__PURE__*/React.createElement("path", {
  d: "M16 3.1a4 4 0 0 1 0 7.8"
}));
const IFolder = ({
  s = 16
}) => /*#__PURE__*/React.createElement("svg", {
  width: s,
  height: s,
  viewBox: "0 0 24 24",
  ...sw
}, /*#__PURE__*/React.createElement("path", {
  d: "M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"
}));
const IHelp = ({
  s = 16
}) => /*#__PURE__*/React.createElement("svg", {
  width: s,
  height: s,
  viewBox: "0 0 24 24",
  ...sw
}, /*#__PURE__*/React.createElement("circle", {
  cx: "12",
  cy: "12",
  r: "9.5"
}), /*#__PURE__*/React.createElement("path", {
  d: "M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"
}), /*#__PURE__*/React.createElement("line", {
  x1: "12",
  y1: "17",
  x2: "12.01",
  y2: "17"
}));
const ICopy = ({
  s = 14
}) => /*#__PURE__*/React.createElement("svg", {
  width: s,
  height: s,
  viewBox: "0 0 24 24",
  ...sw
}, /*#__PURE__*/React.createElement("rect", {
  x: "9",
  y: "9",
  width: "13",
  height: "13",
  rx: "2"
}), /*#__PURE__*/React.createElement("path", {
  d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"
}));
const ISpark = ({
  s = 16
}) => /*#__PURE__*/React.createElement("svg", {
  width: s,
  height: s,
  viewBox: "0 0 24 24",
  ...sw
}, /*#__PURE__*/React.createElement("path", {
  d: "M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"
}), /*#__PURE__*/React.createElement("path", {
  d: "M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"
}));
const IFlask = ({
  s = 16
}) => /*#__PURE__*/React.createElement("svg", {
  width: s,
  height: s,
  viewBox: "0 0 24 24",
  ...sw
}, /*#__PURE__*/React.createElement("path", {
  d: "M9 3h6"
}), /*#__PURE__*/React.createElement("path", {
  d: "M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3"
}), /*#__PURE__*/React.createElement("line", {
  x1: "7",
  y1: "15",
  x2: "17",
  y2: "15"
}));
const IChat = ({
  s = 16
}) => /*#__PURE__*/React.createElement("svg", {
  width: s,
  height: s,
  viewBox: "0 0 24 24",
  ...sw
}, /*#__PURE__*/React.createElement("path", {
  d: "M21 11.5a8.4 8.4 0 0 1-12.3 7.5L3 21l2-5.5A8.4 8.4 0 1 1 21 11.5z"
}));
const IPlus = ({
  s = 14
}) => /*#__PURE__*/React.createElement("svg", {
  width: s,
  height: s,
  viewBox: "0 0 24 24",
  ...sw,
  strokeWidth: "2.2"
}, /*#__PURE__*/React.createElement("line", {
  x1: "12",
  y1: "5",
  x2: "12",
  y2: "19"
}), /*#__PURE__*/React.createElement("line", {
  x1: "5",
  y1: "12",
  x2: "19",
  y2: "12"
}));
const IChevD = ({
  s = 14
}) => /*#__PURE__*/React.createElement("svg", {
  width: s,
  height: s,
  viewBox: "0 0 24 24",
  ...sw
}, /*#__PURE__*/React.createElement("polyline", {
  points: "6 9 12 15 18 9"
}));
const ITarget = ({
  s = 16
}) => /*#__PURE__*/React.createElement("svg", {
  width: s,
  height: s,
  viewBox: "0 0 24 24",
  ...sw
}, /*#__PURE__*/React.createElement("circle", {
  cx: "12",
  cy: "12",
  r: "9.5"
}), /*#__PURE__*/React.createElement("circle", {
  cx: "12",
  cy: "12",
  r: "5.5"
}), /*#__PURE__*/React.createElement("circle", {
  cx: "12",
  cy: "12",
  r: "1.5"
}));
const ILogout = ({
  s = 16
}) => /*#__PURE__*/React.createElement("svg", {
  width: s,
  height: s,
  viewBox: "0 0 24 24",
  ...sw
}, /*#__PURE__*/React.createElement("path", {
  d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"
}), /*#__PURE__*/React.createElement("polyline", {
  points: "16 17 21 12 16 7"
}), /*#__PURE__*/React.createElement("line", {
  x1: "21",
  y1: "12",
  x2: "9",
  y2: "12"
}));
function NiboSymbol({
  size = 24,
  color = '#fff'
}) {
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 100 100",
    fill: color,
    "aria-label": "Nibo",
    role: "img"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "50",
    cy: "36.8",
    r: "8.85"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "67.65",
    cy: "63.2",
    r: "8.85"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "32.35",
    cy: "63.2",
    r: "8.85"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M48.978 45.591 A12 12 0 0 1 59.136 60.785 L68.672 54.409 A12 12 0 0 1 58.514 39.215 Z"
  }));
}
function Modal({
  onClose,
  width,
  children,
  z
}) {
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: 'fixed',
      inset: 0,
      background: 'rgba(7,30,69,0.42)',
      zIndex: z || 50,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      background: '#fff',
      borderRadius: 18,
      width: '100%',
      maxWidth: width || 560,
      maxHeight: '88vh',
      overflowY: 'auto',
      boxShadow: '0 28px 70px rgba(7,30,69,0.32)'
    }
  }, children));
}

/* ---------- Telas do embaixador ---------- */
function EmbaixadorLoginPage({
  onVoltar
}) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [busy, setBusy] = useState(false);
  const entrar = async e => {
    e.preventDefault();
    if (!email.trim() || !senha) return setErro('Preencha e-mail e senha.');
    setBusy(true);
    setErro('');
    try {
      await firebase.auth().signInWithEmailAndPassword(email.trim(), senha);
    } catch (err) {
      const code = err && err.code;
      setErro(code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found' ? 'E-mail ou senha incorretos.' : code === 'auth/too-many-requests' ? 'Muitas tentativas, espera um pouco e tenta de novo.' : code === 'auth/invalid-email' ? 'E-mail inválido.' : 'Não foi possível entrar. Erro: ' + (code || 'desconhecido'));
      setBusy(false);
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100vh',
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: NB.bg,
      padding: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      maxWidth: 380
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onVoltar,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 7,
      background: 'none',
      border: 'none',
      color: NB.mut,
      fontSize: 12.5,
      marginBottom: 22
    }
  }, /*#__PURE__*/React.createElement(IArrowL, {
    s: 13
  }), " Voltar"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 11,
      marginBottom: 28
    }
  }, /*#__PURE__*/React.createElement(NiboSymbol, {
    size: 30,
    color: NB.navy1
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 700,
      color: NB.navy1
    }
  }, "Área do Embaixador")), /*#__PURE__*/React.createElement("form", {
    onSubmit: entrar,
    style: {
      background: '#fff',
      border: '1px solid ' + NB.bd,
      borderRadius: 16,
      padding: 28
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...lbl,
      marginBottom: 6
    }
  }, "E-mail cadastrado"), /*#__PURE__*/React.createElement("input", {
    type: "email",
    value: email,
    onChange: e => {
      setEmail(e.target.value);
      setErro('');
    },
    placeholder: "seu@email.com",
    style: {
      ...inp,
      padding: '10px 12px',
      fontSize: 13.5
    },
    autoFocus: true
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...lbl,
      marginBottom: 6
    }
  }, "Senha"), /*#__PURE__*/React.createElement("input", {
    type: "password",
    value: senha,
    onChange: e => {
      setSenha(e.target.value);
      setErro('');
    },
    placeholder: "••••••••",
    style: {
      ...inp,
      padding: '10px 12px',
      fontSize: 13.5
    }
  })), erro && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: '#B4232A',
      marginBottom: 16
    }
  }, erro), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    disabled: busy,
    style: {
      width: '100%',
      padding: '12px',
      background: NB.pink,
      border: 'none',
      borderRadius: 9,
      color: '#fff',
      fontWeight: 600,
      fontSize: 13.5,
      opacity: busy ? 0.7 : 1
    }
  }, busy ? 'Entrando…' : 'Entrar')), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12,
      color: NB.mut2,
      textAlign: 'center',
      marginTop: 18
    }
  }, "Ainda não recebeu seu acesso? Fala com a equipe de Marketing do Nibo.")));
}
function ContratoModal({
  p,
  onClose
}) {
  return /*#__PURE__*/React.createElement(Modal, {
    onClose: onClose,
    width: 440
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '26px 24px 20px',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 52,
      height: 52,
      borderRadius: 14,
      background: NB.navy1,
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '0 auto 16px'
    }
  }, /*#__PURE__*/React.createElement(IFile, {
    s: 23
  })), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 17,
      fontWeight: 600,
      color: NB.txt,
      marginBottom: 6
    }
  }, "Contrato de Parceria"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      color: NB.mut,
      lineHeight: 1.55
    }
  }, "Embaixador(a) Nibo, consulte o documento sempre que precisar.")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 24px 24px'
    }
  }, p.contratoUrl ? /*#__PURE__*/React.createElement("a", {
    href: urlSegura(p.contratoUrl),
    target: "_blank",
    rel: "noopener noreferrer",
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      width: '100%',
      padding: '12px',
      background: NB.navy1,
      borderRadius: 9,
      color: '#fff',
      fontWeight: 600,
      fontSize: 13.5,
      textDecoration: 'none'
    }
  }, /*#__PURE__*/React.createElement(IExt, {
    s: 14
  }), " Ver contrato em PDF") : /*#__PURE__*/React.createElement("div", {
    style: {
      background: NB.col,
      border: '1px dashed ' + NB.bd,
      borderRadius: 10,
      padding: '16px',
      textAlign: 'center',
      fontSize: 12.5,
      color: NB.mut2
    }
  }, "Ainda não disponibilizado, fala com a equipe de Marketing.")));
}

/* Landing page de cada embaixador. Chave = nome sem acento e em minúsculas.
   Se o portal tiver um link próprio cadastrado, ele vale mais que esta lista. */
const LP_BASE_IMG = 'https://conteudo.nibo.com.br/hs-fs/hubfs/';
const LP_EMBAIXADORES = {
  'mayara junges': {
    url: 'https://conteudo.nibo.com.br/indicacao-mayara-junges',
    img: 'Mayara-lp-parceria-nibo.png'
  },
  'luiz henrique': {
    url: 'https://conteudo.nibo.com.br/embaixadores/luiz-henrique-mentor',
    img: 'parceria-luiz-henrique-e-nibo-03.png'
  },
  'barbara maciel': {
    url: 'https://conteudo.nibo.com.br/embaixadores/barbara-maciel',
    img: 'barbara_maciel.png'
  },
  'adriana martins': {
    url: 'https://conteudo.nibo.com.br/embaixadores/moneypause',
    img: '[MODELO] Elementos para Imagens (600 x 600 px)-Mar-05-2026-08-09-23-7457-PM.png'
  },
  'lilian vercosa': {
    url: 'https://conteudo.nibo.com.br/embaixadores/lilian-vercosa',
    img: 'Lilian Elementos para Imagens (600 x 600 px).png'
  },
  'alisson bezerra': {
    url: 'https://conteudo.nibo.com.br/embaixadores/alisson-bezerra',
    img: '[MODELO] Elementos para Imagens (600 x 600 px) (1)-Sep-16-2026-07-29-36-5307-PM.png'
  },
  'kati antony': {
    url: 'https://conteudo.nibo.com.br/embaixadores/antony-contabilidade',
    img: '[MODELO] Elementos para Imagens (600 x 600 px)-Sep-16-2026-08-41-09-4288-PM.png'
  },
  'gabriel villena': {
    url: 'https://conteudo.nibo.com.br/embaixadores/gabriel-villena',
    img: '[MODELO] Elementos para Imagens (600 x 600 px) (1)-Sep-16-2026-07-27-43-3351-PM.png'
  },
  /* Da planilha de LPs (dez/2026). Imagem ainda não mapeada: o time cola na Área do Marketing. */
  'money pause': {
    url: 'https://conteudo.nibo.com.br/embaixadores/moneypause',
    img: '[MODELO] Elementos para Imagens (600 x 600 px)-Mar-05-2026-08-09-23-7457-PM.png'
  },
  'revolucao tech': {
    url: 'https://conteudo.nibo.com.br/embaixadores/revolucao-tech',
    img: ''
  },
  'awantecont': {
    url: 'https://conteudo.nibo.com.br/embaixadores/weslly-awantecont',
    img: '[MODELO] Elementos para Imagens (600 x 600 px)-Oct-02-2026-02-07-51-1287-PM.png'
  },
  'carlos luvisetto': {
    url: 'https://conteudo.nibo.com.br/embaixadores/carlos-luvisetto',
    img: '[MODELO] Elementos para Imagens (600 x 600 px) (1)-Oct-19-2026-08-54-04-6427-PM.png'
  },
  'mauro juliani': {
    url: 'https://conteudo.nibo.com.br/embaixadores/mauro-juliani',
    img: '[MODELO] Elementos para Imagens (600 x 600 px)-Nov-10-2026-12-46-37-8368-PM.png'
  },
  'patrick pulcheira': {
    url: 'https://conteudo.nibo.com.br/embaixadores/contiaplus',
    img: '[MODELO] Elementos para Imagens (600 x 600 px) (10)-1.png'
  },
  'contia': {
    url: 'https://conteudo.nibo.com.br/embaixadores/contiaplus',
    img: '[MODELO] Elementos para Imagens (600 x 600 px) (10)-1.png'
  }
};
function lpEntradaDoEmbaixador(p) {
  if (!p) return null;
  const n = (p.nome || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const chave = Object.keys(LP_EMBAIXADORES).find(k => n.includes(k));
  return chave ? LP_EMBAIXADORES[chave] : null;
}
/* Link cadastrado manualmente no portal vale mais que a lista automática. */
function lpDoEmbaixador(p) {
  if (!p) return '';
  if (p.lpUrl) return p.lpUrl;
  const e = lpEntradaDoEmbaixador(p);
  return e ? e.url : '';
}
function lpImagemDoEmbaixador(p) {
  if (p && p.fotoLp) return p.fotoLp;
  const e = lpEntradaDoEmbaixador(p);
  if (!e || !e.img) return '';
  const f = encodeURIComponent(e.img);
  return LP_BASE_IMG + f + '?width=600&height=600&name=' + f;
}
/* Foto do embaixador: a que ele mesmo subiu; se não tiver, a imagem da LP dele.
   Assim ninguém do time precisa subir foto na mão. */
function fotoDoEmbaixador(p) {
  if (!p) return '';
  return imgSegura(p.fotoPerfil) || imgSegura(p.foto) || imgSegura(lpImagemDoEmbaixador(p)) || '';
}

/* Cartão de prévia da página de indicação: mídia da própria página,
   endereço, e atalhos pra abrir e copiar o link. */
function LinkIndicacaoCard({
  url,
  img,
  nome
}) {
  const [copiado, setCopiado] = useState(false);
  const [imgOk, setImgOk] = useState(true);
  let dominio = url;
  try {
    const u = new URL(url);
    dominio = u.host + u.pathname.replace(/\/$/, '');
  } catch (e) {}
  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(url);
    } catch (e) {
      const t = document.createElement('textarea');
      t.value = url;
      document.body.appendChild(t);
      t.select();
      try {
        document.execCommand('copy');
      } catch (_) {}
      document.body.removeChild(t);
    }
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2200);
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      border: '1px solid ' + NB.bd,
      borderRadius: 16,
      overflow: 'hidden',
      display: 'flex',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: url,
    target: "_blank",
    rel: "noopener noreferrer",
    style: {
      flex: '0 0 190px',
      minHeight: 190,
      background: 'linear-gradient(135deg,#0A1B3D 0%,#0C3D82 60%,#0055A7 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden'
    }
  }, img && imgOk ? /*#__PURE__*/React.createElement("img", {
    src: img,
    alt: 'Prévia da página de ' + (nome || 'indicação'),
    onError: () => setImgOk(false),
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block',
      position: 'absolute',
      inset: 0
    }
  }) : /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'rgba(255,255,255,0.85)',
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement(IGlobe, {
    s: 34
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '1 1 260px',
      minWidth: 0,
      padding: '20px 22px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      alignSelf: 'flex-start',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: '0.05em',
      textTransform: 'uppercase',
      color: NB.pink,
      background: '#FFF0F8',
      border: '1px solid #FBC5E3',
      borderRadius: 6,
      padding: '3px 9px'
    }
  }, "Condição exclusiva"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15.5,
      fontWeight: 600,
      color: NB.txt,
      marginBottom: 3
    }
  }, "Sua página de indicação"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: NB.mut2,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, dominio)), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: NB.mut,
      lineHeight: 1.55,
      margin: 0
    }
  }, "Quem entra no Nibo por esta página ganha uma condição exclusiva, só para indicados seus."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 9,
      flexWrap: 'wrap',
      marginTop: 2
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: url,
    target: "_blank",
    rel: "noopener noreferrer",
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: '9px 15px',
      background: NB.pink,
      borderRadius: 9,
      fontSize: 13,
      fontWeight: 600,
      color: '#fff',
      textDecoration: 'none'
    }
  }, "Abrir página ", /*#__PURE__*/React.createElement(IExt, {
    s: 13
  })), /*#__PURE__*/React.createElement("button", {
    onClick: copiar,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: '9px 15px',
      background: copiado ? '#E1F5EE' : '#fff',
      border: '1px solid ' + (copiado ? '#BEE5D6' : NB.bd),
      borderRadius: 9,
      fontSize: 13,
      fontWeight: 600,
      color: copiado ? '#0F6E56' : NB.mut,
      cursor: 'pointer',
      transition: 'all 0.15s'
    }
  }, copiado ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(ICheck, {
    s: 13
  }), " Link copiado") : 'Copiar link'))));
}
function EmbaixadorPortalConteudo({
  p
}) {
  const [verContrato, setVerContrato] = useState(false);
  if (!p) return /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      border: '1px dashed ' + NB.bd,
      borderRadius: 16,
      padding: '40px 24px',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13.5,
      color: NB.mut
    }
  }, "Sua conta ainda não tem um perfil de embaixador vinculado. Fala com a equipe de Marketing pra resolver."));
  const materiais = p.materiais || [];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 28
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 19,
      fontWeight: 600,
      color: NB.txt,
      marginBottom: 4
    }
  }, "Materiais pra divulgar"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13.5,
      color: NB.mut
    }
  }, "Peças prontas pra usar nas suas redes."))), materiais.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      background: NB.col,
      border: '1px dashed ' + NB.bd,
      borderRadius: 14,
      padding: '24px',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: NB.mut2
    }
  }, "Nenhum material ainda.")) : /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))',
      gap: 12
    }
  }, materiais.map((m, i) => /*#__PURE__*/React.createElement("a", {
    key: i,
    href: urlSegura(m.url),
    target: "_blank",
    rel: "noopener noreferrer",
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'flex-start',
      background: '#fff',
      border: '1px solid ' + NB.bd,
      borderRadius: 14,
      padding: '16px',
      textDecoration: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 42,
      height: 42,
      borderRadius: 12,
      background: NB.navy1,
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(IFile, {
    s: 16
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      fontWeight: 600,
      color: NB.txt,
      marginBottom: 6,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, m.nome), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      fontSize: 12,
      fontWeight: 600,
      color: NB.azul
    }
  }, "Abrir arquivo ", /*#__PURE__*/React.createElement(IDown, {
    s: 11
  }))))))), (p.guias || []).length > 0 && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 19,
      fontWeight: 600,
      color: NB.txt,
      marginBottom: 4
    }
  }, "Guias e materiais de apoio"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13.5,
      color: NB.mut,
      marginBottom: 16
    }
  }, "Passo a passo pra gravar conteúdos e indicar com mais naturalidade."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))',
      gap: 14,
      alignItems: 'stretch'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: urlSegura(p.guias[0].url),
    target: "_blank",
    rel: "noopener noreferrer",
    style: {
      display: 'flex',
      gap: 16,
      background: '#fff',
      border: '1px solid ' + NB.bd,
      borderRadius: 16,
      padding: '16px',
      textDecoration: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 110,
      aspectRatio: '3/4',
      borderRadius: 12,
      background: 'linear-gradient(160deg,' + NB.navy1 + ',' + NB.azul + ')',
      flexShrink: 0,
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'rgba(255,255,255,0.9)',
      fontSize: 11,
      fontWeight: 600,
      textAlign: 'center',
      padding: '0 8px',
      lineHeight: 1.4
    }
  }, p.guias[0].nome), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      bottom: -8,
      right: -8,
      width: 28,
      height: 28,
      borderRadius: '50%',
      background: NB.pink,
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(IDown, {
    s: 12
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14.5,
      fontWeight: 600,
      color: NB.txt,
      marginBottom: 6
    }
  }, p.guias[0].nome), p.guias[0].descricao && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: NB.mut,
      lineHeight: 1.5,
      marginBottom: 8
    }
  }, p.guias[0].descricao), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      fontSize: 12,
      fontWeight: 600,
      color: NB.azul
    }
  }, "Baixar arquivo ", /*#__PURE__*/React.createElement(IDown, {
    s: 11
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, p.guias.slice(1).map((g, i) => /*#__PURE__*/React.createElement("a", {
    key: i,
    href: urlSegura(g.url),
    target: "_blank",
    rel: "noopener noreferrer",
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'center',
      background: '#fff',
      border: '1px solid ' + NB.bd,
      borderRadius: 14,
      padding: '14px 16px',
      textDecoration: 'none',
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 36,
      borderRadius: 10,
      background: NB.navy1,
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(IFile, {
    s: 14
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: NB.txt,
      marginBottom: 3,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, g.nome), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 5,
      fontSize: 11.5,
      fontWeight: 600,
      color: NB.azul
    }
  }, "Baixar arquivo ", /*#__PURE__*/React.createElement(IDown, {
    s: 10
  })))))))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 19,
      fontWeight: 600,
      color: NB.txt,
      marginBottom: 4
    }
  }, "Seus dados contratuais"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13.5,
      color: NB.mut,
      marginBottom: 16
    }
  }, "Consulte as condições da sua parceria com o Nibo sempre que precisar."), /*#__PURE__*/React.createElement("button", {
    onClick: () => setVerContrato(true),
    style: {
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      gap: 20,
      background: '#fff',
      border: '1.5px solid ' + NB.azul,
      borderRadius: 24,
      padding: '26px 28px',
      textAlign: 'left',
      cursor: 'pointer',
      transition: 'box-shadow 0.15s, transform 0.15s'
    },
    onMouseEnter: e => {
      e.currentTarget.style.boxShadow = '0 16px 32px rgba(16,20,31,0.1)';
      e.currentTarget.style.transform = 'translateY(-2px)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.boxShadow = 'none';
      e.currentTarget.style.transform = 'none';
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 52,
      height: 52,
      borderRadius: 14,
      background: NB.navy1,
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(IFile, {
    s: 21
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15.5,
      fontWeight: 600,
      color: NB.txt,
      marginBottom: 4
    }
  }, "Contrato de Parceria: Embaixador(a) Nibo"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: NB.mut
    }
  }, p.contratoUrl ? 'Disponível pra consulta' + (p.contratoAtualizadoEm ? ', atualizado em ' + fmtData(p.contratoAtualizadoEm) : '') : 'Ainda não disponibilizado')), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      fontSize: 13.5,
      fontWeight: 600,
      color: NB.navy1,
      flexShrink: 0,
      whiteSpace: 'nowrap'
    }
  }, "Ver contrato em PDF ", /*#__PURE__*/React.createElement(IExt, {
    s: 14
  })))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 19,
      fontWeight: 600,
      color: NB.txt,
      marginBottom: 4
    }
  }, "Sua página de indicação"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13.5,
      color: NB.mut,
      marginBottom: 16
    }
  }, "Quem chega por ela ganha uma condição exclusiva. Compartilhe esse link com quem você quer indicar."), lpDoEmbaixador(p) ? /*#__PURE__*/React.createElement(LinkIndicacaoCard, {
    url: lpDoEmbaixador(p),
    img: lpImagemDoEmbaixador(p),
    nome: p && p.nome || ''
  }) : /*#__PURE__*/React.createElement("div", {
    style: {
      background: NB.col,
      border: '1px dashed ' + NB.bd,
      borderRadius: 14,
      padding: '20px',
      textAlign: 'center',
      fontSize: 12.5,
      color: NB.mut2
    }
  }, "Sua página de indicação ainda não foi disponibilizada.")), verContrato && /*#__PURE__*/React.createElement(ContratoModal, {
    p: p,
    onClose: () => setVerContrato(false)
  }));
}
function EnvioFotosEmbaixador() {
  const {
    meusEnviosFotos,
    enviarFotoEmbaixador,
    MAX_FILE
  } = useApp();
  const [enviando, setEnviando] = useState(false);
  const [err, setErr] = useState('');
  const [ok, setOk] = useState(false);
  const comprimirImagem = file => new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const maxLado = 900;
      const escala = Math.min(1, maxLado / Math.max(img.width, img.height));
      const w = Math.round(img.width * escala),
        h = Math.round(img.height * escala);
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);
      resolve(canvas.toDataURL('image/jpeg', 0.82));
    };
    img.onerror = reject;
    img.src = URL.createObjectURL(file);
  });
  const escolher = async e => {
    const file = e.target.files && e.target.files[0];
    e.target.value = '';
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) return setErr('A foto tem ' + Math.round(file.size / 1024) + 'KB, tenta uma bem menor (até uns 10MB de origem).');
    setErr('');
    setOk(false);
    setEnviando(true);
    try {
      const dataUrl = await comprimirImagem(file);
      if (dataUrl.length > MAX_FILE) throw new Error('A foto ficou grande demais mesmo depois de comprimida, tenta outra.');
      const r = await enviarFotoEmbaixador(dataUrl);
      setEnviando(false);
      if (!r.ok) setErr(r.erro);else {
        setOk(true);
        setTimeout(() => setOk(false), 3000);
      }
    } catch (err) {
      setEnviando(false);
      setErr(err && err.message ? err.message : 'Não foi possível processar essa foto.');
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 28
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 19,
      fontWeight: 600,
      color: NB.txt,
      marginBottom: 4
    }
  }, "Enviar fotos suas"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13.5,
      color: NB.mut,
      marginBottom: 16
    }
  }, "Manda fotos suas pro time de Marketing usar em posts, depoimentos e materiais, não precisa ter nada a ver com o seu perfil."), /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      border: '1px dashed ' + NB.bd,
      borderRadius: 14,
      padding: '20px',
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      flexWrap: 'wrap',
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 44,
      height: 44,
      borderRadius: 12,
      background: '#EAF3FD',
      color: NB.azul,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(ICamera, {
    s: 19
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 180
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      fontWeight: 600,
      color: NB.txt,
      marginBottom: 2
    }
  }, "Mandar uma foto"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: NB.mut2
    }
  }, "Até ", Math.round(MAX_FILE / 1024), "KB por foto.")), /*#__PURE__*/React.createElement("label", {
    style: {
      padding: '9px 16px',
      background: enviando ? NB.mut2 : NB.azul,
      borderRadius: 9,
      color: '#fff',
      fontSize: 12.5,
      fontWeight: 600,
      cursor: enviando ? 'default' : 'pointer',
      flexShrink: 0
    }
  }, enviando ? 'Enviando…' : 'Escolher foto', /*#__PURE__*/React.createElement("input", {
    type: "file",
    accept: "image/*",
    onChange: escolher,
    disabled: enviando,
    style: {
      display: 'none'
    }
  }))), err && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: '#B4232A',
      marginBottom: 12
    }
  }, err), ok && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: '#0F6E56',
      marginBottom: 12
    }
  }, "Foto enviada! O time de Marketing vai ver por aqui."), meusEnviosFotos.length > 0 && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: NB.mut2,
      marginBottom: 10
    }
  }, "Suas fotos enviadas (", meusEnviosFotos.length, ")"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill,minmax(90px,1fr))',
      gap: 10
    }
  }, meusEnviosFotos.map(f => /*#__PURE__*/React.createElement("div", {
    key: f.id,
    style: {
      aspectRatio: '1/1',
      borderRadius: 10,
      overflow: 'hidden',
      background: NB.col,
      border: '1px solid ' + NB.bd
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: imgSegura(f.foto),
    alt: "",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }))))));
}

/* Primeiro acesso do embaixador: a senha foi definida por quem criou o
   portal e provavelmente passou por WhatsApp/e-mail. Antes de liberar
   contrato e dados de pagamento, ele troca por uma senha que só ele sabe. */
function TrocarSenhaPrimeiroAcesso() {
  const {
    meuPortalEmbaixador,
    logout
  } = useApp();
  const [senha, setSenha] = useState('');
  const [confirma, setConfirma] = useState('');
  const [erro, setErro] = useState('');
  const [salvando, setSalvando] = useState(false);
  const trocar = async () => {
    setErro('');
    if (senha.length < 8) {
      setErro('Use pelo menos 8 caracteres.');
      return;
    }
    if (senha !== confirma) {
      setErro('As duas senhas não estão iguais.');
      return;
    }
    setSalvando(true);
    try {
      const u = firebase.auth().currentUser;
      if (!u) throw new Error('Sessão expirada. Entre de novo.');
      await u.updatePassword(senha);
      await firebase.firestore().collection('embaixadoresPortal').doc(meuPortalEmbaixador.id).update({
        senhaTrocada: true,
        senhaTrocadaEm: new Date().toISOString()
      });
    } catch (e) {
      const msg = e && e.code === 'auth/requires-recent-login' ? 'Por segurança, entre de novo e troque a senha logo em seguida.' : e && e.message || 'Não consegui trocar a senha.';
      setErro(msg);
      setSalvando(false);
    }
  };
  const inp = {
    width: '100%',
    background: '#fff',
    border: '1.5px solid ' + NB.bd,
    borderRadius: 10,
    padding: '11px 13px',
    fontSize: 14,
    color: NB.txt,
    outline: 'none',
    boxSizing: 'border-box'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: NB.bg,
      padding: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      maxWidth: 430,
      background: '#fff',
      border: '1px solid ' + NB.bd,
      borderRadius: 16,
      padding: '30px 32px',
      boxShadow: '0 8px 32px rgba(0,42,114,0.10)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 30,
      marginBottom: 14
    }
  }, "🔐"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 19,
      fontWeight: 700,
      color: NB.navy1,
      marginBottom: 7
    }
  }, "Crie sua senha"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13.5,
      color: NB.mut,
      lineHeight: 1.6,
      marginBottom: 22
    }
  }, "Você entrou com uma senha provisória. Escolha uma senha pessoal para continuar — aqui ficam seu contrato e seus dados, então ninguém além de você deve saber."), /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'block',
      fontSize: 12,
      fontWeight: 600,
      color: NB.mut,
      marginBottom: 6
    }
  }, "Nova senha"), /*#__PURE__*/React.createElement("input", {
    type: "password",
    value: senha,
    onChange: e => setSenha(e.target.value),
    placeholder: "pelo menos 8 caracteres",
    style: {
      ...inp,
      marginBottom: 14
    }
  }), /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'block',
      fontSize: 12,
      fontWeight: 600,
      color: NB.mut,
      marginBottom: 6
    }
  }, "Repita a nova senha"), /*#__PURE__*/React.createElement("input", {
    type: "password",
    value: confirma,
    onChange: e => setConfirma(e.target.value),
    onKeyDown: e => {
      if (e.key === 'Enter') trocar();
    },
    placeholder: "digite de novo",
    style: {
      ...inp,
      marginBottom: erro ? 10 : 20
    }
  }), erro && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: '#B4232A',
      background: '#FEECEC',
      border: '1px solid #FBD5D5',
      borderRadius: 8,
      padding: '9px 12px',
      marginBottom: 16,
      lineHeight: 1.5
    }
  }, erro), /*#__PURE__*/React.createElement("button", {
    onClick: trocar,
    disabled: salvando,
    style: {
      width: '100%',
      padding: '12px',
      background: salvando ? '#9FB6D4' : NB.navy1,
      border: 'none',
      borderRadius: 10,
      fontSize: 14,
      fontWeight: 600,
      color: '#fff',
      cursor: salvando ? 'default' : 'pointer',
      marginBottom: 12
    }
  }, salvando ? 'Salvando…' : 'Salvar e entrar'), /*#__PURE__*/React.createElement("button", {
    onClick: logout,
    style: {
      width: '100%',
      padding: '9px',
      background: 'none',
      border: 'none',
      fontSize: 12.5,
      color: NB.mut,
      cursor: 'pointer'
    }
  }, "Sair")));
}

/* Avatar do embaixador — usado tanto no portal dele quanto nas telas do
   time, pra todo mundo ver exatamente a mesma foto. */
function AvatarEmbaixador({
  portal,
  nome,
  size = 36,
  ring
}) {
  const n = portal && portal.nome || nome || '';
  const iniciais = n.split(/\s+/).filter(Boolean).map(s => s[0]).slice(0, 2).join('').toUpperCase() || '?';
  const foto = fotoDoEmbaixador(portal);
  const base = {
    width: size,
    height: size,
    borderRadius: '50%',
    flexShrink: 0,
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: ring ? '0 0 0 2px #fff, 0 0 0 3.5px ' + NB.azul : 'none'
  };
  if (foto) return /*#__PURE__*/React.createElement("img", {
    src: foto,
    alt: n,
    title: n,
    style: {
      ...base,
      objectFit: 'cover',
      objectPosition: 'center top'
    }
  });
  return /*#__PURE__*/React.createElement("div", {
    title: n,
    style: {
      ...base,
      background: NB.col,
      border: '1px solid ' + NB.bd,
      fontSize: Math.max(10, Math.round(size * 0.36)),
      fontWeight: 600,
      color: NB.mut
    }
  }, iniciais);
}

/* Reduz a imagem antes de salvar: documento do Firestore tem limite de 1 MB,
   e uma foto de celular crua passa disso fácil. */
function redimensionarImagem(file, lado) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const escala = Math.min(1, lado / Math.max(img.width, img.height));
        const l = Math.round(img.width * escala),
          a = Math.round(img.height * escala);
        const canvas = document.createElement('canvas');
        canvas.width = l;
        canvas.height = a;
        canvas.getContext('2d').drawImage(img, 0, 0, l, a);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = () => reject(new Error('Não consegui ler essa imagem.'));
      img.src = reader.result;
    };
    reader.onerror = () => reject(new Error('Não consegui ler o arquivo.'));
    reader.readAsDataURL(file);
  });
}
function AdicionarFotoPrimeiroAcesso() {
  const {
    meuPortalEmbaixador,
    user,
    salvarFotoPerfilEmbaixador,
    pularFotoPerfil
  } = useApp();
  const p = meuPortalEmbaixador;
  const fotoLp = lpImagemDoEmbaixador(p);
  const [previa, setPrevia] = useState(fotoLp);
  const [erro, setErro] = useState('');
  const [salvando, setSalvando] = useState(false);
  const inputRef = useRef(null);
  const nome = p && p.nome || user && user.name || '';
  const iniciais = nome.split(/\s+/).filter(Boolean).map(s => s[0]).slice(0, 2).join('').toUpperCase();
  const escolher = async file => {
    if (!file) return;
    setErro('');
    if (!/^image\//.test(file.type)) {
      setErro('Escolha um arquivo de imagem.');
      return;
    }
    try {
      setPrevia(await redimensionarImagem(file, 400));
    } catch (e) {
      setErro(e.message);
    }
  };
  const salvar = async () => {
    if (!previa) return;
    setSalvando(true);
    const r = await salvarFotoPerfilEmbaixador(p.id, previa);
    if (!r.ok) {
      setErro(r.erro);
      setSalvando(false);
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: NB.bg,
      padding: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      maxWidth: 430,
      background: '#fff',
      border: '1px solid ' + NB.bd,
      borderRadius: 16,
      padding: '30px 32px',
      boxShadow: '0 8px 32px rgba(0,42,114,0.10)',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 19,
      fontWeight: 700,
      color: NB.navy1,
      marginBottom: 7
    }
  }, "Boas-vindas, ", nome.split(' ')[0], "!"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13.5,
      color: NB.mut,
      lineHeight: 1.6,
      marginBottom: 24
    }
  }, fotoLp && previa === fotoLp ? 'Usamos a foto da sua página de indicação. Pode manter ou trocar por outra.' : 'Adicione uma foto de perfil, é assim que o time do Nibo vai te reconhecer por aqui.'), /*#__PURE__*/React.createElement("button", {
    onClick: () => inputRef.current && inputRef.current.click(),
    style: {
      width: 120,
      height: 120,
      borderRadius: '50%',
      margin: '0 auto 18px',
      display: 'block',
      cursor: 'pointer',
      border: '2px dashed ' + (previa ? 'transparent' : NB.bd),
      background: previa ? 'transparent' : NB.col,
      padding: 0,
      overflow: 'hidden',
      position: 'relative'
    }
  }, previa ? /*#__PURE__*/React.createElement("img", {
    src: previa,
    alt: "",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      objectPosition: 'center top',
      display: 'block'
    }
  }) : /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 26,
      fontWeight: 600,
      color: NB.mut2
    }
  }, iniciais)), /*#__PURE__*/React.createElement("input", {
    ref: inputRef,
    type: "file",
    accept: "image/*",
    style: {
      display: 'none'
    },
    onChange: e => escolher(e.target.files && e.target.files[0])
  }), /*#__PURE__*/React.createElement("button", {
    onClick: () => inputRef.current && inputRef.current.click(),
    style: {
      background: 'none',
      border: 'none',
      fontSize: 13,
      fontWeight: 600,
      color: NB.azul,
      cursor: 'pointer',
      marginBottom: 20
    }
  }, previa ? 'Escolher outra foto' : 'Escolher uma foto'), erro && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: '#B4232A',
      background: '#FEECEC',
      border: '1px solid #FBD5D5',
      borderRadius: 8,
      padding: '9px 12px',
      marginBottom: 16,
      lineHeight: 1.5,
      textAlign: 'left'
    }
  }, erro), /*#__PURE__*/React.createElement("button", {
    onClick: salvar,
    disabled: !previa || salvando,
    style: {
      width: '100%',
      padding: '12px',
      background: !previa || salvando ? '#9FB6D4' : NB.navy1,
      border: 'none',
      borderRadius: 10,
      fontSize: 14,
      fontWeight: 600,
      color: '#fff',
      cursor: !previa || salvando ? 'default' : 'pointer',
      marginBottom: 10
    }
  }, salvando ? 'Salvando…' : 'Salvar e continuar'), /*#__PURE__*/React.createElement("button", {
    onClick: () => pularFotoPerfil(p.id),
    style: {
      width: '100%',
      padding: '9px',
      background: 'none',
      border: 'none',
      fontSize: 12.5,
      color: NB.mut,
      cursor: 'pointer'
    }
  }, "Depois eu coloco")));
}

/* Cabeçalho do portal — usado no portal de verdade e na prévia da Gestão,
   pra que o time veja exatamente o que o embaixador vê. */
function EmbaixadorPortalHero({
  p,
  nome
}) {
  const iniciais = (nome || '').split(/\s+/).filter(Boolean).map(s => s[0]).slice(0, 2).join('').toUpperCase();
  const foto = fotoDoEmbaixador(p);
  return /*#__PURE__*/React.createElement("div", {
    className: "nb-hero",
    style: {
      background: 'linear-gradient(120deg,#0A1B3D 0%, #0F2A5C 40%, #0C3D82 70%, #0055A7 100%)',
      padding: '48px 24px 56px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 760,
      margin: '0 auto',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 28,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '1 1 320px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 7,
      background: 'rgba(255,255,255,0.12)',
      padding: '5px 12px',
      borderRadius: 20,
      fontSize: 11.5,
      color: '#DCE4FA',
      marginBottom: 10
    }
  }, "Área exclusiva de relacionamento com o Nibo"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 22,
      fontWeight: 600,
      color: '#fff',
      marginBottom: 5
    }
  }, "Olá, ", (nome || '').split(' ')[0], "! Que bom te ver por aqui."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      color: '#B9C6E8',
      lineHeight: 1.55,
      maxWidth: 420
    }
  }, "Campanhas, roteiros prontos, suas metas, indicações e materiais, tudo em um só lugar.")), /*#__PURE__*/React.createElement("div", {
    className: "nb-hero-foto",
    style: {
      position: 'relative',
      width: 130,
      height: 163,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      height: '100%',
      borderRadius: 20,
      overflow: 'hidden',
      background: foto ? '#EAF3FD' : 'rgba(255,255,255,0.15)',
      border: '2px solid rgba(255,255,255,0.25)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, foto ? /*#__PURE__*/React.createElement("img", {
    src: foto,
    alt: "",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      objectPosition: 'center top'
    }
  }) : /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 34,
      fontWeight: 600,
      color: '#fff'
    }
  }, iniciais)), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: -8,
      right: -8,
      width: 36,
      height: 36,
      borderRadius: '50%',
      background: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 4px 10px rgba(0,0,0,0.2)'
    }
  }, /*#__PURE__*/React.createElement(NiboSymbol, {
    size: 18,
    color: NB.navy1
  })))));
}

/* Dúvidas: busca direto na Central de Ajuda do Nibo, sem o embaixador
   precisar sair do portal pra procurar. */
function CentralDuvidasEmbaixador() {
  const [busca, setBusca] = useState('');
  const BASE = 'https://ajuda.nibo.com.br/pt-BR';
  const buscar = () => {
    const q = busca.trim();
    window.open(q ? BASE + '/search?q=' + encodeURIComponent(q) : BASE, '_blank', 'noopener');
  };
  const atalhos = [{
    t: 'Segurança e tratamento de dados',
    u: BASE + '/articles/7983668-seguranca-e-tratamento-de-dados'
  }, {
    t: 'Nibo Gestão Financeira',
    u: BASE + '/collections/3804821-nibo-gestao-financeira'
  }, {
    t: 'Nibo Obrigações',
    u: BASE + '/collections/3805418-nibo-obrigacoes'
  }, {
    t: 'Nibo BPO',
    u: BASE + '/collections/5676762-nibo-bpo'
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 36
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 17,
      fontWeight: 600,
      color: NB.txt,
      marginBottom: 4
    }
  }, "Central de dúvidas"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      color: NB.mut,
      marginBottom: 14
    }
  }, "Pergunte qualquer coisa sobre o Nibo, a resposta provavelmente já está na nossa Central de Ajuda."), /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      border: '1px solid ' + NB.bd,
      borderRadius: 14,
      padding: '18px 20px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 9,
      marginBottom: 14,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("input", {
    value: busca,
    onChange: e => setBusca(e.target.value),
    onKeyDown: e => {
      if (e.key === 'Enter') buscar();
    },
    placeholder: "Ex: como emitir nota fiscal, conciliação bancária…",
    style: {
      flex: 1,
      minWidth: 200,
      background: NB.col,
      border: '1.5px solid ' + NB.bd,
      borderRadius: 10,
      padding: '11px 14px',
      fontSize: 13.5,
      color: NB.txt,
      outline: 'none'
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: buscar,
    style: {
      padding: '11px 20px',
      background: NB.navy1,
      border: 'none',
      borderRadius: 10,
      fontSize: 13.5,
      fontWeight: 600,
      color: '#fff',
      cursor: 'pointer',
      flexShrink: 0
    }
  }, "Buscar")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      fontWeight: 600,
      color: NB.mut2,
      textTransform: 'uppercase',
      letterSpacing: '0.06em',
      marginBottom: 9
    }
  }, "Temas mais procurados"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 8
    }
  }, atalhos.map(a => /*#__PURE__*/React.createElement("a", {
    key: a.u,
    href: a.u,
    target: "_blank",
    rel: "noopener noreferrer",
    style: {
      fontSize: 12.5,
      color: NB.azul,
      background: '#EAF3FD',
      border: '1px solid #D6E6F8',
      borderRadius: 20,
      padding: '6px 13px',
      textDecoration: 'none'
    }
  }, a.t)))));
}

/* ======================================================================
   ÁREA DO EMBAIXADOR, VERSÃO 2
   Abas: Início (metas), Comunicados (campanhas, testes de produto e
   pedidos de feedback), Roteiros (gerador AIDA), Meus vídeos (envio e
   validação), Indicações, Materiais (com o contrato), Dúvidas.
   E o Painel do time, onde Clara e Roberta publicam comunicados, montam a
   mensagem do grupo de WhatsApp e validam os vídeos.

   No dash de verdade, cada lista vira uma coleção no Firestore:
     embaixadoresComunicados  { tipo, titulo, texto, produto, ate, pecas, autor, criadoEm }
     embaixadoresRespostas    { comunicadoId, portalId, resposta, em }
     embaixadoresIndicacoes   { portalId, nome, empresa, contato, produto, status, criadoEm }
     embaixadoresVideos       { portalId, titulo, link, campanhaId, ideiaPropria, status, comentario, linkPost, criadoEm }
   ====================================================================== */

const METAS_MES = {
  indicacoes: 5,
  videos: 3
};

/* Projeto Firebase só dos embaixadores (criado em 15/12/2026), separado do dash do time.
   A apiKey pode ficar no código: quem protege os dados são as regras do Firestore. */
const FIREBASE_EMBAIXADORES = {
  apiKey: 'AIzaSyBDp6k7itWOsmEm16qXiKHhvBdAjCaIqyA',
  authDomain: 'nibo-embaixadores.firebaseapp.com',
  projectId: 'nibo-embaixadores',
  storageBucket: 'nibo-embaixadores.firebasestorage.app',
  messagingSenderId: '823001786597',
  appId: '1:823001786597:web:58c271b47c5ccfc64c8c0c'
};

/* Endereço da Área do Embaixador que vai na mensagem do grupo. Conferir antes de publicar. */
const LINK_PORTAL = 'https://nibo-embaixadores.web.app/';

/* Envio automático pro grupo: o caminho é o mesmo número da Digisac que já manda os avisos
   de indicação. Um fluxo no n8n recebe a mensagem e dispara pela API da Digisac nos grupos
   que estão no fluxo. O n8n precisa conferir o token do Firebase de quem chamou (só time).
   Vazio = o painel só monta a mensagem pra copiar ou abrir no WhatsApp. */
const WHATSAPP_WEBHOOK = '';
const hojeISO = () => {
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
};
const doMesAtual = iso => !!iso && iso.slice(0, 7) === hojeISO().slice(0, 7);
const fmtData = iso => {
  if (!iso) return '';
  const [y, m, d] = iso.slice(0, 10).split('-');
  return d + '/' + m;
};
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const nomeMesAtual = () => MESES[new Date().getMonth()];
/* Só deixa abrir link http/https. Impede link do tipo javascript: vindo de formulário. */
const urlSegura = u => /^https?:\/\//i.test((u || '').trim()) ? u.trim() : '#';
/* Imagem só pode ser foto embutida (data:image) ou link https. Nunca outro esquema. */
const imgSegura = u => typeof u === 'string' && (/^data:image\/(jpeg|png|webp);base64,/.test(u) || /^https:\/\//i.test(u)) ? u : '';
const slug = s => (s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
async function copiarTexto(t) {
  try {
    await navigator.clipboard.writeText(t);
    return true;
  } catch (e) {
    const x = document.createElement('textarea');
    x.value = t;
    document.body.appendChild(x);
    x.select();
    try {
      document.execCommand('copy');
    } catch (_) {}
    document.body.removeChild(x);
    return true;
  }
}

/* ---------- Peças pequenas reaproveitadas nas abas ---------- */
function Secao({
  titulo,
  sub,
  acao,
  children,
  mt
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: mt === undefined ? 0 : mt
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      gap: 12,
      marginBottom: 16,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 19,
      fontWeight: 600,
      color: NB.txt,
      marginBottom: 4
    }
  }, titulo), sub && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13.5,
      color: NB.mut,
      lineHeight: 1.5
    }
  }, sub)), acao), children);
}
function Tag({
  cor,
  bg,
  bd,
  children
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      fontSize: 11,
      fontWeight: 600,
      color: cor || NB.mut,
      background: bg || '#F1F4F9',
      border: '1px solid ' + (bd || 'transparent'),
      borderRadius: 6,
      padding: '3px 8px',
      whiteSpace: 'nowrap'
    }
  }, children);
}
function BotaoCopiar({
  texto,
  rotulo,
  rotuloOk,
  primario
}) {
  const [ok, setOk] = useState(false);
  const clicar = async () => {
    await copiarTexto(texto);
    setOk(true);
    setTimeout(() => setOk(false), 2000);
  };
  return /*#__PURE__*/React.createElement("button", {
    onClick: clicar,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: '9px 14px',
      borderRadius: 9,
      fontSize: 12.5,
      fontWeight: 600,
      transition: 'all 0.15s',
      background: ok ? '#E1F5EE' : primario ? NB.navy1 : '#fff',
      border: '1px solid ' + (ok ? '#BEE5D6' : primario ? NB.navy1 : NB.bd),
      color: ok ? '#0F6E56' : primario ? '#fff' : NB.mut
    }
  }, ok ? /*#__PURE__*/React.createElement(ICheck, {
    s: 13
  }) : /*#__PURE__*/React.createElement(ICopy, {
    s: 13
  }), " ", ok ? rotuloOk || 'Copiado' : rotulo || 'Copiar');
}
function Campo({
  rotulo,
  children,
  dica
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...lbl,
      marginBottom: 6
    }
  }, rotulo), children, dica && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: NB.mut2,
      marginTop: 5
    }
  }, dica));
}
function Selecao({
  value,
  onChange,
  opcoes
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("select", {
    value: value,
    onChange: e => onChange(e.target.value),
    style: {
      ...inp,
      padding: '10px 34px 10px 12px',
      fontSize: 13.5
    }
  }, opcoes.map(o => Array.isArray(o) ? /*#__PURE__*/React.createElement("option", {
    key: o[0],
    value: o[0]
  }, o[1]) : /*#__PURE__*/React.createElement("option", {
    key: o,
    value: o
  }, o))), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      right: 12,
      top: '50%',
      transform: 'translateY(-50%)',
      color: NB.mut2,
      pointerEvents: 'none',
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement(IChevD, {
    s: 14
  })));
}
function Chips({
  valor,
  onChange,
  opcoes
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 7,
      flexWrap: 'wrap'
    }
  }, opcoes.map(([k, t]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    onClick: () => onChange(k),
    style: {
      padding: '7px 13px',
      borderRadius: 20,
      fontSize: 12.5,
      fontWeight: 600,
      transition: 'all 0.15s',
      background: valor === k ? NB.navy1 : '#fff',
      color: valor === k ? '#fff' : NB.mut,
      border: '1px solid ' + (valor === k ? NB.navy1 : NB.bd)
    }
  }, t)));
}
function Cartao({
  children,
  pad,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      border: '1px solid ' + NB.bd,
      borderRadius: 16,
      padding: pad || '20px 22px',
      ...(style || {})
    }
  }, children);
}
function Vazio({
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: NB.col,
      border: '1px dashed ' + NB.bd,
      borderRadius: 14,
      padding: '24px',
      textAlign: 'center',
      fontSize: 12.5,
      color: NB.mut2,
      lineHeight: 1.6
    }
  }, children);
}

/* ---------- Metas do mês ---------- */
function MetaCard({
  icone,
  titulo,
  atual,
  meta,
  cor,
  rodape
}) {
  const pct = Math.min(100, Math.round(atual / meta * 100));
  const bateu = atual >= meta;
  return /*#__PURE__*/React.createElement(Cartao, {
    pad: "18px 20px"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 38,
      height: 38,
      borderRadius: 10,
      background: bateu ? '#0F6E56' : NB.navy1,
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, bateu ? /*#__PURE__*/React.createElement(ICheck, {
    s: 16
  }) : icone), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: NB.mut
    }
  }, titulo), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 20,
      fontWeight: 700,
      color: NB.txt,
      lineHeight: 1.15
    }
  }, atual, " ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 500,
      color: NB.mut2
    }
  }, "de ", meta)))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 8,
      borderRadius: 8,
      background: NB.bdSoft,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: pct + '%',
      height: '100%',
      borderRadius: 8,
      background: bateu ? '#1D9E75' : cor,
      transition: 'width 0.4s'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: bateu ? '#0F6E56' : NB.mut,
      marginTop: 9,
      fontWeight: bateu ? 600 : 400
    }
  }, bateu ? 'Meta do mês batida. Obrigado!' : rodape));
}
function RegistrarVideoPostado() {
  const {
    videos,
    registrarVideoPostado
  } = useApp();
  const [aberto, setAberto] = useState(false);
  const [link, setLink] = useState('');
  const [titulo, setTitulo] = useState('');
  const [ideiaPropria, setIdeiaPropria] = useState(false);
  const [erro, setErro] = useState('');
  const [ok, setOk] = useState(false);
  if (!registrarVideoPostado) return null;
  const doMes = videos.filter(v => doMesAtual(v.criadoEm) && (v.status === 'postado' || v.status === 'aprovado'));
  const salvar = async () => {
    setErro('');
    if (!/^https:\/\//i.test(link.trim())) return setErro('Cola o link do post (Instagram, LinkedIn, TikTok…). Começa com https://');
    const r = await registrarVideoPostado({
      linkPost: link.trim(),
      titulo: titulo.trim() || 'Vídeo',
      ideiaPropria
    });
    if (r && r.ok === false) return setErro(r.erro);
    setLink('');
    setTitulo('');
    setIdeiaPropria(false);
    setAberto(false);
    setOk(true);
    setTimeout(() => setOk(false), 3000);
  };
  return /*#__PURE__*/React.createElement(Cartao, {
    pad: "16px 18px"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '1 1 220px',
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: NB.txt
    }
  }, "Postou um vídeo?"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: NB.mut
    }
  }, "Cola o link do post aqui pra contar na sua meta do mês.")), !aberto && /*#__PURE__*/React.createElement("button", {
    onClick: () => setAberto(true),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: '9px 15px',
      background: NB.azul,
      border: 'none',
      borderRadius: 9,
      color: '#fff',
      fontSize: 12.5,
      fontWeight: 600
    }
  }, /*#__PURE__*/React.createElement(IPlus, {
    s: 13
  }), " Registrar vídeo")), ok && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: '#0F6E56',
      marginTop: 10
    }
  }, "Registrado! Já contou na sua meta."), aberto && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))',
      gap: '0 14px'
    }
  }, /*#__PURE__*/React.createElement(Campo, {
    rotulo: "Link do post"
  }, /*#__PURE__*/React.createElement("input", {
    value: link,
    onChange: e => setLink(e.target.value),
    placeholder: "https://www.instagram.com/reel/…",
    style: {
      ...inp,
      padding: '10px 12px',
      fontSize: 13.5
    }
  })), /*#__PURE__*/React.createElement(Campo, {
    rotulo: "Tema (opcional)"
  }, /*#__PURE__*/React.createElement("input", {
    value: titulo,
    onChange: e => setTitulo(e.target.value),
    placeholder: "Ex.: Radar e-CAC na segunda",
    style: {
      ...inp,
      padding: '10px 12px',
      fontSize: 13.5
    }
  }))), /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 9,
      fontSize: 13,
      color: NB.txt,
      marginBottom: 14,
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: ideiaPropria,
    onChange: e => setIdeiaPropria(e.target.checked),
    style: {
      width: 16,
      height: 16,
      accentColor: NB.pink
    }
  }), "A ideia desse vídeo foi minha"), erro && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: '#B4232A',
      marginBottom: 10
    }
  }, erro), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 9
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: salvar,
    style: {
      padding: '10px 16px',
      background: NB.azul,
      border: 'none',
      borderRadius: 9,
      color: '#fff',
      fontSize: 13,
      fontWeight: 600
    }
  }, "Registrar"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setAberto(false),
    style: {
      padding: '10px 15px',
      background: '#fff',
      border: '1px solid ' + NB.bd,
      borderRadius: 9,
      color: NB.mut,
      fontSize: 13,
      fontWeight: 600
    }
  }, "Cancelar"))), doMes.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14,
      borderTop: '1px solid ' + NB.bdSoft,
      paddingTop: 12,
      display: 'flex',
      flexDirection: 'column',
      gap: 6
    }
  }, doMes.map(v => /*#__PURE__*/React.createElement("div", {
    key: v.id,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      fontSize: 12.5,
      color: NB.mut,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(ICheck, {
    s: 12
  }), " ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: NB.txt,
      fontWeight: 600
    }
  }, v.titulo), " · ", fmtData(v.criadoEm), v.ideiaPropria && /*#__PURE__*/React.createElement(Tag, {
    cor: NB.pink,
    bg: "#FFF0F8"
  }, "Ideia sua"), v.linkPost && /*#__PURE__*/React.createElement("a", {
    href: urlSegura(v.linkPost),
    target: "_blank",
    rel: "noopener noreferrer",
    style: {
      color: NB.azul,
      textDecoration: 'none',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4
    }
  }, "ver post ", /*#__PURE__*/React.createElement(IExt, {
    s: 10
  }))))));
}
function MetasDoMes({
  setAba
}) {
  const {
    indicacoes,
    videos
  } = useApp();
  const indMes = indicacoes.filter(i => doMesAtual(i.criadoEm)).length;
  const vidMes = videos.filter(v => doMesAtual(v.criadoEm) && (v.status === 'aprovado' || v.status === 'postado')).length;
  const faltaInd = Math.max(0, METAS_MES.indicacoes - indMes);
  const faltaVid = Math.max(0, METAS_MES.videos - vidMes);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(250px,1fr))',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(MetaCard, {
    icone: /*#__PURE__*/React.createElement(IUsers, {
      s: 16
    }),
    titulo: 'Indicações em ' + nomeMesAtual(),
    atual: indMes,
    meta: METAS_MES.indicacoes,
    cor: NB.pink,
    rodape: 'Faltam ' + faltaInd + (faltaInd === 1 ? ' indicação' : ' indicações') + ' pra bater a meta.'
  }), /*#__PURE__*/React.createElement(MetaCard, {
    icone: /*#__PURE__*/React.createElement(IVideo, {
      s: 16
    }),
    titulo: 'Vídeos postados em ' + nomeMesAtual(),
    atual: vidMes,
    meta: METAS_MES.videos,
    cor: NB.azul,
    rodape: 'Faltam ' + faltaVid + (faltaVid === 1 ? ' vídeo' : ' vídeos') + '. Postou? Registra logo abaixo.'
  }));
}

/* ======================================================================
   ABA: INÍCIO
   ====================================================================== */
function AtalhoCard({
  icone,
  titulo,
  sub,
  onClick,
  destaque
}) {
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 13,
      textAlign: 'left',
      background: destaque ? NB.navy1 : '#fff',
      border: '1px solid ' + (destaque ? NB.navy1 : NB.bd),
      borderRadius: 14,
      padding: '15px 16px',
      transition: 'transform 0.15s, box-shadow 0.15s'
    },
    onMouseEnter: e => {
      e.currentTarget.style.transform = 'translateY(-2px)';
      e.currentTarget.style.boxShadow = '0 10px 24px rgba(16,20,31,0.08)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = 'none';
      e.currentTarget.style.boxShadow = 'none';
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 38,
      height: 38,
      borderRadius: 10,
      background: destaque ? 'rgba(255,255,255,0.14)' : '#EAF3FD',
      color: destaque ? '#fff' : NB.azul,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, icone), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      fontWeight: 600,
      color: destaque ? '#fff' : NB.txt,
      marginBottom: 2
    }
  }, titulo), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: destaque ? '#B9C6E8' : NB.mut,
      lineHeight: 1.4
    }
  }, sub)));
}
function InicioTab({
  p,
  irPara
}) {
  const {
    comunicados,
    respostas
  } = useApp();
  const pendentes = comunicados.filter(c => (c.tipo === 'teste' || c.tipo === 'feedback') && !respostas[c.id]);
  const campanhasNoAr = comunicados.filter(c => c.tipo === 'campanha' && (!c.ate || c.ate >= hojeISO()));
  const destaque = [...pendentes, ...campanhasNoAr.filter(c => !pendentes.includes(c))].slice(0, 3);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 30
    }
  }, /*#__PURE__*/React.createElement(MetasDoMes, null), /*#__PURE__*/React.createElement(RegistrarVideoPostado, null), /*#__PURE__*/React.createElement(InstalarApp, null), /*#__PURE__*/React.createElement(Secao, {
    titulo: "O que fazer agora",
    sub: "Atalhos pro que mais aparece no dia a dia."
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(AtalhoCard, {
    destaque: true,
    icone: /*#__PURE__*/React.createElement(ISpark, {
      s: 17
    }),
    titulo: "Montar um roteiro",
    sub: "Gancho e estrutura AIDA prontos pra gravar.",
    onClick: () => irPara('roteiros')
  }), /*#__PURE__*/React.createElement(AtalhoCard, {
    icone: /*#__PURE__*/React.createElement(IVideo, {
      s: 17
    }),
    titulo: "Ideias de vídeo",
    sub: "Campanhas no ar e formatos que funcionam.",
    onClick: () => irPara('roteiros', {
      sub: 'ideias'
    })
  }), /*#__PURE__*/React.createElement(AtalhoCard, {
    icone: /*#__PURE__*/React.createElement(IUsers, {
      s: 17
    }),
    titulo: "Indicar alguém",
    sub: "Registre a indicação e acompanhe o status.",
    onClick: () => irPara('indicacoes')
  }), /*#__PURE__*/React.createElement(AtalhoCard, {
    icone: /*#__PURE__*/React.createElement(IHelp, {
      s: 17
    }),
    titulo: "Tirar uma dúvida",
    sub: "Central de Ajuda e com quem falar.",
    onClick: () => irPara('duvidas')
  }))), /*#__PURE__*/React.createElement(Secao, {
    titulo: "Pra você ver",
    sub: "Campanhas no ar e pedidos do time esperando sua resposta.",
    acao: /*#__PURE__*/React.createElement("button", {
      onClick: () => irPara('comunicados'),
      style: {
        background: 'none',
        border: 'none',
        fontSize: 13,
        fontWeight: 600,
        color: NB.azul
      }
    }, "Ver todos os comunicados")
  }, destaque.length === 0 ? /*#__PURE__*/React.createElement(Vazio, null, "Nada novo por aqui. Quando tiver campanha ou teste de produto, aparece primeiro neste espaço.") : /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, destaque.map(c => /*#__PURE__*/React.createElement(ComunicadoCard, {
    key: c.id,
    c: c,
    p: p,
    irPara: irPara,
    compacto: true
  })))), /*#__PURE__*/React.createElement(Cartao, {
    style: {
      background: 'linear-gradient(120deg,#FFF0F8,#FFFFFF 70%)',
      borderColor: '#FBC5E3'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14,
      alignItems: 'flex-start',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 40,
      height: 40,
      borderRadius: 11,
      background: NB.pink,
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(ISpark, {
    s: 18
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '1 1 260px',
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14.5,
      fontWeight: 600,
      color: NB.txt,
      marginBottom: 4
    }
  }, "Sua ideia também vale vídeo"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: NB.mut,
      lineHeight: 1.55,
      margin: 0
    }
  }, "Não precisa esperar campanha. Viu uma situação no escritório, ouviu uma reclamação de cliente, pensou num jeito diferente de mostrar o Nibo? Escreve a ideia no gerador de roteiro e ele monta a estrutura em cima dela.")), /*#__PURE__*/React.createElement("button", {
    onClick: () => irPara('roteiros', {
      angulo: 'ideia'
    }),
    style: {
      padding: '10px 16px',
      background: NB.pink,
      border: 'none',
      borderRadius: 9,
      color: '#fff',
      fontSize: 13,
      fontWeight: 600,
      flexShrink: 0,
      alignSelf: 'center'
    }
  }, "Usar minha ideia"))), lpDoEmbaixador(p) && /*#__PURE__*/React.createElement(Secao, {
    titulo: "Sua página de indicação",
    sub: "Quem chega por ela ganha uma condição exclusiva."
  }, /*#__PURE__*/React.createElement(LinkIndicacaoCard, {
    url: lpDoEmbaixador(p),
    img: lpImagemDoEmbaixador(p),
    nome: p && p.nome || ''
  })));
}

/* ======================================================================
   ABA: COMUNICADOS (campanhas, testes de produto, pedidos de feedback)
   ====================================================================== */
const TIPOS_COMUNICADO = {
  campanha: {
    t: 'Campanha',
    cor: NB.pink,
    bg: '#FFF0F8',
    bd: '#FBC5E3',
    ic: /*#__PURE__*/React.createElement(IMega, {
      s: 13
    })
  },
  teste: {
    t: 'Teste de produto',
    cor: NB.roxo,
    bg: '#F1ECFD',
    bd: '#D9CBFA',
    ic: /*#__PURE__*/React.createElement(IFlask, {
      s: 13
    })
  },
  feedback: {
    t: 'Pedido de feedback',
    cor: NB.azul,
    bg: '#EAF3FD',
    bd: '#D6E6F8',
    ic: /*#__PURE__*/React.createElement(IChat, {
      s: 13
    })
  },
  aviso: {
    t: 'Aviso',
    cor: NB.mut,
    bg: '#F1F4F9',
    bd: NB.bd,
    ic: /*#__PURE__*/React.createElement(IHelp, {
      s: 13
    })
  }
};
function linkCampanha(p, c) {
  const lp = lpDoEmbaixador(p);
  if (!lp) return '';
  return lp + (lp.includes('?') ? '&' : '?') + 'utm_source=embaixador&utm_medium=' + slug(p.nome) + '&utm_campaign=' + slug(c.titulo);
}
function ComunicadoCard({
  c,
  p,
  irPara,
  compacto
}) {
  const {
    respostas,
    responderComunicado
  } = useApp();
  const tipo = TIPOS_COMUNICADO[c.tipo] || TIPOS_COMUNICADO.aviso;
  const resp = respostas[c.id];
  const [texto, setTexto] = useState('');
  const [aberto, setAberto] = useState(!compacto);
  const noAr = c.tipo === 'campanha' && (!c.ate || c.ate >= hojeISO());
  const link = c.tipo === 'campanha' ? linkCampanha(p, c) : '';
  return /*#__PURE__*/React.createElement(Cartao, {
    pad: "0",
    style: {
      overflow: 'hidden',
      borderColor: !resp && (c.tipo === 'teste' || c.tipo === 'feedback') ? tipo.bd : NB.bd
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '18px 20px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      flexWrap: 'wrap',
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement(Tag, {
    cor: tipo.cor,
    bg: tipo.bg,
    bd: tipo.bd
  }, tipo.ic, " ", tipo.t), c.produto && /*#__PURE__*/React.createElement(Tag, null, c.produto), c.tipo === 'campanha' && (noAr ? /*#__PURE__*/React.createElement(Tag, {
    cor: "#0F6E56",
    bg: "#E1F5EE"
  }, "No ar", c.ate ? ' até ' + fmtData(c.ate) : '') : /*#__PURE__*/React.createElement(Tag, null, "Encerrada")), (c.tipo === 'teste' || c.tipo === 'feedback') && !resp && /*#__PURE__*/React.createElement(Tag, {
    cor: "#8A5A00",
    bg: "#FFF6D6"
  }, "Esperando sua resposta"), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto',
      fontSize: 11.5,
      color: NB.mut2
    }
  }, c.autor, c.criadoEm ? ' · ' + fmtData(c.criadoEm) : '')), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15.5,
      fontWeight: 600,
      color: NB.txt,
      marginBottom: 6
    }
  }, c.titulo), aberto ? /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      color: NB.mut,
      lineHeight: 1.6,
      whiteSpace: 'pre-line',
      margin: 0
    }
  }, c.texto) : /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      color: NB.mut,
      lineHeight: 1.6,
      margin: 0,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, c.texto), compacto && /*#__PURE__*/React.createElement("button", {
    onClick: () => setAberto(!aberto),
    style: {
      background: 'none',
      border: 'none',
      fontSize: 12.5,
      fontWeight: 600,
      color: NB.azul,
      marginTop: 8,
      padding: 0
    }
  }, aberto ? 'Ver menos' : 'Ver mais')), aberto && c.tipo === 'campanha' && /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid ' + NB.bdSoft,
      background: NB.col,
      padding: '16px 20px',
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, link ? /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      ...lbl,
      marginBottom: 6
    }
  }, "Seu link pra essa campanha"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '1 1 240px',
      minWidth: 0,
      background: '#fff',
      border: '1px solid ' + NB.bd,
      borderRadius: 9,
      padding: '9px 12px',
      fontSize: 12.5,
      color: NB.mut,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, link), /*#__PURE__*/React.createElement(BotaoCopiar, {
    texto: link,
    rotulo: "Copiar link",
    rotuloOk: "Link copiado"
  }))) : /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: NB.mut2
    }
  }, "Sua página de indicação ainda não foi cadastrada. Fala com a equipe de Marketing."), (c.pecas || []).length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap'
    }
  }, c.pecas.map((pc, i) => /*#__PURE__*/React.createElement("a", {
    key: i,
    href: urlSegura(pc.url),
    target: "_blank",
    rel: "noopener noreferrer",
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      fontSize: 12.5,
      fontWeight: 600,
      color: NB.azul,
      background: '#fff',
      border: '1px solid ' + NB.bd,
      borderRadius: 9,
      padding: '7px 12px',
      textDecoration: 'none'
    }
  }, /*#__PURE__*/React.createElement(IDown, {
    s: 12
  }), " ", pc.nome))), noAr && /*#__PURE__*/React.createElement("button", {
    onClick: () => irPara('roteiros', {
      produto: c.produto,
      campanha: c.titulo
    }),
    style: {
      alignSelf: 'flex-start',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 7,
      padding: '10px 16px',
      background: NB.pink,
      border: 'none',
      borderRadius: 9,
      color: '#fff',
      fontSize: 13,
      fontWeight: 600
    }
  }, /*#__PURE__*/React.createElement(ISpark, {
    s: 14
  }), " Montar roteiro pra essa campanha")), aberto && c.tipo === 'teste' && /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid ' + NB.bdSoft,
      background: NB.col,
      padding: '16px 20px'
    }
  }, resp ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      flexWrap: 'wrap'
    }
  }, resp.resposta === 'aceito' ? /*#__PURE__*/React.createElement(Tag, {
    cor: "#0F6E56",
    bg: "#E1F5EE"
  }, /*#__PURE__*/React.createElement(ICheck, {
    s: 12
  }), " Você topou participar") : /*#__PURE__*/React.createElement(Tag, null, "Você preferiu ficar de fora dessa vez"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12.5,
      color: NB.mut
    }
  }, resp.resposta === 'aceito' ? c.proximoPasso || 'O time de Produto vai te chamar com as instruções.' : 'Sem problema, avisamos no próximo.'), /*#__PURE__*/React.createElement("button", {
    onClick: () => responderComunicado(c.id, null),
    style: {
      marginLeft: 'auto',
      background: 'none',
      border: 'none',
      fontSize: 12,
      color: NB.mut2,
      textDecoration: 'underline'
    }
  }, "Mudar resposta")) : /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 9,
      flexWrap: 'wrap',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: NB.txt,
      marginRight: 4
    }
  }, "Quer participar?"), /*#__PURE__*/React.createElement("button", {
    onClick: () => responderComunicado(c.id, 'aceito'),
    style: {
      padding: '9px 16px',
      background: NB.roxo,
      border: 'none',
      borderRadius: 9,
      color: '#fff',
      fontSize: 13,
      fontWeight: 600
    }
  }, "Quero testar"), /*#__PURE__*/React.createElement("button", {
    onClick: () => responderComunicado(c.id, 'recusado'),
    style: {
      padding: '9px 16px',
      background: '#fff',
      border: '1px solid ' + NB.bd,
      borderRadius: 9,
      color: NB.mut,
      fontSize: 13,
      fontWeight: 600
    }
  }, "Agora não"), c.vagas && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: NB.mut2
    }
  }, c.vagas, " vagas"))), aberto && c.tipo === 'feedback' && /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid ' + NB.bdSoft,
      background: NB.col,
      padding: '16px 20px'
    }
  }, resp ? /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Tag, {
    cor: "#0F6E56",
    bg: "#E1F5EE"
  }, /*#__PURE__*/React.createElement(ICheck, {
    s: 12
  }), " Resposta enviada"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: NB.mut,
      lineHeight: 1.55,
      marginTop: 9,
      whiteSpace: 'pre-line'
    }
  }, "\"", resp.resposta, "\"")) : /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("textarea", {
    value: texto,
    onChange: e => setTexto(e.target.value),
    rows: 3,
    placeholder: "Escreve do seu jeito, pode ser curtinho.",
    style: {
      ...inp,
      fontSize: 13.5,
      resize: 'vertical',
      lineHeight: 1.5
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      if (texto.trim()) responderComunicado(c.id, texto.trim());
    },
    disabled: !texto.trim(),
    style: {
      marginTop: 9,
      padding: '9px 16px',
      background: texto.trim() ? NB.azul : NB.mut2,
      border: 'none',
      borderRadius: 9,
      color: '#fff',
      fontSize: 13,
      fontWeight: 600
    }
  }, "Enviar resposta"))));
}
function ComunicadosTab({
  p,
  irPara
}) {
  const {
    comunicados
  } = useApp();
  const [filtro, setFiltro] = useState('todos');
  const lista = comunicados.filter(c => filtro === 'todos' || c.tipo === filtro);
  return /*#__PURE__*/React.createElement(Secao, {
    titulo: "Comunicados",
    sub: "Campanhas no ar, testes de produto e pedidos de opinião do time do Nibo. O mesmo aviso chega no grupo, aqui fica tudo guardado."
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement(Chips, {
    valor: filtro,
    onChange: setFiltro,
    opcoes: [['todos', 'Todos'], ['campanha', 'Campanhas'], ['teste', 'Testes de produto'], ['feedback', 'Feedback'], ['aviso', 'Avisos']]
  })), lista.length === 0 ? /*#__PURE__*/React.createElement(Vazio, null, "Nenhum comunicado aqui ainda.") : /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, lista.map(c => /*#__PURE__*/React.createElement(ComunicadoCard, {
    key: c.id,
    c: c,
    p: p,
    irPara: irPara
  }))));
}

/* ======================================================================
   ABA: ROTEIROS (gancho + AIDA)
   Base de cada produto: o time de Produto/Marketing revisa estes textos.
   A dor vem escrita do jeito que o contador fala, sem jargão de marketing.
   ====================================================================== */
const PRODUTOS_ROTEIRO = {
  'Radar e-CAC': {
    publico: 'Contador',
    dor: 'entrar no e-CAC cliente por cliente pra ver se apareceu alguma pendência',
    cena: 'Segunda de manhã, você abre o e-CAC do primeiro cliente, depois do segundo, do terceiro, e quando vê já foi a manhã inteira',
    solucao: 'O Radar e-CAC do Nibo acompanha a situação fiscal da sua carteira de clientes e te avisa quando aparece alguma pendência',
    resultado: 'você fica sabendo do problema antes do cliente, e não quando ele te liga desesperado',
    tela: 'Mostra a tela do Radar com a lista de clientes e os alertas'
  },
  'Conciliador': {
    publico: 'Contador',
    dor: 'conciliar extrato bancário de cliente linha por linha',
    cena: 'Chega o extrato do cliente, você abre a planilha e começa a bater lançamento por lançamento',
    solucao: 'O Conciliador do Nibo traz o extrato e já sugere a conciliação, você só confere e aprova',
    resultado: 'aquilo que tomava horas vira uma conferência rápida',
    tela: 'Grava a tela do Conciliador mostrando as sugestões sendo aprovadas'
  },
  'BPO Financeiro': {
    publico: 'Contador',
    dor: 'ajudar cliente com contas a pagar e a receber sem cobrar nada por isso',
    cena: 'O cliente pede uma ajudinha pra organizar o financeiro, você ajuda, e isso nunca entra no honorário',
    solucao: 'Com o Nibo você estrutura um serviço de BPO Financeiro pros seus clientes, com um sistema feito pra isso',
    resultado: 'o que era favor vira um serviço cobrado à parte e uma receita nova pro escritório',
    tela: 'Mostra o painel do BPO com vários clientes organizados'
  },
  'Obrigações Plus': {
    publico: 'Contador',
    dor: 'controlar prazo de obrigação e guia de cada cliente em planilha',
    cena: 'Fim de mês, planilha aberta, e o cliente mandando mensagem perguntando cadê a guia',
    solucao: 'O Obrigações Plus do Nibo organiza os prazos do escritório e entrega as guias pro cliente',
    resultado: 'menos cobrança no WhatsApp e menos risco de deixar uma obrigação passar',
    tela: 'Mostra o calendário de obrigações e uma guia sendo enviada'
  },
  'Emissor NFS-e': {
    publico: 'Contador',
    dor: 'emitir nota de serviço entrando no site de cada prefeitura',
    cena: 'Cada cliente numa cidade diferente, cada prefeitura com um site, uma senha e um jeito de emitir',
    solucao: 'O Emissor de NFS-e do Nibo junta a emissão das notas dos seus clientes num lugar só',
    resultado: 'você para de decorar site de prefeitura e emite tudo pelo mesmo caminho',
    tela: 'Grava a emissão de uma nota pelo Nibo, do começo ao fim'
  },
  'WhatsApp Contábil': {
    publico: 'Contador',
    dor: 'atender cliente pelo WhatsApp pessoal, com documento se perdendo no meio da conversa',
    cena: 'Cliente manda foto de nota às 22h, áudio de três minutos e pergunta a mesma coisa pra duas pessoas da equipe',
    solucao: 'O WhatsApp Contábil do Nibo organiza o atendimento do escritório no WhatsApp, num lugar que a equipe toda acompanha',
    resultado: 'o atendimento sai do seu celular pessoal e nenhum documento some',
    tela: 'Mostra a caixa de atendimento com as conversas organizadas'
  },
  'App Personalizado': {
    publico: 'Contador',
    dor: 'mandar a mesma guia e o mesmo documento pro cliente toda semana',
    cena: '"Me manda de novo aquela guia?" Você já perdeu a conta de quantas vezes leu essa mensagem',
    solucao: 'Com o App Personalizado do Nibo, seu cliente tem um aplicativo com a marca do seu escritório, onde ele encontra guias e documentos',
    resultado: 'o cliente acha sozinho o que precisa e o seu escritório ganha cara de empresa grande',
    tela: 'Mostra o app no celular com a sua marca'
  },
  'Gestão Financeira': {
    publico: 'Contador',
    dor: 'receber o financeiro do cliente bagunçado todo mês',
    cena: 'Cliente que não sabe quanto entrou, quanto saiu e manda tudo misturado no fim do mês',
    solucao: 'O Nibo Gestão Financeira é o sistema financeiro pra empresa, que você indica pro seu cliente e acompanha junto com ele',
    resultado: 'o cliente se organiza e a informação já chega pronta pra você',
    tela: 'Mostra o fluxo de caixa do Gestão Financeira'
  },
  'Nibo (geral)': {
    publico: 'Contador',
    dor: 'fazer na mão tarefa repetida que um sistema já faz sozinho',
    cena: 'Você olha a sua semana e percebe que metade do tempo foi em tarefa operacional, não em atender cliente',
    solucao: 'Eu uso o Nibo no meu escritório justamente pra tirar esse operacional das minhas costas',
    resultado: 'sobra tempo pra fazer o que dá dinheiro: atender e consultar',
    tela: 'Mostra rapidinho as telas do Nibo que você mais usa'
  }
};
const ANGULOS = [['dor', 'Dor do dia a dia'], ['antes', 'Antes e depois'], ['erro', 'Erro comum'], ['experiencia', 'Minha experiência'], ['ideia', 'Ideia minha']];
const FORMATOS = [['reels30', 'Reels de 30s'], ['reels60', 'Reels de 60s'], ['stories', 'Stories (4 telas)']];
const TEMPOS = {
  reels30: ['0 a 3s', '3 a 8s', '8 a 18s', '18 a 25s', '25 a 30s'],
  reels60: ['0 a 3s', '3 a 15s', '15 a 35s', '35 a 50s', '50 a 60s'],
  stories: ['Tela 1', 'Tela 1', 'Tela 2', 'Tela 3', 'Tela 4']
};

/* Regra de ouro: o gancho SEMPRE chama o público pelo nome, logo na primeira palavra.
   Se o contador não se reconhece no primeiro segundo, ele passa o vídeo. */
const PUBLICOS = ['Contador', 'Dono de escritório contábil', 'Você que faz BPO financeiro'];
const minusc = s => s ? s.charAt(0).toLowerCase() + s.slice(1) : s;
function ganchosPara(b, angulo, ideia, publico) {
  const pub = publico || b.publico;
  const base = {
    dor: [pub + ', quantas vezes essa semana você teve que ' + b.dor + '?', pub + ', se você ainda precisa ' + b.dor + ', esse vídeo é pra você.', pub + ', me fala se isso não acontece aí no seu escritório.'],
    antes: [pub + ', eu também tinha que ' + b.dor + '. Hoje não tenho mais.', pub + ', olha como era meu escritório antes de parar de ' + b.dor + '.', pub + ', olha a diferença que isso fez na minha rotina.'],
    erro: [pub + ', o erro que mais vejo: continuar tendo que ' + b.dor + '.', pub + ', se você ainda precisa ' + b.dor + ', para agora.', pub + ', ninguém fala disso, mas ' + b.dor + ' custa caro pro escritório.'],
    experiencia: [pub + ', vou te contar o que mudou quando eu parei de ' + b.dor + '.', pub + ', uso o Nibo no meu escritório e vou ser sincero(a) com você.', pub + ', a pergunta que mais me fazem é: como você dá conta de tudo?']
  };
  if (angulo === 'ideia') {
    const t = (ideia || '').trim().replace(/[.!]+$/, '');
    if (!t) return [pub + ', escreve sua ideia ali em cima que eu monto o gancho em cima dela.'];
    return [pub + ', ' + minusc(t) + '. Deixa eu te contar.', pub + ', aconteceu uma coisa aqui que você precisa saber.', pub + ', deixa eu te contar o que aconteceu aqui no escritório essa semana.'];
  }
  return base[angulo] || base.dor;
}
function montarRoteiro({
  produto,
  angulo,
  formato,
  ideia,
  campanha,
  lp,
  publico
}) {
  const b = PRODUTOS_ROTEIRO[produto] || PRODUTOS_ROTEIRO['Nibo (geral)'];
  const tm = TEMPOS[formato] || TEMPOS.reels30;
  const pub = publico || b.publico;
  const ganchos = ganchosPara(b, angulo, ideia, pub);
  const ideiaTxt = (ideia || '').trim();
  const curto = formato === 'reels30' || formato === 'stories';
  const atencao = angulo === 'ideia' && ideiaTxt ? 'Conta a situação com as suas palavras: ' + ideiaTxt.replace(/[.!]+$/, '') + '. Puxa pro dia a dia: ' + b.cena.charAt(0).toLowerCase() + b.cena.slice(1) + '.' : angulo === 'antes' ? 'Mostra como era antes: ' + b.cena.charAt(0).toLowerCase() + b.cena.slice(1) + '.' : b.cena + '.';
  const interesse = b.solucao + '.' + (curto ? '' : ' Explica em uma ou duas frases como funciona na prática, sem termo técnico.');
  const desejo = angulo === 'experiencia' || angulo === 'antes' ? 'No meu escritório, o resultado foi esse: ' + b.resultado + '.' + (curto ? '' : ' Se tiver um número seu (tempo, clientes, horas), fala aqui. Número real convence mais.') : 'Resultado: ' + b.resultado + '.' + (curto ? '' : ' Fala de você: o que mudou na sua rotina.');
  const acao = pub + ', ' + (campanha ? 'tá rolando uma condição especial agora. ' : '') + (campanha ? 'O link com condição exclusiva pra quem vem por mim' : 'o link com condição exclusiva pra quem vem por mim') + ' tá na bio' + (formato === 'stories' ? ', ou é só clicar aqui no link deste story.' : ' e nos comentários.');
  const secoes = [{
    k: 'G',
    nome: 'Gancho',
    tempo: tm[0],
    fala: ganchos[0],
    tela: 'Fala olhando pra câmera, sem introdução. Coloca a frase do gancho escrita na tela.'
  }, {
    k: 'A',
    nome: 'Atenção',
    tempo: tm[1],
    fala: atencao,
    tela: 'Você falando, ou um print da situação (planilha, WhatsApp cheio, site da prefeitura).'
  }, {
    k: 'I',
    nome: 'Interesse',
    tempo: tm[2],
    fala: interesse,
    tela: b.tela + '.'
  }, {
    k: 'D',
    nome: 'Desejo',
    tempo: tm[3],
    fala: desejo,
    tela: 'Volta pra você falando. Pode ser com um sorriso, é a parte do alívio.'
  }, {
    k: 'A2',
    nome: 'Ação',
    tempo: tm[4],
    fala: acao,
    tela: 'Texto na tela: "Link com condição exclusiva na bio". Aponta pra baixo ou pro lado.'
  }];
  const legenda = ganchos[0] + '\n\n' + b.cena + '. ' + b.solucao + ', e ' + b.resultado + '.\n\n' + 'Quer testar com condição exclusiva? O link tá na bio' + (lp ? ' (' + lp + ')' : '') + '.\n\n' + '#contabilidade #contador #escritoriocontabil #nibo';
  return {
    ganchos,
    secoes,
    legenda,
    produto,
    publico: pub
  };
}
function roteiroEmTexto(r, formatoNome) {
  return 'ROTEIRO, ' + r.produto + ' (' + formatoNome + ')\n\n' + r.secoes.map(s => s.nome.toUpperCase() + ' [' + s.tempo + ']\nFala: ' + s.fala + '\nNa tela: ' + s.tela).join('\n\n') + '\n\nOUTROS GANCHOS\n' + r.ganchos.slice(1).map(g => '- ' + g).join('\n') + '\n\nLEGENDA\n' + r.legenda;
}
const COR_SECAO = {
  G: NB.pink,
  A: NB.azul,
  I: NB.roxo,
  D: '#1D9E75',
  A2: NB.navy1
};
function GeradorRoteiro({
  p,
  preset
}) {
  const {
    gerarRoteiroComIA,
    salvarRoteiro
  } = useApp();
  const [salvo, setSalvo] = useState(false);
  const produtos = Object.keys(PRODUTOS_ROTEIRO);
  const [produto, setProduto] = useState(preset && preset.produto && PRODUTOS_ROTEIRO[preset.produto] ? preset.produto : produtos[0]);
  const [angulo, setAngulo] = useState(preset && preset.angulo || 'dor');
  const [formato, setFormato] = useState('reels30');
  const [publico, setPublico] = useState(preset && preset.publico || 'Contador');
  const [ideia, setIdeia] = useState(preset && preset.ideia || '');
  const [campanha] = useState(preset && preset.campanha || '');
  const [roteiro, setRoteiro] = useState(null);
  const [ganchoIdx, setGanchoIdx] = useState(0);
  const [iaBusy, setIaBusy] = useState(false);
  const [iaErro, setIaErro] = useState('');
  const resultadoRef = useRef(null);
  const lp = lpDoEmbaixador(p);
  const gerar = () => {
    const r = montarRoteiro({
      produto,
      angulo,
      formato,
      ideia,
      campanha,
      lp,
      publico
    });
    setRoteiro(r);
    setGanchoIdx(0);
    setIaErro('');
    setSalvo(false);
    setTimeout(() => {
      resultadoRef.current && resultadoRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }, 50);
  };
  const trocarGancho = () => {
    if (!roteiro) return;
    const i = (ganchoIdx + 1) % roteiro.ganchos.length;
    setGanchoIdx(i);
    setRoteiro({
      ...roteiro,
      secoes: roteiro.secoes.map(s => s.k === 'G' ? {
        ...s,
        fala: roteiro.ganchos[i]
      } : s)
    });
  };
  const melhorarComIA = async () => {
    if (!gerarRoteiroComIA || !roteiro) return;
    setIaBusy(true);
    setIaErro('');
    try {
      const novo = await gerarRoteiroComIA({
        produto,
        angulo,
        formato,
        ideia,
        campanha,
        base: roteiro,
        nome: p && p.nome
      });
      if (novo && novo.secoes) setRoteiro({
        ...roteiro,
        ...novo
      });
    } catch (e) {
      setIaErro('Não consegui melhorar agora. O roteiro de cima continua valendo.');
    }
    setIaBusy(false);
  };
  const formatoNome = (FORMATOS.find(f => f[0] === formato) || [])[1];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement(Secao, {
    titulo: "Gerador de roteiro",
    sub: "Escolhe o produto e o jeito de contar. Sai um roteiro com gancho e estrutura AIDA (Atenção, Interesse, Desejo e Ação), no tom que funciona com contador."
  }, campanha && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      background: '#FFF0F8',
      border: '1px solid #FBC5E3',
      borderRadius: 10,
      padding: '10px 14px',
      marginBottom: 14,
      fontSize: 12.5,
      color: NB.txt
    }
  }, /*#__PURE__*/React.createElement(IMega, {
    s: 14
  }), " Roteiro pra campanha: ", /*#__PURE__*/React.createElement("b", {
    style: {
      fontWeight: 600
    }
  }, campanha)), /*#__PURE__*/React.createElement(Cartao, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))',
      gap: '0 14px'
    }
  }, /*#__PURE__*/React.createElement(Campo, {
    rotulo: "Produto"
  }, /*#__PURE__*/React.createElement(Selecao, {
    value: produto,
    onChange: setProduto,
    opcoes: produtos
  })), /*#__PURE__*/React.createElement(Campo, {
    rotulo: "Formato"
  }, /*#__PURE__*/React.createElement(Selecao, {
    value: formato,
    onChange: setFormato,
    opcoes: FORMATOS
  }))), /*#__PURE__*/React.createElement(Campo, {
    rotulo: "Pra quem é o vídeo",
    dica: "O gancho sempre começa chamando esse público. É o que faz a pessoa parar de rolar a tela."
  }, /*#__PURE__*/React.createElement(Chips, {
    valor: publico,
    onChange: setPublico,
    opcoes: PUBLICOS.map(x => [x, x])
  })), /*#__PURE__*/React.createElement(Campo, {
    rotulo: "Jeito de contar"
  }, /*#__PURE__*/React.createElement(Chips, {
    valor: angulo,
    onChange: setAngulo,
    opcoes: ANGULOS
  })), /*#__PURE__*/React.createElement(Campo, {
    rotulo: angulo === 'ideia' ? 'Sua ideia' : 'Sua ideia ou situação real (opcional)',
    dica: "Ex.: um cliente me mandou 14 áudios pedindo a mesma guia. Quanto mais real, melhor o vídeo."
  }, /*#__PURE__*/React.createElement("textarea", {
    value: ideia,
    onChange: e => setIdeia(e.target.value),
    rows: 2,
    placeholder: "Conta o que aconteceu, ou o que você quer mostrar",
    style: {
      ...inp,
      fontSize: 13.5,
      resize: 'vertical',
      lineHeight: 1.5
    }
  })), /*#__PURE__*/React.createElement("button", {
    onClick: gerar,
    disabled: angulo === 'ideia' && !ideia.trim(),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      padding: '12px 20px',
      background: angulo === 'ideia' && !ideia.trim() ? NB.mut2 : NB.pink,
      border: 'none',
      borderRadius: 10,
      color: '#fff',
      fontSize: 14,
      fontWeight: 600
    }
  }, /*#__PURE__*/React.createElement(ISpark, {
    s: 15
  }), " ", roteiro ? 'Gerar de novo' : 'Montar roteiro'))), roteiro && /*#__PURE__*/React.createElement("div", {
    ref: resultadoRef,
    style: {
      animation: 'nb-card-in 0.35s ease both'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 10,
      flexWrap: 'wrap',
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      fontWeight: 600,
      color: NB.txt
    }
  }, "Seu roteiro"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: NB.mut
    }
  }, roteiro.produto, " · ", formatoNome, " · fala com ", roteiro.publico.toLowerCase())), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: trocarGancho,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: '9px 14px',
      background: '#fff',
      border: '1px solid ' + NB.bd,
      borderRadius: 9,
      fontSize: 12.5,
      fontWeight: 600,
      color: NB.mut
    }
  }, "Trocar gancho (", ganchoIdx + 1, "/", roteiro.ganchos.length, ")"), gerarRoteiroComIA && /*#__PURE__*/React.createElement("button", {
    onClick: melhorarComIA,
    disabled: iaBusy,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: '9px 14px',
      background: '#F1ECFD',
      border: '1px solid #D9CBFA',
      borderRadius: 9,
      fontSize: 12.5,
      fontWeight: 600,
      color: NB.roxo
    }
  }, /*#__PURE__*/React.createElement(ISpark, {
    s: 13
  }), " ", iaBusy ? 'Melhorando…' : 'Melhorar com IA'), salvarRoteiro && /*#__PURE__*/React.createElement("button", {
    disabled: salvo,
    onClick: async () => {
      const r = await salvarRoteiro({
        produto,
        formato: formatoNome,
        angulo,
        ideia: ideia.trim(),
        campanha,
        gancho: roteiro.secoes[0].fala,
        texto: roteiroEmTexto(roteiro, formatoNome)
      });
      if (!r || r.ok !== false) setSalvo(true);
    },
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: '9px 14px',
      background: salvo ? '#E1F5EE' : '#fff',
      border: '1px solid ' + (salvo ? '#BEE5D6' : NB.bd),
      borderRadius: 9,
      fontSize: 12.5,
      fontWeight: 600,
      color: salvo ? '#0F6E56' : NB.mut
    }
  }, salvo ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(ICheck, {
    s: 13
  }), " Salvo em Meus roteiros") : 'Salvar roteiro'), /*#__PURE__*/React.createElement(BotaoCopiar, {
    primario: true,
    texto: roteiroEmTexto(roteiro, formatoNome),
    rotulo: "Copiar roteiro",
    rotuloOk: "Roteiro copiado"
  }))), iaErro && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: '#B4232A',
      marginBottom: 10
    }
  }, iaErro), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, roteiro.secoes.map(s => /*#__PURE__*/React.createElement("div", {
    key: s.k,
    style: {
      display: 'flex',
      background: '#fff',
      border: '1px solid ' + NB.bd,
      borderRadius: 14,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 5,
      background: COR_SECAO[s.k],
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 18px',
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      marginBottom: 7
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      color: COR_SECAO[s.k],
      textTransform: 'uppercase',
      letterSpacing: '0.06em'
    }
  }, s.nome), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11.5,
      color: NB.mut2
    }
  }, s.tempo)), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14,
      color: NB.txt,
      lineHeight: 1.55,
      margin: '0 0 8px',
      fontWeight: s.k === 'G' ? 600 : 400
    }
  }, s.fala), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 7,
      alignItems: 'flex-start',
      fontSize: 12,
      color: NB.mut,
      lineHeight: 1.5
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      marginTop: 2,
      color: NB.mut2
    }
  }, /*#__PURE__*/React.createElement(IVideo, {
    s: 12
  })), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("b", {
    style: {
      fontWeight: 600
    }
  }, "Na tela:"), " ", s.tela)))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))',
      gap: 12,
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement(Cartao, {
    pad: "16px 18px"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...lbl,
      marginBottom: 8
    }
  }, "Legenda sugerida"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: NB.txt,
      lineHeight: 1.6,
      whiteSpace: 'pre-line',
      margin: '0 0 12px'
    }
  }, roteiro.legenda), /*#__PURE__*/React.createElement(BotaoCopiar, {
    texto: roteiro.legenda,
    rotulo: "Copiar legenda"
  })), /*#__PURE__*/React.createElement(Cartao, {
    pad: "16px 18px",
    style: {
      background: NB.col
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...lbl,
      marginBottom: 8
    }
  }, "Antes de gravar"), /*#__PURE__*/React.createElement("ul", {
    style: {
      margin: 0,
      paddingLeft: 18,
      fontSize: 12.5,
      color: NB.mut,
      lineHeight: 1.7
    }
  }, /*#__PURE__*/React.createElement("li", null, "O gancho entra no primeiro segundo, sem \"oi gente\"."), /*#__PURE__*/React.createElement("li", null, "Fala \"contador\" ou \"escritório contábil\" logo no começo, pra pessoa saber que é pra ela."), /*#__PURE__*/React.createElement("li", null, "Use suas palavras. O roteiro é guia, não texto pra decorar."), /*#__PURE__*/React.createElement("li", null, "Celular na vertical, luz de frente e som sem eco."), /*#__PURE__*/React.createElement("li", null, "Postou? Registra o link na aba Início pra contar na meta."))))));
}

/* ======================================================================
   ABA: MEUS VÍDEOS (envio pra validação)
   ====================================================================== */
const STATUS_VIDEO = {
  analise: {
    t: 'Em análise',
    cor: '#8A5A00',
    bg: '#FFF6D6'
  },
  ajuste: {
    t: 'Precisa de ajuste',
    cor: '#B4232A',
    bg: '#FEECEC'
  },
  aprovado: {
    t: 'Aprovado, pode postar',
    cor: '#0F6E56',
    bg: '#E1F5EE'
  },
  postado: {
    t: 'Postado',
    cor: NB.azul,
    bg: '#EAF3FD'
  }
};
function VideoItem({
  v,
  campanhas
}) {
  const {
    marcarVideoPostado
  } = useApp();
  const [linkPost, setLinkPost] = useState('');
  const st = STATUS_VIDEO[v.status] || STATUS_VIDEO.analise;
  const camp = campanhas.find(c => c.id === v.campanhaId);
  return /*#__PURE__*/React.createElement(Cartao, {
    pad: "16px 18px"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      flexWrap: 'wrap',
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement(Tag, {
    cor: st.cor,
    bg: st.bg
  }, st.t), v.ideiaPropria && /*#__PURE__*/React.createElement(Tag, {
    cor: NB.pink,
    bg: "#FFF0F8"
  }, /*#__PURE__*/React.createElement(ISpark, {
    s: 11
  }), " Ideia sua"), camp && /*#__PURE__*/React.createElement(Tag, null, camp.titulo), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto',
      fontSize: 11.5,
      color: NB.mut2
    }
  }, "Enviado em ", fmtData(v.criadoEm))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: NB.txt,
      marginBottom: 4
    }
  }, v.titulo), /*#__PURE__*/React.createElement("a", {
    href: urlSegura(v.link),
    target: "_blank",
    rel: "noopener noreferrer",
    style: {
      fontSize: 12.5,
      color: NB.azul,
      textDecoration: 'none',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5
    }
  }, "Abrir vídeo ", /*#__PURE__*/React.createElement(IExt, {
    s: 11
  })), v.status === 'ajuste' && v.comentario && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 10,
      background: '#FEECEC',
      border: '1px solid #FBD5D5',
      borderRadius: 9,
      padding: '10px 12px',
      fontSize: 12.5,
      color: '#7A1D22',
      lineHeight: 1.55
    }
  }, /*#__PURE__*/React.createElement("b", {
    style: {
      fontWeight: 600
    }
  }, "O que ajustar:"), " ", v.comentario), v.status === 'aprovado' && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12,
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap',
      alignItems: 'center'
    }
  }, v.comentario && /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      fontSize: 12.5,
      color: '#0F6E56',
      marginBottom: 4
    }
  }, v.comentario), /*#__PURE__*/React.createElement("input", {
    value: linkPost,
    onChange: e => setLinkPost(e.target.value),
    placeholder: "Cola aqui o link do post (opcional)",
    style: {
      ...inp,
      flex: '1 1 220px',
      width: 'auto',
      padding: '9px 12px',
      fontSize: 13
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: () => marcarVideoPostado(v.id, /^https:\/\//i.test(linkPost.trim()) ? linkPost.trim() : ''),
    style: {
      padding: '9px 15px',
      background: NB.azul,
      border: 'none',
      borderRadius: 9,
      color: '#fff',
      fontSize: 12.5,
      fontWeight: 600
    }
  }, "Já postei")), v.status === 'postado' && v.linkPost && /*#__PURE__*/React.createElement("a", {
    href: urlSegura(v.linkPost),
    target: "_blank",
    rel: "noopener noreferrer",
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      marginTop: 8,
      marginLeft: 14,
      fontSize: 12.5,
      color: NB.azul,
      textDecoration: 'none'
    }
  }, "Ver post ", /*#__PURE__*/React.createElement(IExt, {
    s: 11
  })));
}
function VideosTab({
  irPara
}) {
  const {
    videos,
    comunicados,
    enviarVideo
  } = useApp();
  const campanhas = comunicados.filter(c => c.tipo === 'campanha');
  const [titulo, setTitulo] = useState('');
  const [link, setLink] = useState('');
  const [campanhaId, setCampanhaId] = useState('');
  const [ideiaPropria, setIdeiaPropria] = useState(false);
  const [erro, setErro] = useState('');
  const [ok, setOk] = useState(false);
  const enviar = async () => {
    setErro('');
    if (!titulo.trim()) return setErro('Dá um nome pro vídeo, pode ser o tema.');
    if (!/^https:\/\//i.test(link.trim())) return setErro('Cola o link do vídeo (Google Drive, WeTransfer, Dropbox…). Ele precisa começar com https://');
    const r = await enviarVideo({
      titulo: titulo.trim(),
      link: link.trim(),
      campanhaId,
      ideiaPropria
    });
    if (!r.ok) return setErro(r.erro);
    setTitulo('');
    setLink('');
    setCampanhaId('');
    setIdeiaPropria(false);
    setOk(true);
    setTimeout(() => setOk(false), 3500);
  };
  const ordem = {
    ajuste: 0,
    aprovado: 1,
    analise: 2,
    postado: 3
  };
  const lista = [...videos].sort((a, b) => ordem[a.status] - ordem[b.status] || (b.criadoEm || '').localeCompare(a.criadoEm || ''));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 28
    }
  }, /*#__PURE__*/React.createElement(MetasDoMes, null), /*#__PURE__*/React.createElement(Secao, {
    titulo: "Mandar vídeo pra validar",
    sub: "A gente assiste, aprova ou devolve com o que mudar. Aprovou, é só postar e repostar."
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))',
      gap: 10,
      marginBottom: 14
    }
  }, [['1', 'Monta o roteiro', 'no gerador'], ['2', 'Grava', 'do seu jeito'], ['3', 'Manda aqui', 'o link do vídeo'], ['4', 'Posta', 'quando aprovar']].map(([n, t, s]) => /*#__PURE__*/React.createElement("div", {
    key: n,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      background: NB.col,
      border: '1px solid ' + NB.bdSoft,
      borderRadius: 12,
      padding: '11px 13px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 24,
      height: 24,
      borderRadius: '50%',
      background: NB.navy1,
      color: '#fff',
      fontSize: 12,
      fontWeight: 700,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, n), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      fontWeight: 600,
      color: NB.txt
    }
  }, t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: NB.mut2
    }
  }, s))))), /*#__PURE__*/React.createElement(Cartao, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))',
      gap: '0 14px'
    }
  }, /*#__PURE__*/React.createElement(Campo, {
    rotulo: "Tema do vídeo"
  }, /*#__PURE__*/React.createElement("input", {
    value: titulo,
    onChange: e => setTitulo(e.target.value),
    placeholder: "Ex.: Radar e-CAC na segunda de manhã",
    style: {
      ...inp,
      padding: '10px 12px',
      fontSize: 13.5
    }
  })), /*#__PURE__*/React.createElement(Campo, {
    rotulo: "É pra qual campanha?"
  }, /*#__PURE__*/React.createElement(Selecao, {
    value: campanhaId,
    onChange: setCampanhaId,
    opcoes: [['', 'Nenhuma, é conteúdo livre'], ...campanhas.map(c => [c.id, c.titulo])]
  }))), /*#__PURE__*/React.createElement(Campo, {
    rotulo: "Link do vídeo",
    dica: "Sobe no Google Drive (ou onde preferir), deixa o link aberto pra quem tiver e cola aqui."
  }, /*#__PURE__*/React.createElement("input", {
    value: link,
    onChange: e => setLink(e.target.value),
    placeholder: "https://drive.google.com/…",
    style: {
      ...inp,
      padding: '10px 12px',
      fontSize: 13.5
    }
  })), /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 9,
      fontSize: 13,
      color: NB.txt,
      marginBottom: 16,
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: ideiaPropria,
    onChange: e => setIdeiaPropria(e.target.checked),
    style: {
      width: 16,
      height: 16,
      accentColor: NB.pink
    }
  }), "A ideia desse vídeo foi minha"), erro && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: '#B4232A',
      marginBottom: 12
    }
  }, erro), ok && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: '#0F6E56',
      marginBottom: 12
    }
  }, "Recebido! A gente avisa por aqui e no grupo quando validar."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      alignItems: 'center',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: enviar,
    style: {
      padding: '11px 18px',
      background: NB.azul,
      border: 'none',
      borderRadius: 10,
      color: '#fff',
      fontSize: 13.5,
      fontWeight: 600
    }
  }, "Enviar pra validação"), /*#__PURE__*/React.createElement("button", {
    onClick: () => irPara('roteiros'),
    style: {
      background: 'none',
      border: 'none',
      fontSize: 13,
      fontWeight: 600,
      color: NB.mut
    }
  }, "Ainda não gravei, quero um roteiro")))), /*#__PURE__*/React.createElement(Secao, {
    titulo: "Seus vídeos",
    sub: videos.length ? videos.length + (videos.length === 1 ? ' vídeo enviado' : ' vídeos enviados') : ''
  }, lista.length === 0 ? /*#__PURE__*/React.createElement(Vazio, null, "Você ainda não mandou nenhum vídeo. O primeiro é o mais difícil, o gerador de roteiro ajuda.") : /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, lista.map(v => /*#__PURE__*/React.createElement(VideoItem, {
    key: v.id,
    v: v,
    campanhas: campanhas
  })))));
}

/* ======================================================================
   ABA: INDICAÇÕES
   ====================================================================== */
const STATUS_IND = {
  recebida: {
    t: 'Recebida',
    cor: NB.mut,
    bg: '#F1F4F9'
  },
  contato: {
    t: 'Em contato',
    cor: NB.azul,
    bg: '#EAF3FD'
  },
  negociacao: {
    t: 'Em negociação',
    cor: '#8A5A00',
    bg: '#FFF6D6'
  },
  cliente: {
    t: 'Virou cliente',
    cor: '#0F6E56',
    bg: '#E1F5EE'
  },
  perdida: {
    t: 'Não fechou',
    cor: '#B4232A',
    bg: '#FEECEC'
  }
};
function IndicacoesTab({
  p
}) {
  const {
    indicacoes,
    registrarIndicacao
  } = useApp();
  const [form, setForm] = useState(false);
  const [nome, setNome] = useState('');
  const [empresa, setEmpresa] = useState('');
  const [contato, setContato] = useState('');
  const [produto, setProduto] = useState('Ainda não sei');
  const [obs, setObs] = useState('');
  const [erro, setErro] = useState('');
  const [filtro, setFiltro] = useState('mes');
  const salvar = async () => {
    setErro('');
    if (!nome.trim() || !contato.trim()) return setErro('Preenche pelo menos o nome e um contato (WhatsApp ou e-mail).');
    const r = await registrarIndicacao({
      nome: nome.trim(),
      empresa: empresa.trim(),
      contato: contato.trim(),
      produto,
      obs: obs.trim()
    });
    if (!r.ok) return setErro(r.erro);
    setNome('');
    setEmpresa('');
    setContato('');
    setProduto('Ainda não sei');
    setObs('');
    setForm(false);
  };
  const lista = [...indicacoes].filter(i => filtro === 'todas' || doMesAtual(i.criadoEm)).sort((a, b) => (b.criadoEm || '').localeCompare(a.criadoEm || ''));
  const clientes = indicacoes.filter(i => i.status === 'cliente').length;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 28
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(250px,1fr))',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(MetaCard, {
    icone: /*#__PURE__*/React.createElement(IUsers, {
      s: 16
    }),
    titulo: 'Indicações em ' + nomeMesAtual(),
    atual: indicacoes.filter(i => doMesAtual(i.criadoEm)).length,
    meta: METAS_MES.indicacoes,
    cor: NB.pink,
    rodape: "Quem entra pela sua página já conta sozinho. Indicação por conversa, registra aqui."
  }), /*#__PURE__*/React.createElement(Cartao, {
    pad: "18px 20px"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 38,
      height: 38,
      borderRadius: 10,
      background: '#E1F5EE',
      color: '#0F6E56',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(ITarget, {
    s: 17
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: NB.mut
    }
  }, "Indicações que viraram cliente"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 20,
      fontWeight: 700,
      color: NB.txt,
      lineHeight: 1.15
    }
  }, clientes, " ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 500,
      color: NB.mut2
    }
  }, "no total")))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: NB.mut2,
      marginTop: 12
    }
  }, "Próximo prêmio: em breve por aqui."))), /*#__PURE__*/React.createElement(Secao, {
    titulo: "Suas indicações",
    sub: "Acompanhe em que pé está cada pessoa que você indicou.",
    acao: !form && /*#__PURE__*/React.createElement("button", {
      onClick: () => setForm(true),
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding: '10px 16px',
        background: NB.pink,
        border: 'none',
        borderRadius: 9,
        color: '#fff',
        fontSize: 13,
        fontWeight: 600
      }
    }, /*#__PURE__*/React.createElement(IPlus, {
      s: 13
    }), " Indicar alguém")
  }, form && /*#__PURE__*/React.createElement(Cartao, {
    style: {
      marginBottom: 16,
      borderColor: '#FBC5E3'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14.5,
      fontWeight: 600,
      color: NB.txt,
      marginBottom: 14
    }
  }, "Nova indicação"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))',
      gap: '0 14px'
    }
  }, /*#__PURE__*/React.createElement(Campo, {
    rotulo: "Nome da pessoa"
  }, /*#__PURE__*/React.createElement("input", {
    value: nome,
    onChange: e => setNome(e.target.value),
    style: {
      ...inp,
      padding: '10px 12px',
      fontSize: 13.5
    }
  })), /*#__PURE__*/React.createElement(Campo, {
    rotulo: "Escritório ou empresa"
  }, /*#__PURE__*/React.createElement("input", {
    value: empresa,
    onChange: e => setEmpresa(e.target.value),
    style: {
      ...inp,
      padding: '10px 12px',
      fontSize: 13.5
    }
  })), /*#__PURE__*/React.createElement(Campo, {
    rotulo: "WhatsApp ou e-mail"
  }, /*#__PURE__*/React.createElement("input", {
    value: contato,
    onChange: e => setContato(e.target.value),
    style: {
      ...inp,
      padding: '10px 12px',
      fontSize: 13.5
    }
  })), /*#__PURE__*/React.createElement(Campo, {
    rotulo: "Interesse"
  }, /*#__PURE__*/React.createElement(Selecao, {
    value: produto,
    onChange: setProduto,
    opcoes: ['Ainda não sei', ...Object.keys(PRODUTOS_ROTEIRO).filter(k => k !== 'Nibo (geral)')]
  }))), /*#__PURE__*/React.createElement(Campo, {
    rotulo: "Alguma observação? (opcional)"
  }, /*#__PURE__*/React.createElement("textarea", {
    value: obs,
    onChange: e => setObs(e.target.value),
    rows: 2,
    placeholder: "Ex.: escritório com 40 clientes, sofre com conciliação",
    style: {
      ...inp,
      fontSize: 13.5,
      resize: 'vertical'
    }
  })), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 11.5,
      color: NB.mut2,
      marginBottom: 12,
      lineHeight: 1.5
    }
  }, "Avise a pessoa antes: o time do Nibo vai entrar em contato com ela."), erro && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: '#B4232A',
      marginBottom: 12
    }
  }, erro), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 9
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: salvar,
    style: {
      padding: '10px 17px',
      background: NB.pink,
      border: 'none',
      borderRadius: 9,
      color: '#fff',
      fontSize: 13,
      fontWeight: 600
    }
  }, "Registrar indicação"), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      setForm(false);
      setErro('');
    },
    style: {
      padding: '10px 15px',
      background: '#fff',
      border: '1px solid ' + NB.bd,
      borderRadius: 9,
      color: NB.mut,
      fontSize: 13,
      fontWeight: 600
    }
  }, "Cancelar"))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement(Chips, {
    valor: filtro,
    onChange: setFiltro,
    opcoes: [['mes', 'Este mês'], ['todas', 'Todas']]
  })), lista.length === 0 ? /*#__PURE__*/React.createElement(Vazio, null, filtro === 'mes' ? 'Nenhuma indicação este mês ainda. Compartilhe sua página ou registre alguém que você indicou.' : 'Nenhuma indicação ainda.') : /*#__PURE__*/React.createElement(Cartao, {
    pad: "0",
    style: {
      overflow: 'hidden'
    }
  }, lista.map((i, idx) => {
    const st = STATUS_IND[i.status] || STATUS_IND.recebida;
    return /*#__PURE__*/React.createElement("div", {
      key: i.id,
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '13px 18px',
        borderTop: idx ? '1px solid ' + NB.bdSoft : 'none',
        flexWrap: 'wrap'
      }
    }, /*#__PURE__*/React.createElement(AvatarEmbaixador, {
      nome: i.nome,
      size: 32
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: '1 1 180px',
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13.5,
        fontWeight: 600,
        color: NB.txt,
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap'
      }
    }, i.nome, i.empresa ? ' · ' + i.empresa : ''), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        color: NB.mut2
      }
    }, fmtData(i.criadoEm), " · ", i.origem === 'pagina' ? 'Veio pela sua página' : 'Registrada por você', i.produto && i.produto !== 'Ainda não sei' ? ' · ' + i.produto : '')), /*#__PURE__*/React.createElement(Tag, {
      cor: st.cor,
      bg: st.bg
    }, st.t));
  }))));
}

/* ======================================================================
   ABA: DÚVIDAS
   ====================================================================== */
const QUEM_PROCURAR = [{
  ic: /*#__PURE__*/React.createElement(IHelp, {
    s: 17
  }),
  t: 'Dúvida de como usar o Nibo',
  s: 'Procura na Central de Ajuda aqui embaixo. Não achou? Chama o chat de atendimento dentro do próprio sistema.'
}, {
  ic: /*#__PURE__*/React.createElement(IMega, {
    s: 17
  }),
  t: 'Campanha, material, vídeo e roteiro',
  s: 'Fala com a Clara, do Marketing, no grupo dos embaixadores.'
}, {
  ic: /*#__PURE__*/React.createElement(IFlask, {
    s: 17
  }),
  t: 'Teste de produto e novidades',
  s: 'A Roberta, do time de Produto, manda os convites na aba Comunicados.'
}, {
  ic: /*#__PURE__*/React.createElement(IFile, {
    s: 17
  }),
  t: 'Contrato, indicação e pagamento',
  s: 'Escreve pra marketingteam@nibo.com.'
}];
const FAQ_PROGRAMA = [['Qual é a minha meta?', 'Pelo menos ' + METAS_MES.indicacoes + ' indicações e ' + METAS_MES.videos + ' vídeos postados por mês. Seu andamento aparece na aba Início.'], ['Quando uma indicação conta?', 'Quem entra pela sua página de indicação conta sozinho. Se você indicou numa conversa, registra na aba Indicações pra gente saber que veio de você.'], ['Como meu vídeo conta na meta?', 'Postou, é só colar o link do post em "Postou um vídeo?", na aba Início. Já conta na hora.'], ['Posso fazer vídeo com uma ideia minha?', 'Pode e deve. No gerador de roteiro, escolhe "Ideia minha" e escreve o que você quer mostrar. Ideia sua, do seu jeito, costuma funcionar melhor que roteiro pronto.'], ['Dá pra usar no celular?', 'Dá, e fica igual a um app. No iPhone: Safari, botão Compartilhar, Adicionar à Tela de Início. No Android: Chrome, três pontinhos, Instalar app. O passo a passo está no topo desta aba.'], ['Onde fica o meu link?', 'Na aba Início e em Materiais. Nas campanhas, cada comunicado traz o seu link já pronto pra copiar.']];
function FaqItem({
  q,
  r
}) {
  const [aberto, setAberto] = useState(false);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid ' + NB.bdSoft
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setAberto(!aberto),
    style: {
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 10,
      background: 'none',
      border: 'none',
      padding: '14px 18px',
      textAlign: 'left',
      fontSize: 13.5,
      fontWeight: 600,
      color: NB.txt
    }
  }, q, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      color: NB.mut2,
      transform: aberto ? 'rotate(180deg)' : 'none',
      transition: 'transform 0.15s'
    }
  }, /*#__PURE__*/React.createElement(IChevD, {
    s: 15
  }))), aberto && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      color: NB.mut,
      lineHeight: 1.6,
      padding: '0 18px 15px',
      margin: 0
    }
  }, r));
}
function DuvidasTab() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(Secao, {
    titulo: "Usar no celular",
    sub: "Instale como app e abra direto da tela inicial."
  }, /*#__PURE__*/React.createElement(InstalarApp, {
    fixo: true
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 30
    }
  }), /*#__PURE__*/React.createElement(Secao, {
    titulo: "Com quem eu falo?",
    sub: "Cada tipo de dúvida tem um caminho mais rápido."
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))',
      gap: 12
    }
  }, QUEM_PROCURAR.map(q => /*#__PURE__*/React.createElement(Cartao, {
    key: q.t,
    pad: "16px 18px"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 36,
      borderRadius: 10,
      background: '#EAF3FD',
      color: NB.azul,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 10
    }
  }, q.ic), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      fontWeight: 600,
      color: NB.txt,
      marginBottom: 4
    }
  }, q.t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: NB.mut,
      lineHeight: 1.5
    }
  }, q.s))))), /*#__PURE__*/React.createElement(CentralDuvidasEmbaixador, null), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 36
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 17,
      fontWeight: 600,
      color: NB.txt,
      marginBottom: 4
    }
  }, "Sobre o programa de embaixadores"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      color: NB.mut,
      marginBottom: 14
    }
  }, "As perguntas que mais chegam pra gente."), /*#__PURE__*/React.createElement(Cartao, {
    pad: "0",
    style: {
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: -1
    }
  }, FAQ_PROGRAMA.map(([q, r]) => /*#__PURE__*/React.createElement(FaqItem, {
    key: q,
    q: q,
    r: r
  }))))));
}

/* ======================================================================
   PORTAL COM ABAS
   ====================================================================== */
const ABAS_PORTAL = [['inicio', 'Início', /*#__PURE__*/React.createElement(IHome, {
  s: 15
})], ['comunicados', 'Comunicados', /*#__PURE__*/React.createElement(IMega, {
  s: 15
})], ['roteiros', 'Roteiros', /*#__PURE__*/React.createElement(ISpark, {
  s: 15
})], ['indicacoes', 'Indicações', /*#__PURE__*/React.createElement(IUsers, {
  s: 15
})], ['materiais', 'Materiais', /*#__PURE__*/React.createElement(IFolder, {
  s: 15
})], ['duvidas', 'Dúvidas', /*#__PURE__*/React.createElement(IHelp, {
  s: 15
})]];
function EmbaixadorPortalView() {
  const {
    user,
    meuPortalEmbaixador,
    logout,
    comunicados,
    respostas,
    videos
  } = useApp();
  const p = meuPortalEmbaixador;
  const nome = p && p.nome || user.name;
  const [aba, setAba] = useState('inicio');
  const [preset, setPreset] = useState(null);
  const [presetKey, setPresetKey] = useState(0);
  const topoRef = useRef(null);
  const irPara = (a, dados) => {
    setAba(a);
    if (a === 'roteiros') {
      setPreset(dados || null);
      setPresetKey(k => k + 1);
    }
    setTimeout(() => {
      topoRef.current && topoRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }, 30);
  };
  const pendentes = comunicados.filter(c => (c.tipo === 'teste' || c.tipo === 'feedback') && !respostas[c.id]).length;
  const badge = {
    comunicados: pendentes
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100vh',
      width: '100%',
      overflowY: 'auto',
      background: NB.bg
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "nb-topo",
    style: {
      background: '#fff',
      borderBottom: '1px solid ' + NB.bd,
      padding: '16px 30px',
      display: 'flex',
      alignItems: 'center',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(NiboSymbol, {
    size: 30,
    color: NB.navy1
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 700,
      color: NB.navy1
    }
  }, "Área do Embaixador"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: NB.mut
    }
  }, nome)), /*#__PURE__*/React.createElement(AvatarEmbaixador, {
    portal: p,
    nome: nome,
    size: 34
  }), /*#__PURE__*/React.createElement("button", {
    onClick: logout,
    title: "Sair",
    style: {
      padding: 9,
      background: '#fff',
      border: '1px solid ' + NB.bd,
      borderRadius: 9,
      color: NB.mut,
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement(ILogout, {
    s: 15
  }))), /*#__PURE__*/React.createElement(EmbaixadorPortalHero, {
    p: p,
    nome: nome
  }), /*#__PURE__*/React.createElement("div", {
    ref: topoRef,
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 20,
      background: 'rgba(244,247,252,0.94)',
      backdropFilter: 'blur(8px)',
      borderBottom: '1px solid ' + NB.bd
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "nb-scrollnone",
    style: {
      maxWidth: 808,
      margin: '0 auto',
      padding: '10px 24px',
      display: 'flex',
      gap: 6,
      overflowX: 'auto'
    }
  }, ABAS_PORTAL.map(([k, t, ic]) => {
    const ativa = aba === k;
    return /*#__PURE__*/React.createElement("button", {
      key: k,
      className: "nb-aba",
      onClick: () => irPara(k),
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 7,
        padding: '8px 13px',
        borderRadius: 10,
        border: 'none',
        whiteSpace: 'nowrap',
        flexShrink: 0,
        fontSize: 13,
        fontWeight: 600,
        transition: 'all 0.15s',
        background: ativa ? NB.navy1 : 'transparent',
        color: ativa ? '#fff' : NB.mut
      }
    }, ic, " ", t, badge[k] > 0 && /*#__PURE__*/React.createElement("span", {
      style: {
        minWidth: 18,
        height: 18,
        borderRadius: 9,
        background: ativa ? '#fff' : NB.pink,
        color: ativa ? NB.navy1 : '#fff',
        fontSize: 10.5,
        fontWeight: 700,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 5px'
      }
    }, badge[k]));
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 760,
      margin: '0 auto',
      padding: '30px 24px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    key: aba,
    style: {
      animation: 'nb-col-in 0.3s ease both'
    }
  }, aba === 'inicio' && /*#__PURE__*/React.createElement(InicioTab, {
    p: p,
    irPara: irPara
  }), aba === 'comunicados' && /*#__PURE__*/React.createElement(ComunicadosTab, {
    p: p,
    irPara: irPara
  }), aba === 'roteiros' && /*#__PURE__*/React.createElement(RoteirosTab, {
    key: presetKey,
    p: p,
    preset: preset
  }), aba === 'indicacoes' && /*#__PURE__*/React.createElement(IndicacoesTab, {
    p: p
  }), aba === 'materiais' && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(EmbaixadorPortalConteudo, {
    p: p
  }), /*#__PURE__*/React.createElement(EnvioFotosEmbaixador, null)), aba === 'duvidas' && /*#__PURE__*/React.createElement(DuvidasTab, null)), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid ' + NB.bd,
      padding: '32px 0 40px',
      color: NB.mut2,
      fontSize: 13,
      display: 'flex',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: 8,
      marginTop: 40
    }
  }, /*#__PURE__*/React.createElement("span", null, "© ", new Date().getFullYear(), " Nibo · Central de Materiais de Marketing"), /*#__PURE__*/React.createElement("span", null, "Dúvidas? marketingteam@nibo.com"))));
}

/* ======================================================================
   PAINEL DO TIME (Clara e Roberta)
   Publica comunicado no portal, monta a mensagem do grupo de WhatsApp,
   valida vídeos e mostra quem respondeu aos testes.
   ====================================================================== */
function mensagemWhatsApp(c) {
  const emoji = {
    campanha: '📣',
    teste: '🧪',
    feedback: '💬',
    aviso: '📌'
  }[c.tipo] || '📌';
  let m = emoji + ' *' + (c.titulo || 'Título do comunicado') + '*\n\n' + (c.texto || 'Texto do comunicado.');
  if (c.tipo === 'campanha') {
    if (c.ate) m += '\n\n📅 No ar até ' + fmtData(c.ate);
    m += '\n\n🔗 Seu link personalizado, as peças e um roteiro pronto estão na Área do Embaixador:\n' + LINK_PORTAL;
  } else if (c.tipo === 'teste') {
    m += '\n\n👉 Quer participar? Responde lá na Área do Embaixador, em Comunicados:\n' + LINK_PORTAL;
  } else if (c.tipo === 'feedback') {
    m += '\n\n👉 Deixa sua resposta na Área do Embaixador, em Comunicados:\n' + LINK_PORTAL;
  }
  m += '\n\n_' + (c.autor || '') + '_';
  return m;
}

/* Painel do time em 3 passos: quem são → o que mandamos → o que volta. */
const GRUPOS_TIME = [{
  id: 'pessoas',
  t: 'Embaixadores',
  ic: /*#__PURE__*/React.createElement(IUsers, {
    s: 15
  }),
  sub: 'Quem são, quem está chegando e os contratos.',
  subs: [['embaixadores', 'Todos'], ['cadastros', 'Novos (cadastro)'], ['contratos', 'Contratos']]
}, {
  id: 'comunicacao',
  t: 'Comunicação',
  ic: /*#__PURE__*/React.createElement(IMega, {
    s: 15
  }),
  sub: 'O que vocês mandam pra eles e o que eles respondem.',
  subs: [['comunicados', 'Novo comunicado'], ['respostas', 'Respostas'], ['ideias', 'Ideias de vídeo']]
}, {
  id: 'resultados',
  t: 'Resultados',
  ic: /*#__PURE__*/React.createElement(ITarget, {
    s: 15
  }),
  sub: 'O que está voltando: indicações e vídeos postados.',
  subs: [['indicacoes', 'Indicações'], ['videos', 'Vídeos postados']]
}];
function PainelTime() {
  const {
    comunicados,
    publicarComunicado,
    videos,
    validarVideo,
    respostasTodas,
    embaixadorPorUid,
    indicacoes,
    cadastros,
    logout,
    user,
    ideias,
    verComoEmbaixador,
    embaixadores
  } = useApp();
  const [tipo, setTipo] = useState('campanha');
  const [autor, setAutor] = useState('Clara Abrantes, Marketing');
  const [titulo, setTitulo] = useState('');
  const [texto, setTexto] = useState('');
  const [produto, setProduto] = useState('');
  const [ate, setAte] = useState('');
  const [vagas, setVagas] = useState('');
  const [proximoPasso, setProximoPasso] = useState('');
  const [publicado, setPublicado] = useState(false);
  const [comentarios, setComentarios] = useState({});
  const rascunho = {
    tipo,
    autor,
    titulo,
    texto,
    produto,
    ate,
    vagas,
    proximoPasso
  };
  const msg = mensagemWhatsApp(rascunho);
  const publicar = async () => {
    if (!titulo.trim() || !texto.trim()) return;
    await publicarComunicado({
      ...rascunho,
      titulo: titulo.trim(),
      texto: texto.trim(),
      vagas: vagas ? Number(vagas) : undefined
    });
    if (WHATSAPP_WEBHOOK) {
      try {
        await fetch(WHATSAPP_WEBHOOK, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            mensagem: msg,
            tipo
          })
        });
      } catch (e) {}
    }
    setPublicado(true);
    setTimeout(() => setPublicado(false), 3500);
    setTitulo('');
    setTexto('');
    setProduto('');
    setAte('');
    setVagas('');
    setProximoPasso('');
  };
  const [abaTime, setAbaTime] = useState('embaixadores');
  const fila = videos.filter(v => v.status === 'analise');
  const contagem = {
    cadastros: cadastros.filter(c => c.etapa !== 'ativo').length,
    ideias: (ideias || []).filter(i => !i.publica && i.origem === 'embaixador').length,
    indicacoes: indicacoes.filter(i => i.status === 'recebida').length
  };
  const comRespostas = comunicados.filter(c => c.tipo === 'teste' || c.tipo === 'feedback');
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100vh',
      width: '100%',
      overflowY: 'auto',
      background: NB.bg
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "nb-topo",
    style: {
      background: '#fff',
      borderBottom: '1px solid ' + NB.bd,
      padding: '16px 30px',
      display: 'flex',
      alignItems: 'center',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(NiboSymbol, {
    size: 30,
    color: NB.navy1
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 700,
      color: NB.navy1
    }
  }, "Painel do time"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: NB.mut
    }
  }, user && user.email ? user.email : 'Embaixadores, comunicação e resultados')), verComoEmbaixador && embaixadores && embaixadores.length > 0 && /*#__PURE__*/React.createElement("button", {
    onClick: () => verComoEmbaixador((embaixadores.find(e => e.status !== 'Finalizada') || embaixadores[0]).id),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 7,
      padding: '9px 14px',
      background: '#EAF3FD',
      border: '1px solid #D6E6F8',
      borderRadius: 9,
      fontSize: 12.5,
      fontWeight: 600,
      color: NB.azul,
      whiteSpace: 'nowrap'
    }
  }, /*#__PURE__*/React.createElement(IUsers, {
    s: 14
  }), " ", /*#__PURE__*/React.createElement("span", {
    className: "nb-so-desktop"
  }, "Ver como embaixador"), /*#__PURE__*/React.createElement("span", {
    className: "nb-so-celular"
  }, "Ver como")), logout && /*#__PURE__*/React.createElement("button", {
    onClick: logout,
    title: "Sair",
    style: {
      padding: 9,
      background: '#fff',
      border: '1px solid ' + NB.bd,
      borderRadius: 9,
      color: NB.mut,
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement(ILogout, {
    s: 15
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderBottom: '1px solid ' + NB.bd,
      background: '#fff'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "nb-scrollnone",
    style: {
      maxWidth: 980,
      margin: '0 auto',
      padding: '10px 24px',
      display: 'flex',
      gap: 6,
      overflowX: 'auto'
    }
  }, GRUPOS_TIME.map(g => {
    const n = g.subs.reduce((s, [k]) => s + (contagem[k] || 0), 0);
    const ativo = g.subs.some(([k]) => k === abaTime);
    return /*#__PURE__*/React.createElement("button", {
      key: g.id,
      className: "nb-aba",
      onClick: () => setAbaTime(g.subs[0][0]),
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 7,
        padding: '9px 16px',
        borderRadius: 10,
        border: 'none',
        whiteSpace: 'nowrap',
        fontSize: 13.5,
        fontWeight: 600,
        background: ativo ? NB.navy1 : 'transparent',
        color: ativo ? '#fff' : NB.mut
      }
    }, g.ic, " ", g.t, n > 0 && /*#__PURE__*/React.createElement("span", {
      style: {
        minWidth: 18,
        height: 18,
        borderRadius: 9,
        background: ativo ? '#fff' : NB.pink,
        color: ativo ? NB.navy1 : '#fff',
        fontSize: 10.5,
        fontWeight: 700,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 5px'
      }
    }, n));
  }))), (() => {
    const g = GRUPOS_TIME.find(g => g.subs.some(([k]) => k === abaTime));
    return g && /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 980,
        margin: '0 auto',
        padding: '18px 24px 0'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12.5,
        color: NB.mut,
        marginBottom: 10
      }
    }, g.sub), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 7,
        flexWrap: 'wrap'
      }
    }, g.subs.map(([k, t]) => /*#__PURE__*/React.createElement("button", {
      key: k,
      onClick: () => setAbaTime(k),
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding: '7px 13px',
        borderRadius: 20,
        fontSize: 12.5,
        fontWeight: 600,
        background: abaTime === k ? '#EAF3FD' : '#fff',
        color: abaTime === k ? NB.azul : NB.mut,
        border: '1px solid ' + (abaTime === k ? '#D6E6F8' : NB.bd)
      }
    }, t, contagem[k] > 0 && /*#__PURE__*/React.createElement("span", {
      style: {
        minWidth: 16,
        height: 16,
        borderRadius: 8,
        background: NB.pink,
        color: '#fff',
        fontSize: 10,
        fontWeight: 700,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 4px'
      }
    }, contagem[k])))));
  })(), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 980,
      margin: '0 auto',
      padding: '30px 24px 60px',
      display: 'flex',
      flexDirection: 'column',
      gap: 34
    }
  }, abaTime === 'comunicados' && /*#__PURE__*/React.createElement(Secao, {
    titulo: "Novo comunicado",
    sub: "Publica no portal de todos os embaixadores e já sai a mensagem pronta pro grupo."
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(320px,1fr))',
      gap: 16,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement(Cartao, null, /*#__PURE__*/React.createElement(Campo, {
    rotulo: "Tipo"
  }, /*#__PURE__*/React.createElement(Chips, {
    valor: tipo,
    onChange: setTipo,
    opcoes: [['campanha', 'Campanha'], ['teste', 'Teste de produto'], ['feedback', 'Pedido de feedback'], ['aviso', 'Aviso']]
  })), /*#__PURE__*/React.createElement(Campo, {
    rotulo: "Quem está enviando"
  }, /*#__PURE__*/React.createElement(Selecao, {
    value: autor,
    onChange: setAutor,
    opcoes: ['Clara Abrantes, Marketing', 'Roberta Rocha, Produto', 'Mariana Araújo, Marketing']
  })), /*#__PURE__*/React.createElement(Campo, {
    rotulo: "Título"
  }, /*#__PURE__*/React.createElement("input", {
    value: titulo,
    onChange: e => setTitulo(e.target.value),
    placeholder: tipo === 'teste' ? 'Ex.: Teste fechado da nova tela do Conciliador' : 'Ex.: Black Friday do Radar e-CAC',
    style: {
      ...inp,
      padding: '10px 12px',
      fontSize: 13.5
    }
  })), /*#__PURE__*/React.createElement(Campo, {
    rotulo: tipo === 'feedback' ? 'Pergunta' : 'Texto'
  }, /*#__PURE__*/React.createElement("textarea", {
    value: texto,
    onChange: e => setTexto(e.target.value),
    rows: 5,
    style: {
      ...inp,
      fontSize: 13.5,
      resize: 'vertical',
      lineHeight: 1.5
    },
    placeholder: tipo === 'teste' ? 'O que vai ser testado, por quanto tempo e o que a gente espera do embaixador.' : 'Escreve como você mandaria no grupo.'
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '0 12px'
    }
  }, /*#__PURE__*/React.createElement(Campo, {
    rotulo: "Produto"
  }, /*#__PURE__*/React.createElement(Selecao, {
    value: produto,
    onChange: setProduto,
    opcoes: [['', 'Nenhum'], ...Object.keys(PRODUTOS_ROTEIRO).filter(k => k !== 'Nibo (geral)')]
  })), tipo === 'campanha' && /*#__PURE__*/React.createElement(Campo, {
    rotulo: "No ar até"
  }, /*#__PURE__*/React.createElement("input", {
    type: "date",
    value: ate,
    onChange: e => setAte(e.target.value),
    style: {
      ...inp,
      padding: '9px 12px',
      fontSize: 13.5
    }
  })), tipo === 'teste' && /*#__PURE__*/React.createElement(Campo, {
    rotulo: "Vagas"
  }, /*#__PURE__*/React.createElement("input", {
    type: "number",
    min: "1",
    value: vagas,
    onChange: e => setVagas(e.target.value),
    style: {
      ...inp,
      padding: '9px 12px',
      fontSize: 13.5
    }
  }))), tipo === 'teste' && /*#__PURE__*/React.createElement(Campo, {
    rotulo: "O que acontece depois que aceitam",
    dica: "Aparece pro embaixador quando ele clica em Quero testar."
  }, /*#__PURE__*/React.createElement("input", {
    value: proximoPasso,
    onChange: e => setProximoPasso(e.target.value),
    placeholder: "Ex.: Em até 2 dias a Roberta te chama com o acesso.",
    style: {
      ...inp,
      padding: '10px 12px',
      fontSize: 13.5
    }
  })), publicado && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: '#0F6E56',
      marginBottom: 12
    }
  }, "Publicado no portal. Agora é só mandar a mensagem no grupo."), /*#__PURE__*/React.createElement("button", {
    onClick: publicar,
    disabled: !titulo.trim() || !texto.trim(),
    style: {
      padding: '11px 18px',
      background: !titulo.trim() || !texto.trim() ? NB.mut2 : NB.navy1,
      border: 'none',
      borderRadius: 10,
      color: '#fff',
      fontSize: 13.5,
      fontWeight: 600
    }
  }, "Publicar no portal")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      ...lbl,
      marginBottom: 8
    }
  }, "Mensagem do grupo"), /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#E5DDD5',
      borderRadius: 16,
      padding: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#DCF8C6',
      borderRadius: '12px 12px 4px 12px',
      padding: '10px 12px',
      fontSize: 13,
      color: '#111',
      lineHeight: 1.5,
      whiteSpace: 'pre-wrap',
      wordBreak: 'break-word',
      boxShadow: '0 1px 1px rgba(0,0,0,0.08)'
    }
  }, msg)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap',
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement(BotaoCopiar, {
    primario: true,
    texto: msg,
    rotulo: "Copiar mensagem",
    rotuloOk: "Mensagem copiada"
  }), /*#__PURE__*/React.createElement("a", {
    href: 'https://api.whatsapp.com/send?text=' + encodeURIComponent(msg),
    target: "_blank",
    rel: "noopener noreferrer",
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: '9px 14px',
      background: '#25D366',
      borderRadius: 9,
      color: '#fff',
      fontSize: 12.5,
      fontWeight: 600,
      textDecoration: 'none'
    }
  }, "Abrir no WhatsApp ", /*#__PURE__*/React.createElement(IExt, {
    s: 12
  }))), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 11.5,
      color: NB.mut2,
      lineHeight: 1.5,
      marginTop: 10
    }
  }, WHATSAPP_WEBHOOK ? 'Envio automático ligado: ao publicar, a mensagem vai pro grupo.' : 'Por enquanto o envio pro grupo é manual: copia ou abre no WhatsApp e escolhe o grupo.')))), abaTime === 'videos' && /*#__PURE__*/React.createElement(VideosGestao, null), abaTime === 'ideias' && /*#__PURE__*/React.createElement(IdeiasGestao, null), abaTime === 'respostas' && /*#__PURE__*/React.createElement(Secao, {
    titulo: "Respostas de testes e feedbacks",
    sub: "Quem topou cada teste e o que os embaixadores responderam."
  }, comRespostas.length === 0 ? /*#__PURE__*/React.createElement(Vazio, null, "Nenhum teste ou pedido de feedback publicado.") : /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))',
      gap: 12
    }
  }, comRespostas.map(c => {
    const rs = respostasTodas.filter(x => x.comunicadoId === c.id);
    const aceitos = rs.filter(x => x.resposta === 'aceito').length;
    const tp = TIPOS_COMUNICADO[c.tipo];
    return /*#__PURE__*/React.createElement(Cartao, {
      key: c.id,
      pad: "16px 18px"
    }, /*#__PURE__*/React.createElement(Tag, {
      cor: tp.cor,
      bg: tp.bg,
      bd: tp.bd
    }, tp.ic, " ", tp.t), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13.5,
        fontWeight: 600,
        color: NB.txt,
        margin: '8px 0 10px'
      }
    }, c.titulo), c.tipo === 'teste' && rs.length > 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        color: NB.mut,
        marginBottom: 10
      }
    }, aceitos, " topa", aceitos === 1 ? '' : 'ram', c.vagas ? ' de ' + c.vagas + ' vagas' : ''), rs.length === 0 ? /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12.5,
        color: NB.mut2
      }
    }, "Ninguém respondeu ainda.") : /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 9
      }
    }, rs.map(r => {
      const e = embaixadorPorUid(r.uid) || {};
      return /*#__PURE__*/React.createElement("div", {
        key: r.id || r.uid,
        style: {
          display: 'flex',
          gap: 9,
          alignItems: 'flex-start'
        }
      }, /*#__PURE__*/React.createElement(AvatarEmbaixador, {
        portal: e,
        nome: e.nome,
        size: 26
      }), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 12.5,
          color: NB.mut,
          lineHeight: 1.5,
          minWidth: 0
        }
      }, /*#__PURE__*/React.createElement("b", {
        style: {
          fontWeight: 600,
          color: NB.txt
        }
      }, e.nome || 'Embaixador'), ' ', c.tipo === 'teste' ? r.resposta === 'aceito' ? 'topou participar' : 'preferiu ficar de fora' : '"' + r.resposta + '"'));
    })));
  }))), abaTime === 'cadastros' && /*#__PURE__*/React.createElement(CadastrosGestao, null), abaTime === 'embaixadores' && /*#__PURE__*/React.createElement(EmbaixadoresGestao, null), abaTime === 'contratos' && /*#__PURE__*/React.createElement(ContratosGestao, null), abaTime === 'indicacoes' && /*#__PURE__*/React.createElement(IndicacoesGestao, null)));
}

/* ---------- Gestão: embaixadores (contrato, LP, foto, acesso) ---------- */
function EmbaixadorGestaoCard({
  e
}) {
  const {
    salvarEmbaixador,
    indicacoes,
    videos,
    verComoEmbaixador,
    criarAcessoEmbaixador,
    excluirEmbaixador
  } = useApp();
  const [criando, setCriando] = useState(false);
  const [confirmaExcluir, setConfirmaExcluir] = useState(false);
  const encerrada = e.status === 'Finalizada';
  const [aberto, setAberto] = useState(false);
  const [contratoUrl, setContratoUrl] = useState(e.contratoUrl || '');
  const [lpUrl, setLpUrl] = useState(e.lpUrl || '');
  const [fotoLp, setFotoLp] = useState(e.fotoLp || '');
  const [email, setEmail] = useState(e.email || '');
  const [erro, setErro] = useState('');
  const [ok, setOk] = useState(false);
  const lp = lpDoEmbaixador(e);
  const foto = fotoDoEmbaixador(e);
  const indMes = indicacoes.filter(i => i.uid === e.uid && doMesAtual(i.criadoEm)).length + (e.indMes || 0);
  const vidMes = videos.filter(v => v.uid === e.uid && doMesAtual(v.criadoEm) && (v.status === 'aprovado' || v.status === 'postado')).length + (e.vidMes || 0);
  const salvar = async () => {
    setErro('');
    for (const [nome, v] of [['contrato', contratoUrl], ['LP', lpUrl], ['imagem', fotoLp]]) {
      if (v && !/^https:\/\//i.test(v.trim())) return setErro('O link de ' + nome + ' precisa começar com https://');
    }
    if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) return setErro('E-mail inválido.');
    const r = await salvarEmbaixador(e.id, {
      contratoUrl: contratoUrl.trim(),
      lpUrl: lpUrl.trim(),
      fotoLp: fotoLp.trim(),
      ...(e.uid ? {} : {
        email: email.trim().toLowerCase()
      })
    });
    if (r && r.ok === false) return setErro(r.erro);
    setOk(true);
    setTimeout(() => setOk(false), 2500);
  };
  return /*#__PURE__*/React.createElement(Cartao, {
    pad: "0",
    style: {
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 13,
      padding: '14px 18px',
      flexWrap: 'wrap'
    }
  }, foto ? /*#__PURE__*/React.createElement("img", {
    src: foto,
    alt: "",
    style: {
      width: 44,
      height: 44,
      borderRadius: '50%',
      objectFit: 'cover',
      objectPosition: 'center top',
      flexShrink: 0
    }
  }) : /*#__PURE__*/React.createElement(AvatarEmbaixador, {
    nome: e.nome,
    size: 44
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '1 1 200px',
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: NB.txt
    }
  }, e.nome), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      flexWrap: 'wrap',
      marginTop: 5
    }
  }, /*#__PURE__*/React.createElement(Tag, {
    cor: e.status === 'Ativa' ? '#0F6E56' : NB.mut,
    bg: e.status === 'Ativa' ? '#E1F5EE' : '#F1F4F9'
  }, e.status || 'Sem status'), /*#__PURE__*/React.createElement(Tag, {
    cor: e.contratoUrl ? '#0F6E56' : '#8A5A00',
    bg: e.contratoUrl ? '#E1F5EE' : '#FFF6D6'
  }, e.contratoUrl ? 'Contrato ok' : 'Sem contrato'), !lp && /*#__PURE__*/React.createElement(Tag, {
    cor: "#8A5A00",
    bg: "#FFF6D6"
  }, "Sem LP"), lp && !foto && /*#__PURE__*/React.createElement(Tag, {
    cor: "#8A5A00",
    bg: "#FFF6D6"
  }, "Sem foto"), !e.uid && /*#__PURE__*/React.createElement(Tag, {
    cor: "#8A5A00",
    bg: "#FFF6D6"
  }, "Sem acesso"))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: NB.mut,
      textAlign: 'right',
      lineHeight: 1.6
    }
  }, /*#__PURE__*/React.createElement("div", null, indMes, "/", METAS_MES.indicacoes, " indicações"), /*#__PURE__*/React.createElement("div", null, vidMes, "/", METAS_MES.videos, " vídeos")), verComoEmbaixador && /*#__PURE__*/React.createElement("button", {
    onClick: () => verComoEmbaixador(e.id),
    style: {
      padding: '8px 13px',
      background: '#EAF3FD',
      border: '1px solid #D6E6F8',
      borderRadius: 9,
      fontSize: 12.5,
      fontWeight: 600,
      color: NB.azul
    }
  }, "Ver como"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setAberto(!aberto),
    style: {
      padding: '8px 13px',
      background: '#fff',
      border: '1px solid ' + NB.bd,
      borderRadius: 9,
      fontSize: 12.5,
      fontWeight: 600,
      color: NB.mut
    }
  }, aberto ? 'Fechar' : 'Editar')), aberto && /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid ' + NB.bdSoft,
      background: NB.col,
      padding: '16px 18px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))',
      gap: '0 14px'
    }
  }, /*#__PURE__*/React.createElement(Campo, {
    rotulo: "E-mail de acesso",
    dica: e.uid ? 'Login já criado. Pra trocar o e-mail, fale com quem administra o Firebase.' : 'É com ele que o embaixador entra.'
  }, /*#__PURE__*/React.createElement("input", {
    value: email,
    onChange: x => setEmail(x.target.value),
    disabled: !!e.uid,
    placeholder: "nome@email.com",
    style: {
      ...inp,
      padding: '9px 12px',
      fontSize: 13,
      opacity: e.uid ? 0.7 : 1
    }
  })), /*#__PURE__*/React.createElement(Campo, {
    rotulo: "Contrato (PDF)",
    dica: "Arquivo no Drive compartilhado só com o e-mail do embaixador. Nunca 'qualquer pessoa com o link'."
  }, /*#__PURE__*/React.createElement("input", {
    value: contratoUrl,
    onChange: x => setContratoUrl(x.target.value),
    placeholder: "https://drive.google.com/…",
    style: {
      ...inp,
      padding: '9px 12px',
      fontSize: 13
    }
  })), /*#__PURE__*/React.createElement(Campo, {
    rotulo: "Página de indicação",
    dica: lp && !e.lpUrl ? 'Achada automaticamente pela planilha: ' + lp : 'Deixe vazio pra usar a da planilha.'
  }, /*#__PURE__*/React.createElement("input", {
    value: lpUrl,
    onChange: x => setLpUrl(x.target.value),
    placeholder: lp || 'https://conteudo.nibo.com.br/embaixadores/…',
    style: {
      ...inp,
      padding: '9px 12px',
      fontSize: 13
    }
  })), /*#__PURE__*/React.createElement(Campo, {
    rotulo: "Imagem da LP (foto)",
    dica: lpImagemDoEmbaixador(e) ? 'Já vem da LP automaticamente.' : 'No HubSpot: clique com o botão direito na foto da LP, copie o endereço da imagem e cole aqui.'
  }, /*#__PURE__*/React.createElement("input", {
    value: fotoLp,
    onChange: x => setFotoLp(x.target.value),
    placeholder: "https://conteudo.nibo.com.br/hs-fs/hubfs/…",
    style: {
      ...inp,
      padding: '9px 12px',
      fontSize: 13
    }
  }))), erro && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: '#B4232A',
      marginBottom: 10
    }
  }, erro), ok && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: '#0F6E56',
      marginBottom: 10
    }
  }, "Salvo."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 9,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: salvar,
    style: {
      padding: '9px 16px',
      background: NB.navy1,
      border: 'none',
      borderRadius: 9,
      color: '#fff',
      fontSize: 13,
      fontWeight: 600
    }
  }, "Salvar"), !e.uid && criarAcessoEmbaixador && /*#__PURE__*/React.createElement("button", {
    disabled: criando,
    onClick: async () => {
      setErro('');
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) return setErro('Coloca o e-mail do embaixador antes de criar o acesso.');
      setCriando(true);
      const r = await criarAcessoEmbaixador({
        nome: e.nome,
        email: email.trim().toLowerCase(),
        jornada: e.jornada,
        docId: e.id
      });
      setCriando(false);
      if (!r.ok) setErro(r.erro);else {
        setOk(true);
        setTimeout(() => setOk(false), 2500);
      }
    },
    style: {
      padding: '9px 16px',
      background: '#1D9E75',
      border: 'none',
      borderRadius: 9,
      color: '#fff',
      fontSize: 13,
      fontWeight: 600,
      opacity: criando ? 0.7 : 1
    }
  }, criando ? 'Criando…' : 'Criar acesso e mandar e-mail')), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid ' + NB.bd,
      marginTop: 16,
      paddingTop: 14,
      display: 'flex',
      gap: 9,
      flexWrap: 'wrap',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: async () => {
      await salvarEmbaixador(e.id, {
        status: encerrada ? 'Ativa' : 'Finalizada',
        ...(encerrada ? {} : {
          encerradoEm: hojeISO()
        })
      });
    },
    style: {
      padding: '8px 14px',
      background: '#fff',
      border: '1px solid ' + NB.bd,
      borderRadius: 9,
      fontSize: 12.5,
      fontWeight: 600,
      color: NB.mut
    }
  }, encerrada ? 'Reativar parceria' : 'Encerrar parceria'), !confirmaExcluir ? /*#__PURE__*/React.createElement("button", {
    onClick: () => setConfirmaExcluir(true),
    style: {
      padding: '8px 14px',
      background: '#fff',
      border: '1px solid #FBD5D5',
      borderRadius: 9,
      fontSize: 12.5,
      fontWeight: 600,
      color: '#B4232A'
    }
  }, "Excluir embaixador") : /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      alignItems: 'center',
      flexWrap: 'wrap',
      background: '#FEECEC',
      border: '1px solid #FBD5D5',
      borderRadius: 9,
      padding: '8px 12px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12.5,
      color: '#7A1D22'
    }
  }, "Apaga o perfil de ", e.nome.split(' ')[0], " e corta o acesso. Não dá pra desfazer."), /*#__PURE__*/React.createElement("button", {
    onClick: async () => {
      const r = await excluirEmbaixador(e.id);
      if (r && r.ok === false) {
        setErro(r.erro);
        setConfirmaExcluir(false);
      }
    },
    style: {
      padding: '6px 12px',
      background: '#B4232A',
      border: 'none',
      borderRadius: 8,
      color: '#fff',
      fontSize: 12,
      fontWeight: 600
    }
  }, "Excluir de vez"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setConfirmaExcluir(false),
    style: {
      padding: '6px 12px',
      background: '#fff',
      border: '1px solid ' + NB.bd,
      borderRadius: 8,
      color: NB.mut,
      fontSize: 12,
      fontWeight: 600
    }
  }, "Cancelar"))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: NB.mut2,
      marginTop: 8,
      lineHeight: 1.5
    }
  }, "Encerrar guarda o histórico e corta o acesso ao portal. Excluir apaga o perfil; indicações e vídeos antigos ficam guardados.")));
}
function NovoEmbaixadorForm({
  onFechar
}) {
  const {
    criarAcessoEmbaixador,
    adicionarEmbaixador
  } = useApp();
  const [comLogin, setComLogin] = useState(true);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [jornada, setJornada] = useState('Contador');
  const [lpUrl, setLpUrl] = useState('');
  const [erro, setErro] = useState('');
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState('');
  const criar = async () => {
    setErro('');
    if (!nome.trim()) return setErro('Coloca o nome.');
    if ((comLogin || email.trim()) && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) return setErro(comLogin ? 'Pra criar o login, coloca um e-mail válido.' : 'E-mail inválido.');
    if (lpUrl && !/^https:\/\//.test(lpUrl.trim())) return setErro('O link da LP precisa começar com https://');
    setBusy(true);
    const dados = {
      nome: nome.trim(),
      email: email.trim().toLowerCase(),
      jornada,
      lpUrl: lpUrl.trim()
    };
    const r = comLogin ? await criarAcessoEmbaixador(dados) : await adicionarEmbaixador(dados);
    setBusy(false);
    if (!r.ok) return setErro(r.erro);
    setOk(comLogin ? 'Acesso criado. ' + nome.trim().split(' ')[0] + ' recebeu um e-mail pra criar a senha.' : nome.trim().split(' ')[0] + ' foi adicionado(a). Quando quiser, crie o acesso em Editar.');
    setNome('');
    setEmail('');
    setLpUrl('');
  };
  return /*#__PURE__*/React.createElement(Cartao, {
    style: {
      marginBottom: 14,
      borderColor: '#D6E6F8'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14.5,
      fontWeight: 600,
      color: NB.txt,
      marginBottom: 4
    }
  }, "Adicionar embaixador"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: NB.mut,
      marginBottom: 14,
      lineHeight: 1.5
    }
  }, "Pra quem já é embaixador. A foto vem da LP. Quem chega pelo cadastro público entra pela aba Novos embaixadores."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))',
      gap: '0 14px'
    }
  }, /*#__PURE__*/React.createElement(Campo, {
    rotulo: "Nome (igual à planilha)"
  }, /*#__PURE__*/React.createElement("input", {
    value: nome,
    onChange: x => setNome(x.target.value),
    style: {
      ...inp,
      padding: '9px 12px',
      fontSize: 13
    }
  })), /*#__PURE__*/React.createElement(Campo, {
    rotulo: comLogin ? 'E-mail dele' : 'E-mail dele (opcional)'
  }, /*#__PURE__*/React.createElement("input", {
    value: email,
    onChange: x => setEmail(x.target.value),
    style: {
      ...inp,
      padding: '9px 12px',
      fontSize: 13
    }
  })), /*#__PURE__*/React.createElement(Campo, {
    rotulo: "Link da LP (opcional)",
    dica: "Vazio = usa o da planilha."
  }, /*#__PURE__*/React.createElement("input", {
    value: lpUrl,
    onChange: x => setLpUrl(x.target.value),
    placeholder: "https://conteudo.nibo.com.br/…",
    style: {
      ...inp,
      padding: '9px 12px',
      fontSize: 13
    }
  })), /*#__PURE__*/React.createElement(Campo, {
    rotulo: "Jornada"
  }, /*#__PURE__*/React.createElement(Chips, {
    valor: jornada,
    onChange: setJornada,
    opcoes: Object.keys(JORNADAS).map(k => [k, JORNADAS[k].t])
  }))), /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 9,
      fontSize: 13,
      color: NB.txt,
      marginBottom: 14,
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: comLogin,
    onChange: x => setComLogin(x.target.checked),
    style: {
      width: 16,
      height: 16,
      accentColor: NB.navy1
    }
  }), "Já criar o login e mandar o e-mail pra ele criar a senha"), erro && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: '#B4232A',
      marginBottom: 10
    }
  }, erro), ok && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: '#0F6E56',
      marginBottom: 10
    }
  }, ok), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 9
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: criar,
    disabled: busy,
    style: {
      padding: '10px 16px',
      background: NB.navy1,
      border: 'none',
      borderRadius: 9,
      color: '#fff',
      fontSize: 13,
      fontWeight: 600,
      opacity: busy ? 0.7 : 1
    }
  }, busy ? 'Salvando…' : comLogin ? 'Adicionar e criar acesso' : 'Adicionar'), /*#__PURE__*/React.createElement("button", {
    onClick: onFechar,
    style: {
      padding: '10px 15px',
      background: '#fff',
      border: '1px solid ' + NB.bd,
      borderRadius: 9,
      color: NB.mut,
      fontSize: 13,
      fontWeight: 600
    }
  }, "Fechar")));
}
function EmbaixadoresGestao() {
  const {
    embaixadores,
    criarAcessoEmbaixador
  } = useApp();
  const [novo, setNovo] = useState(false);
  const [filtro, setFiltro] = useState('Ativa');
  const lista = embaixadores.filter(e => filtro === 'todos' || (e.status || '') === filtro);
  const pend = embaixadores.filter(e => e.status === 'Ativa' && (!e.contratoUrl || !e.uid)).length;
  return /*#__PURE__*/React.createElement(Secao, {
    titulo: "Embaixadores",
    sub: 'Contrato, página, foto e acesso de cada um. ' + (pend ? pend + ' ativos com pendência.' : 'Nenhuma pendência.'),
    acao: criarAcessoEmbaixador && !novo && /*#__PURE__*/React.createElement("button", {
      onClick: () => setNovo(true),
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding: '10px 16px',
        background: NB.navy1,
        border: 'none',
        borderRadius: 9,
        color: '#fff',
        fontSize: 13,
        fontWeight: 600
      }
    }, /*#__PURE__*/React.createElement(IPlus, {
      s: 13
    }), " Adicionar embaixador")
  }, novo && /*#__PURE__*/React.createElement(NovoEmbaixadorForm, {
    onFechar: () => setNovo(false)
  }), embaixadores.length === 0 && /*#__PURE__*/React.createElement(Vazio, null, "Nenhum embaixador com acesso ainda. Use \"Adicionar embaixador\" ou a esteira de Novos embaixadores."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement(Chips, {
    valor: filtro,
    onChange: setFiltro,
    opcoes: [['Ativa', 'Ativos'], ['Finalizada', 'Finalizados'], ['todos', 'Todos']]
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, lista.map(e => /*#__PURE__*/React.createElement(EmbaixadorGestaoCard, {
    key: e.id,
    e: e
  }))));
}

/* ---------- Gestão: indicações ---------- */
function IndicacoesGestao() {
  const {
    indicacoes,
    atualizarIndicacao,
    embaixadorPorUid
  } = useApp();
  const lista = [...indicacoes].sort((a, b) => (b.criadoEm || '').localeCompare(a.criadoEm || ''));
  return /*#__PURE__*/React.createElement(Secao, {
    titulo: "Indicações",
    sub: "Atualize o status e o embaixador vê na hora. Contato da pessoa indicada só aparece aqui, pro time."
  }, lista.length === 0 ? /*#__PURE__*/React.createElement(Vazio, null, "Nenhuma indicação.") : /*#__PURE__*/React.createElement(Cartao, {
    pad: "0",
    style: {
      overflow: 'hidden'
    }
  }, lista.map((i, idx) => /*#__PURE__*/React.createElement("div", {
    key: i.id,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '13px 18px',
      borderTop: idx ? '1px solid ' + NB.bdSoft : 'none',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '1 1 220px',
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      fontWeight: 600,
      color: NB.txt
    }
  }, i.nome, i.empresa ? ' · ' + i.empresa : ''), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: NB.mut2
    }
  }, fmtData(i.criadoEm), " · por ", (embaixadorPorUid(i.uid) || {}).nome || 'embaixador', i.contato ? ' · ' + i.contato : '', i.produto && i.produto !== 'Ainda não sei' ? ' · ' + i.produto : ''), i.obs && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: NB.mut,
      marginTop: 3
    }
  }, i.obs)), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 170
    }
  }, /*#__PURE__*/React.createElement(Selecao, {
    value: i.status,
    onChange: v => atualizarIndicacao(i.id, v),
    opcoes: Object.keys(STATUS_IND).map(k => [k, STATUS_IND[k].t])
  }))))));
}

/* ======================================================================
   CHEGADA DE EMBAIXADOR NOVO
   1. Ele preenche o cadastro (link público).
   2. No dash, "Criar LP no HubSpot" chama um fluxo no n8n que clona a LP modelo
      (mesma estrutura de sempre), troca nome, textos e foto, e deixa em rascunho.
   3. O time confere e publica.
   4. "Liberar acesso" cria o login no Firebase e manda pro e-mail dele um link
      pra ele mesmo criar a senha. Ninguém do time vê ou manda senha.
   Dados sensíveis (CPF, CNPJ, dados da empresa) ficam numa coleção separada
   que só o time lê: embaixadoresCadastroPrivado.
   ====================================================================== */
const N8N_ONBOARDING_WEBHOOK = ''; /* fluxo do n8n que cria a LP no HubSpot */

const mascararCPF = c => {
  const d = (c || '').replace(/\D/g, '');
  return d.length === 11 ? '***.***.' + d.slice(6, 9) + '-' + d.slice(9) : '***';
};
function cpfValido(c) {
  const d = (c || '').replace(/\D/g, '');
  if (d.length !== 11 || /^(\d)\1+$/.test(d)) return false;
  const dig = n => {
    let s = 0;
    for (let i = 0; i < n; i++) s += +d[i] * (n + 1 - i);
    const r = s * 10 % 11;
    return r === 10 ? 0 : r;
  };
  return dig(9) === +d[9] && dig(10) === +d[10];
}

/* Texto da LP: muda um pouco pra cada um, a estrutura é a mesma. */
function textosDaLP(c) {
  const primeiro = (c.nome || '').split(' ')[0];
  const quem = c.jornada === 'GF' || c.publico === 'empresas' ? 'empresários' : 'contadores';
  const titulos = ['Indicação de ' + primeiro + ': condição exclusiva no Nibo', primeiro + ' indica o Nibo pra ' + quem, 'Você chegou pelo ' + primeiro + '. Aqui tem uma condição só sua'];
  const i = (c.nome || '').length % titulos.length;
  return {
    titulo: titulos[i],
    subtitulo: (c.sobre ? c.sobre.replace(/[.!]+$/, '') + '. ' : '') + 'Quem chega por esta página ganha uma condição exclusiva pra começar no Nibo.',
    slug: slug(c.empresaNome || c.nome)
  };
}
function CadastroEmbaixador() {
  const {
    enviarCadastro
  } = useApp();
  const [f, setF] = useState({
    nome: '',
    cpf: '',
    email: '',
    whatsapp: '',
    empresaNome: '',
    cnpj: '',
    site: '',
    instagram: '',
    linkedin: '',
    sobre: '',
    publico: 'contadores'
  });
  const [foto, setFoto] = useState('');
  const [aceite, setAceite] = useState(false);
  const [erro, setErro] = useState('');
  const [enviado, setEnviado] = useState(false);
  const [busy, setBusy] = useState(false);
  const set = k => e => setF({
    ...f,
    [k]: e.target.value
  });
  const escolherFoto = async file => {
    if (!file) return;
    if (!/^image\//.test(file.type)) return setErro('Escolha um arquivo de imagem.');
    try {
      setFoto(await redimensionarImagem(file, 600));
      setErro('');
    } catch (e) {
      setErro(e.message);
    }
  };
  const enviar = async () => {
    setErro('');
    if (!f.nome.trim() || f.nome.trim().split(' ').length < 2) return setErro('Coloca seu nome completo.');
    if (!cpfValido(f.cpf)) return setErro('Confere o CPF, ele não parece válido.');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.trim())) return setErro('Confere o e-mail. É com ele que você vai entrar na Área do Embaixador.');
    if (!f.whatsapp.trim()) return setErro('Coloca seu WhatsApp.');
    if (!foto) return setErro('Manda uma foto sua, ela vai na sua página.');
    if (!aceite) return setErro('Precisamos do seu aceite pra usar esses dados.');
    setBusy(true);
    const r = await enviarCadastro({
      ...f,
      email: f.email.trim().toLowerCase(),
      foto
    });
    setBusy(false);
    if (!r.ok) return setErro(r.erro);
    setEnviado(true);
  };
  const campo = (k, rot, ph, tipo) => /*#__PURE__*/React.createElement(Campo, {
    rotulo: rot
  }, /*#__PURE__*/React.createElement("input", {
    type: tipo || 'text',
    value: f[k],
    onChange: set(k),
    placeholder: ph || '',
    style: {
      ...inp,
      padding: '10px 12px',
      fontSize: 13.5
    }
  }));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100vh',
      overflowY: 'auto',
      background: NB.bg
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'linear-gradient(120deg,#0A1B3D 0%, #0F2A5C 40%, #0C3D82 70%, #0055A7 100%)',
      padding: '40px 24px 48px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 640,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(NiboSymbol, {
    size: 34,
    color: "#fff"
  }), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 22,
      fontWeight: 600,
      color: '#fff',
      margin: '14px 0 6px'
    }
  }, "Programa de Embaixadores Nibo"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13.5,
      color: '#B9C6E8',
      lineHeight: 1.6
    }
  }, "Que bom ter você com a gente. Preenche os dados abaixo pra gente ativar sua parceria e criar a sua página de indicação."))), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 640,
      margin: '-24px auto 0',
      padding: '0 24px 60px'
    }
  }, enviado ? /*#__PURE__*/React.createElement(Cartao, {
    pad: "30px 28px",
    style: {
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 52,
      height: 52,
      borderRadius: '50%',
      background: '#E1F5EE',
      color: '#0F6E56',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '0 auto 14px'
    }
  }, /*#__PURE__*/React.createElement(ICheck, {
    s: 24
  })), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 18,
      fontWeight: 600,
      color: NB.txt,
      marginBottom: 6
    }
  }, "Recebemos seus dados!"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13.5,
      color: NB.mut,
      lineHeight: 1.6
    }
  }, "Agora a gente cria a sua página. Quando ela estiver no ar, você recebe um e-mail pra criar sua senha e entrar na Área do Embaixador.")) : /*#__PURE__*/React.createElement(Cartao, {
    pad: "26px 26px"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...lbl,
      color: NB.azul,
      marginBottom: 12
    }
  }, "Sobre você"), campo('nome', 'Nome completo'), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))',
      gap: '0 14px'
    }
  }, campo('cpf', 'CPF', '000.000.000-00'), campo('whatsapp', 'WhatsApp', '(00) 00000-0000')), campo('email', 'E-mail', 'voce@email.com', 'email'), /*#__PURE__*/React.createElement(Campo, {
    rotulo: "Sua foto (vai na sua página)"
  }, /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 72,
      height: 72,
      borderRadius: '50%',
      overflow: 'hidden',
      background: NB.col,
      border: '2px dashed ' + (foto ? 'transparent' : NB.bd),
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      color: NB.mut2
    }
  }, foto ? /*#__PURE__*/React.createElement("img", {
    src: foto,
    alt: "",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }) : /*#__PURE__*/React.createElement(ICamera, {
    s: 22
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: NB.azul
    }
  }, foto ? 'Trocar foto' : 'Escolher foto'), /*#__PURE__*/React.createElement("input", {
    type: "file",
    accept: "image/*",
    style: {
      display: 'none'
    },
    onChange: e => escolherFoto(e.target.files && e.target.files[0])
  }))), /*#__PURE__*/React.createElement(Campo, {
    rotulo: "Conta em uma frase quem você é",
    dica: "Vai no texto da sua página. Ex.: Contadora há 12 anos e mentora de escritórios contábeis."
  }, /*#__PURE__*/React.createElement("input", {
    value: f.sobre,
    onChange: set('sobre'),
    style: {
      ...inp,
      padding: '10px 12px',
      fontSize: 13.5
    }
  })), /*#__PURE__*/React.createElement(Campo, {
    rotulo: "Seu público é mais de"
  }, /*#__PURE__*/React.createElement(Chips, {
    valor: f.publico,
    onChange: v => setF({
      ...f,
      publico: v
    }),
    opcoes: [['contadores', 'Contadores e escritórios'], ['empresas', 'Empresas'], ['ambos', 'Os dois']]
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      ...lbl,
      color: NB.azul,
      margin: '22px 0 12px'
    }
  }, "Sua empresa"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))',
      gap: '0 14px'
    }
  }, campo('empresaNome', 'Razão social ou nome'), campo('cnpj', 'CNPJ', '00.000.000/0000-00'), campo('site', 'Site', 'https://'), campo('instagram', 'Instagram', '@seuperfil')), campo('linkedin', 'LinkedIn (opcional)', 'https://linkedin.com/in/…'), /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      gap: 10,
      alignItems: 'flex-start',
      fontSize: 12.5,
      color: NB.mut,
      lineHeight: 1.55,
      margin: '6px 0 18px',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: aceite,
    onChange: e => setAceite(e.target.checked),
    style: {
      width: 16,
      height: 16,
      marginTop: 2,
      accentColor: NB.navy1,
      flexShrink: 0
    }
  }), "Autorizo o Nibo a usar esses dados pra ativar a parceria, criar minha página de indicação e pagar as comissões. Nome, foto e a frase sobre mim ficam públicos na página. CPF e dados da empresa ficam só com o time do Nibo."), erro && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: '#B4232A',
      marginBottom: 12
    }
  }, erro), /*#__PURE__*/React.createElement("button", {
    onClick: enviar,
    disabled: busy,
    style: {
      width: '100%',
      padding: '13px',
      background: NB.pink,
      border: 'none',
      borderRadius: 10,
      color: '#fff',
      fontSize: 14,
      fontWeight: 600,
      opacity: busy ? 0.7 : 1
    }
  }, busy ? 'Enviando…' : 'Enviar meus dados'))));
}
const ETAPAS_CADASTRO = [['recebido', 'Dados recebidos'], ['lp_rascunho', 'LP criada no HubSpot'], ['lp_publicada', 'LP no ar'], ['revops', 'Enviado pro RevOps'], ['ativo', 'Acesso liberado']];
/* Cada jornada usa uma LP modelo diferente no HubSpot (Contador e GF não são iguais). */
const JORNADAS = {
  Contador: {
    t: 'Contador',
    modelo: 'LP modelo de embaixador: Contador'
  },
  BPO: {
    t: 'BPO',
    modelo: 'LP modelo de embaixador: BPO Financeiro'
  },
  GF: {
    t: 'GF',
    modelo: 'LP modelo de embaixador: Gestão Financeira'
  }
};
/* Formulário do RevOps (Jéssica): tag na Digisac + grupo no fluxo de avisos de indicação e ganho. */
const LINK_REVOPS = 'https://claude.ai/artifact/2gAhPeTpd6GFpZ8VoocFLw';
const NUMERO_DIGISAC = '+55 11 3777-8312';
function CadastroCard({
  c
}) {
  const {
    avancarCadastro
  } = useApp();
  const [busy, setBusy] = useState(false);
  const [jornada, setJornada] = useState(c.jornada || (c.publico === 'empresas' ? 'GF' : 'Contador'));
  const [grupo, setGrupo] = useState(c.grupo || '');
  const [digisac, setDigisac] = useState(!!c.digisacNoGrupo);
  const [erroCard, setErroCard] = useState('');
  const idx = ETAPAS_CADASTRO.findIndex(e => e[0] === c.etapa);
  const lp = textosDaLP({
    ...c,
    jornada
  });
  const primeiro = (c.nome || '').split(' ')[0];
  const [lpLink, setLpLink] = useState(c.lpUrl || '');
  const lpFinal = lpLink.trim() || c.lpUrl || 'https://conteudo.nibo.com.br/embaixadores/' + lp.slug;
  const textosLP = 'Título: ' + lp.titulo + '\nSubtítulo: ' + lp.subtitulo + '\nEndereço: conteudo.nibo.com.br/embaixadores/' + lp.slug;
  const textoRevops = 'Nome do embaixador: ' + c.nome + '\nSaudação: ' + primeiro + '\nJornada: ' + jornada + '\nLanding page: ' + lpFinal + '\nGrupo de WhatsApp: ' + grupo + '\nNúmero da Digisac no grupo: ' + (digisac ? 'sim' : 'não');
  const acao = {
    recebido: [N8N_ONBOARDING_WEBHOOK ? 'Criar LP no HubSpot' : 'LP criada no HubSpot', N8N_ONBOARDING_WEBHOOK ? 'Clona a ' + JORNADAS[jornada].modelo + ' com nome, foto e textos dele. Fica em rascunho pra você conferir.' : 'Clona a ' + JORNADAS[jornada].modelo + ' no HubSpot, cola os textos e a foto, e cola aqui o link da LP.'],
    lp_rascunho: ['LP publicada', 'Publicou no HubSpot? Marca aqui. O link vai pro portal dele.'],
    lp_publicada: ['Copiar e abrir o form do RevOps', 'Cola esses dados no formulário da Jéssica. O RevOps cria a tag na Digisac e liga os avisos de indicação no grupo.'],
    revops: ['Liberar acesso', 'Cria o login e manda pro e-mail dele um link pra criar a senha.']
  }[c.etapa];
  const avancar = async () => {
    setErroCard('');
    if (c.etapa === 'lp_publicada') {
      if (!/^https:\/\/chat\.whatsapp\.com\//.test(grupo.trim())) return setErroCard('Cola o link do grupo de WhatsApp (https://chat.whatsapp.com/…).');
      if (!digisac) return setErroCard('Adiciona o número da Digisac (' + NUMERO_DIGISAC + ') no grupo antes de mandar pro RevOps.');
    }
    if (c.etapa === 'recebido' && !N8N_ONBOARDING_WEBHOOK && !/^https:\/\//.test(lpLink.trim())) return setErroCard('Cola o link da LP (https://…).');
    if (c.etapa === 'lp_publicada') {
      await copiarTexto(textoRevops);
      window.open(LINK_REVOPS, '_blank', 'noopener');
    }
    setBusy(true);
    const r = await avancarCadastro(c.id, {
      jornada,
      grupo: grupo.trim(),
      digisacNoGrupo: digisac,
      lpUrl: lpFinal
    });
    setBusy(false);
    if (r && r.ok === false) setErroCard(r.erro);
  };
  return /*#__PURE__*/React.createElement(Cartao, {
    pad: "0",
    style: {
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14,
      padding: '16px 18px',
      alignItems: 'center',
      flexWrap: 'wrap'
    }
  }, imgSegura(c.foto) ? /*#__PURE__*/React.createElement("img", {
    src: imgSegura(c.foto),
    alt: "",
    style: {
      width: 52,
      height: 52,
      borderRadius: '50%',
      objectFit: 'cover',
      flexShrink: 0
    }
  }) : /*#__PURE__*/React.createElement(AvatarEmbaixador, {
    nome: c.nome,
    size: 52
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '1 1 220px',
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14.5,
      fontWeight: 600,
      color: NB.txt
    }
  }, c.nome), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: NB.mut2,
      lineHeight: 1.6
    }
  }, c.empresaNome || 'Sem empresa', " · CPF ", mascararCPF(c.cpf), " · ", c.email, " · ", c.whatsapp), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: NB.mut2
    }
  }, [c.instagram, c.site].filter(Boolean).join(' · '))), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11.5,
      color: NB.mut2
    }
  }, "Chegou em ", fmtData(c.criadoEm))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      padding: '0 18px 14px',
      gap: 6
    }
  }, ETAPAS_CADASTRO.map(([k, t], i) => /*#__PURE__*/React.createElement("div", {
    key: k,
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 5,
      borderRadius: 4,
      background: i <= idx ? i === 3 ? '#1D9E75' : NB.azul : NB.bdSoft,
      marginBottom: 6
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: i === idx ? 700 : 500,
      color: i <= idx ? NB.txt : NB.mut2,
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, t)))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid ' + NB.bdSoft,
      background: NB.col,
      padding: '14px 18px',
      display: 'flex',
      gap: 16,
      flexWrap: 'wrap',
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '1 1 280px',
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...lbl,
      marginBottom: 5
    }
  }, "Texto da LP"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: NB.txt,
      marginBottom: 3
    }
  }, lp.titulo), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: NB.mut,
      lineHeight: 1.5,
      marginBottom: 4
    }
  }, lp.subtitulo), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: NB.azul
    }
  }, lpFinal.replace('https://', '')), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: NB.mut2,
      marginTop: 4
    }
  }, "Jornada: ", jornada, " · modelo: ", JORNADAS[jornada].modelo)), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '0 1 280px'
    }
  }, c.etapa === 'recebido' && /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...lbl,
      marginBottom: 6
    }
  }, "Jornada (escolhe a LP modelo)"), /*#__PURE__*/React.createElement(Chips, {
    valor: jornada,
    onChange: setJornada,
    opcoes: Object.keys(JORNADAS).map(k => [k, JORNADAS[k].t])
  }), !N8N_ONBOARDING_WEBHOOK && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap',
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement(BotaoCopiar, {
    texto: textosLP,
    rotulo: "Copiar textos da LP"
  }), /^data:image\//.test(c.foto || '') && /*#__PURE__*/React.createElement("a", {
    href: c.foto,
    download: 'foto-' + lp.slug + '.jpg',
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: '9px 14px',
      borderRadius: 9,
      fontSize: 12.5,
      fontWeight: 600,
      background: '#fff',
      border: '1px solid ' + NB.bd,
      color: NB.mut,
      textDecoration: 'none'
    }
  }, /*#__PURE__*/React.createElement(IDown, {
    s: 13
  }), " Baixar foto")), /*#__PURE__*/React.createElement("input", {
    value: lpLink,
    onChange: e => setLpLink(e.target.value),
    placeholder: "Link da LP no HubSpot (https://…)",
    style: {
      ...inp,
      padding: '9px 12px',
      fontSize: 13
    }
  }))), c.etapa === 'lp_publicada' && /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...lbl,
      marginBottom: 6
    }
  }, "Link do grupo de WhatsApp"), /*#__PURE__*/React.createElement("input", {
    value: grupo,
    onChange: e => setGrupo(e.target.value),
    placeholder: "https://chat.whatsapp.com/…",
    style: {
      ...inp,
      padding: '9px 12px',
      fontSize: 13,
      marginBottom: 8
    }
  }), /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      gap: 8,
      alignItems: 'flex-start',
      fontSize: 12.5,
      color: NB.mut,
      cursor: 'pointer',
      lineHeight: 1.45
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: digisac,
    onChange: e => setDigisac(e.target.checked),
    style: {
      width: 15,
      height: 15,
      marginTop: 2,
      accentColor: NB.navy1
    }
  }), "Adicionei o número da Digisac (", NUMERO_DIGISAC, ") ao grupo")), erroCard && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12,
      color: '#B4232A',
      marginBottom: 8
    }
  }, erroCard), acao ? /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("button", {
    onClick: avancar,
    disabled: busy,
    style: {
      padding: '10px 16px',
      background: c.etapa === 'revops' ? '#1D9E75' : NB.navy1,
      border: 'none',
      borderRadius: 9,
      color: '#fff',
      fontSize: 13,
      fontWeight: 600,
      opacity: busy ? 0.7 : 1
    }
  }, busy ? 'Fazendo…' : acao[0]), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: NB.mut2,
      marginTop: 7,
      lineHeight: 1.5
    }
  }, acao[1])) : /*#__PURE__*/React.createElement(Tag, {
    cor: "#0F6E56",
    bg: "#E1F5EE"
  }, /*#__PURE__*/React.createElement(ICheck, {
    s: 12
  }), " Embaixador ativo, já aparece na aba Embaixadores"))));
}
function CadastrosGestao() {
  const {
    cadastros
  } = useApp();
  const abertos = cadastros.filter(c => c.etapa !== 'ativo');
  const link = LINK_PORTAL + '#cadastro';
  return /*#__PURE__*/React.createElement(Secao, {
    titulo: "Novos embaixadores",
    sub: "Do cadastro até o primeiro login, sem pedir dado por WhatsApp e sem montar LP do zero."
  }, /*#__PURE__*/React.createElement(Cartao, {
    pad: "14px 18px",
    style: {
      marginBottom: 14,
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '1 1 260px',
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      fontWeight: 600,
      color: NB.txt
    }
  }, "Link do cadastro"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: NB.mut
    }
  }, "Manda esse link no lugar da lista de dados que a gente pede hoje.")), /*#__PURE__*/React.createElement(BotaoCopiar, {
    texto: link,
    rotulo: "Copiar link do cadastro",
    rotuloOk: "Link copiado"
  })), cadastros.length === 0 ? /*#__PURE__*/React.createElement(Vazio, null, "Nenhum cadastro novo.") : /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, [...abertos, ...cadastros.filter(c => c.etapa === 'ativo')].map(c => /*#__PURE__*/React.createElement(CadastroCard, {
    key: c.id,
    c: c
  }))));
}

/* ======================================================================
   INSTALAR NO CELULAR (vira um "mini app" com ícone na tela inicial)
   Android/Chrome: botão que instala direto. iPhone/Safari: passo a passo,
   porque a Apple não deixa o site instalar sozinho.
   ====================================================================== */
const ehIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
const ehAndroid = () => /android/i.test(navigator.userAgent);
const jaInstalado = () => window.matchMedia && window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
let promptInstalacao = null;
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  promptInstalacao = e;
  window.dispatchEvent(new Event('nb-pode-instalar'));
});
if ('serviceWorker' in navigator && /^https:/.test(location.protocol)) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
const IShareIOS = ({
  s = 16
}) => /*#__PURE__*/React.createElement("svg", {
  width: s,
  height: s,
  viewBox: "0 0 24 24",
  ...sw
}, /*#__PURE__*/React.createElement("path", {
  d: "M12 3v12"
}), /*#__PURE__*/React.createElement("polyline", {
  points: "8 7 12 3 16 7"
}), /*#__PURE__*/React.createElement("path", {
  d: "M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"
}));
const IDots = ({
  s = 16
}) => /*#__PURE__*/React.createElement("svg", {
  width: s,
  height: s,
  viewBox: "0 0 24 24",
  fill: "currentColor"
}, /*#__PURE__*/React.createElement("circle", {
  cx: "12",
  cy: "5",
  r: "1.8"
}), /*#__PURE__*/React.createElement("circle", {
  cx: "12",
  cy: "12",
  r: "1.8"
}), /*#__PURE__*/React.createElement("circle", {
  cx: "12",
  cy: "19",
  r: "1.8"
}));
const IPhone = ({
  s = 16
}) => /*#__PURE__*/React.createElement("svg", {
  width: s,
  height: s,
  viewBox: "0 0 24 24",
  ...sw
}, /*#__PURE__*/React.createElement("rect", {
  x: "6",
  y: "2",
  width: "12",
  height: "20",
  rx: "2.5"
}), /*#__PURE__*/React.createElement("line", {
  x1: "11",
  y1: "18",
  x2: "13",
  y2: "18"
}));
function PassosInstalar({
  sistema
}) {
  const passos = sistema === 'ios' ? [['Abra este link no Safari', 'O atalho só pode ser criado pelo Safari. Se abriu pelo WhatsApp ou Instagram, toque em "Abrir no Safari".'], [/*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5
    }
  }, "Toque em Compartilhar ", /*#__PURE__*/React.createElement(IShareIOS, {
    s: 15
  })), 'É o quadrado com a setinha pra cima. Se não aparecer, toque antes nos três pontinhos (…) ao lado do endereço.'], ['Adicionar à Tela de Início', 'Role a lista que abriu e toque nessa opção. Se aparecer "Abrir como app web", deixe ligado.'], ['Toque em Adicionar', 'Pronto: o atalho do Nibo aparece na sua tela e abre em tela cheia, igual a um aplicativo.']] : [['Abra no Chrome', 'Se abriu pelo WhatsApp ou Instagram, toque nos três pontinhos e em "Abrir no Chrome".'], [/*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5
    }
  }, "Toque nos três pontinhos ", /*#__PURE__*/React.createElement(IDots, {
    s: 15
  })), 'No canto de cima, à direita.'], ['Instalar app', 'Em alguns celulares aparece como "Adicionar à tela inicial".'], ['Confirme', 'O ícone do Nibo aparece na sua tela, igual a um app.']];
  return /*#__PURE__*/React.createElement("ol", {
    style: {
      listStyle: 'none',
      margin: 0,
      padding: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, passos.map(([t, s], i) => /*#__PURE__*/React.createElement("li", {
    key: i,
    style: {
      display: 'flex',
      gap: 11,
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 24,
      height: 24,
      borderRadius: '50%',
      background: NB.navy1,
      color: '#fff',
      fontSize: 12,
      fontWeight: 700,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, i + 1), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      fontWeight: 600,
      color: NB.txt
    }
  }, t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: NB.mut,
      lineHeight: 1.5
    }
  }, s)))));
}
function InstalarApp({
  fixo
}) {
  const [podeInstalar, setPodeInstalar] = useState(!!promptInstalacao);
  const [fechado, setFechado] = useState(() => {
    try {
      return localStorage.getItem('nb-instalar-fechado') === '1';
    } catch (e) {
      return false;
    }
  });
  const [sistema, setSistema] = useState(ehIOS() ? 'ios' : 'android');
  const [instalado, setInstalado] = useState(jaInstalado());
  useEffect(() => {
    const f = () => setPodeInstalar(true);
    const g = () => setInstalado(true);
    window.addEventListener('nb-pode-instalar', f);
    window.addEventListener('appinstalled', g);
    return () => {
      window.removeEventListener('nb-pode-instalar', f);
      window.removeEventListener('appinstalled', g);
    };
  }, []);
  if (instalado) return fixo ? /*#__PURE__*/React.createElement(Cartao, null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      color: '#0F6E56',
      fontWeight: 600
    }
  }, "Você já está usando o app instalado.")) : null;
  if (!fixo && fechado) return null;
  const instalar = async () => {
    if (!promptInstalacao) return;
    promptInstalacao.prompt();
    const r = await promptInstalacao.userChoice.catch(() => null);
    if (r && r.outcome === 'accepted') setInstalado(true);
    promptInstalacao = null;
    setPodeInstalar(false);
  };
  const fechar = () => {
    try {
      localStorage.setItem('nb-instalar-fechado', '1');
    } catch (e) {}
    setFechado(true);
  };
  return /*#__PURE__*/React.createElement(Cartao, {
    style: {
      borderColor: '#D6E6F8',
      background: 'linear-gradient(120deg,#EAF3FD,#FFFFFF 75%)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14,
      alignItems: 'flex-start',
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 46,
      height: 46,
      borderRadius: 12,
      background: NB.petroleo,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(NiboSymbol, {
    size: 30,
    color: NB.gelo
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 600,
      color: NB.txt,
      marginBottom: 3
    }
  }, "Coloque a Área do Embaixador no seu celular"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: NB.mut,
      lineHeight: 1.5
    }
  }, sistema === 'ios' ? 'No iPhone, você cria um atalho na Tela de Início e ele vira um mini aplicativo do Nibo. Leva 10 segundos.' : 'Vira um ícone na tela inicial e abre como app, sem precisar procurar o link.')), !fixo && /*#__PURE__*/React.createElement("button", {
    onClick: fechar,
    title: "Agora não",
    style: {
      background: 'none',
      border: 'none',
      color: NB.mut2,
      fontSize: 18,
      lineHeight: 1,
      padding: 4
    }
  }, "×")), podeInstalar && sistema !== 'ios' ? /*#__PURE__*/React.createElement("button", {
    onClick: instalar,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      padding: '11px 18px',
      background: NB.navy1,
      border: 'none',
      borderRadius: 10,
      color: '#fff',
      fontSize: 13.5,
      fontWeight: 600
    }
  }, /*#__PURE__*/React.createElement(IPhone, {
    s: 16
  }), " Instalar app") : /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement(Chips, {
    valor: sistema,
    onChange: setSistema,
    opcoes: [['ios', 'iPhone'], ['android', 'Android']]
  })), /*#__PURE__*/React.createElement(PassosInstalar, {
    sistema: sistema
  })));
}

/* ======================================================================
   VER COMO EMBAIXADOR (só para o time)
   Mostra a tela exata de um embaixador, com os dados dele. É prévia:
   nada que se clica aqui é salvo. Serve também de versão de teste.
   ====================================================================== */
function PreviaEmbaixador({
  e,
  dados,
  onSair,
  onTrocar
}) {
  const [aviso, setAviso] = useState('');
  const avisar = () => {
    setAviso('Prévia: nada foi salvo.');
    setTimeout(() => setAviso(''), 2200);
  };
  const uid = e.uid || '__sem_login__';
  const respostas = {};
  (dados.respostasTodas || []).filter(r => r.uid === uid).forEach(r => {
    respostas[r.comunicadoId] = r;
  });
  const naoSalva = async () => {
    avisar();
    return {
      ok: true
    };
  };
  const valor = {
    user: {
      name: e.nome
    },
    meuPortalEmbaixador: {
      ...e,
      fotoPulada: true
    },
    logout: onSair,
    comunicados: dados.comunicados || [],
    respostas,
    indicacoes: (dados.indicacoes || []).filter(i => i.uid === uid),
    videos: (dados.videos || []).filter(v => v.uid === uid),
    meusEnviosFotos: [],
    MAX_FILE: 700 * 1024,
    responderComunicado: avisar,
    registrarIndicacao: naoSalva,
    enviarVideo: naoSalva,
    marcarVideoPostado: avisar,
    enviarFotoEmbaixador: naoSalva,
    salvarFotoPerfilEmbaixador: naoSalva,
    pularFotoPerfil: avisar,
    gerarRoteiroComIA: null,
    ideias: (dados.ideias || []).filter(i => i.publica || i.uid === uid),
    sugerirIdeia: naoSalva,
    meusRoteiros: [],
    salvarRoteiro: naoSalva,
    excluirRoteiro: avisar,
    registrarVideoPostado: naoSalva
  };
  return /*#__PURE__*/React.createElement(Ctx.Provider, {
    value: valor
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 200,
      background: NB.amarelo,
      color: '#3d3500',
      padding: '8px 16px',
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      flexWrap: 'wrap',
      fontSize: 12.5,
      fontWeight: 600,
      boxShadow: '0 2px 8px rgba(0,0,0,0.12)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flex: '1 1 200px',
      minWidth: 0
    }
  }, "Vendo como ", e.nome, ". É prévia: nada que você clicar aqui é salvo.", aviso ? ' ' + aviso : ''), onTrocar && /*#__PURE__*/React.createElement("select", {
    value: e.id,
    onChange: x => onTrocar(x.target.value),
    style: {
      padding: '5px 8px',
      borderRadius: 8,
      border: '1px solid #d9c400',
      background: '#fff',
      fontSize: 12,
      color: NB.txt,
      maxWidth: 220
    }
  }, (dados.embaixadores || []).filter(x => x.status !== 'Finalizada').map(x => /*#__PURE__*/React.createElement("option", {
    key: x.id,
    value: x.id
  }, x.nome))), /*#__PURE__*/React.createElement("button", {
    onClick: onSair,
    style: {
      padding: '6px 12px',
      background: NB.navy1,
      border: 'none',
      borderRadius: 8,
      color: '#fff',
      fontSize: 12,
      fontWeight: 600
    }
  }, "Voltar pro painel")), /*#__PURE__*/React.createElement("div", {
    style: {
      paddingTop: 40,
      height: '100vh',
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%'
    }
  }, /*#__PURE__*/React.createElement(EmbaixadorPortalView, null))));
}

/* ======================================================================
   CONTRATOS (só o time)
   Manual: link do PDF (Drive compartilhado só com o e-mail do embaixador).
   Gerador: espaço reservado. Quando existir, ele grava no mesmo lugar
   (contratoUrl + contratoOrigem:'gerador') e o embaixador vê igual.
   ====================================================================== */
function ContratoLinha({
  e
}) {
  const {
    salvarEmbaixador
  } = useApp();
  const [aberto, setAberto] = useState(false);
  const [url, setUrl] = useState(e.contratoUrl || '');
  const [erro, setErro] = useState('');
  const [ok, setOk] = useState(false);
  const salvar = async () => {
    setErro('');
    if (url && !/^https:\/\//.test(url.trim())) return setErro('O link precisa começar com https://');
    const r = await salvarEmbaixador(e.id, {
      contratoUrl: url.trim(),
      contratoOrigem: url.trim() ? 'manual' : '',
      contratoAtualizadoEm: url.trim() ? hojeISO() : ''
    });
    if (r && r.ok === false) return setErro(r.erro);
    setOk(true);
    setTimeout(() => setOk(false), 2000);
    setAberto(false);
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid ' + NB.bdSoft,
      padding: '12px 18px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(AvatarEmbaixador, {
    portal: e,
    nome: e.nome,
    size: 32
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '1 1 200px',
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      fontWeight: 600,
      color: NB.txt
    }
  }, e.nome), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: NB.mut2
    }
  }, e.contratoUrl ? 'Contrato ' + (e.contratoOrigem === 'gerador' ? 'gerado' : 'cadastrado') + (e.contratoAtualizadoEm ? ' em ' + fmtData(e.contratoAtualizadoEm) : '') : 'Sem contrato')), e.contratoUrl ? /*#__PURE__*/React.createElement("a", {
    href: urlSegura(e.contratoUrl),
    target: "_blank",
    rel: "noopener noreferrer",
    style: {
      fontSize: 12.5,
      fontWeight: 600,
      color: NB.azul,
      textDecoration: 'none',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5
    }
  }, "Abrir ", /*#__PURE__*/React.createElement(IExt, {
    s: 11
  })) : /*#__PURE__*/React.createElement(Tag, {
    cor: "#8A5A00",
    bg: "#FFF6D6"
  }, "Pendente"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setAberto(!aberto),
    style: {
      padding: '7px 12px',
      background: '#fff',
      border: '1px solid ' + NB.bd,
      borderRadius: 9,
      fontSize: 12.5,
      fontWeight: 600,
      color: NB.mut
    }
  }, aberto ? 'Fechar' : e.contratoUrl ? 'Trocar' : 'Cadastrar')), ok && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: '#0F6E56',
      marginTop: 6
    }
  }, "Salvo. Já aparece pro embaixador."), aberto && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12,
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap',
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("input", {
    value: url,
    onChange: x => setUrl(x.target.value),
    placeholder: "https://drive.google.com/… (link do PDF)",
    style: {
      ...inp,
      flex: '1 1 280px',
      width: 'auto',
      padding: '9px 12px',
      fontSize: 13
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: salvar,
    style: {
      padding: '9px 16px',
      background: NB.navy1,
      border: 'none',
      borderRadius: 9,
      color: '#fff',
      fontSize: 13,
      fontWeight: 600
    }
  }, "Salvar"), erro && /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      fontSize: 12.5,
      color: '#B4232A'
    }
  }, erro)));
}
function ContratosGestao() {
  const {
    embaixadores
  } = useApp();
  const [filtro, setFiltro] = useState('pendentes');
  const ativos = embaixadores.filter(e => e.status !== 'Finalizada');
  const lista = ativos.filter(e => filtro === 'todos' || (filtro === 'pendentes' ? !e.contratoUrl : !!e.contratoUrl));
  const pend = ativos.filter(e => !e.contratoUrl).length;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 30
    }
  }, /*#__PURE__*/React.createElement(Secao, {
    titulo: "Gerador de contrato",
    sub: "Gera o contrato a partir do modelo do Nibo e já manda pro perfil do embaixador."
  }, /*#__PURE__*/React.createElement(Cartao, {
    style: {
      background: NB.col,
      borderStyle: 'dashed'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14,
      alignItems: 'flex-start',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 42,
      height: 42,
      borderRadius: 11,
      background: '#fff',
      border: '1px solid ' + NB.bd,
      color: NB.mut2,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(IFile, {
    s: 18
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '1 1 280px',
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      marginBottom: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14.5,
      fontWeight: 600,
      color: NB.txt
    }
  }, "Em breve"), /*#__PURE__*/React.createElement(Tag, null, "Em definição")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: NB.mut,
      lineHeight: 1.6,
      margin: 0
    }
  }, "Aqui vai ficar o gerador: escolher o embaixador, preencher as condições da parceria e gerar o PDF. O contrato gerado entra no mesmo lugar do cadastro manual, então o embaixador vê do mesmo jeito. Enquanto isso, use o cadastro manual abaixo."))))), /*#__PURE__*/React.createElement(Secao, {
    titulo: "Cadastro manual",
    sub: 'Cole o link do PDF do contrato. ' + (pend ? pend + (pend === 1 ? ' embaixador ativo sem contrato.' : ' embaixadores ativos sem contrato.') : 'Todos os ativos têm contrato.')
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: NB.mut,
      background: '#FFF6D6',
      border: '1px solid #F3E2A6',
      borderRadius: 10,
      padding: '10px 14px',
      marginBottom: 14,
      lineHeight: 1.55
    }
  }, "No Drive, compartilhe o PDF só com o e-mail do embaixador. Nunca como \"qualquer pessoa com o link\": o contrato tem dados pessoais."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement(Chips, {
    valor: filtro,
    onChange: setFiltro,
    opcoes: [['pendentes', 'Sem contrato'], ['com', 'Com contrato'], ['todos', 'Todos']]
  })), lista.length === 0 ? /*#__PURE__*/React.createElement(Vazio, null, filtro === 'pendentes' ? 'Nenhum embaixador ativo sem contrato.' : 'Ninguém aqui.') : /*#__PURE__*/React.createElement(Cartao, {
    pad: "0",
    style: {
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: -1
    }
  }, lista.map(e => /*#__PURE__*/React.createElement(ContratoLinha, {
    key: e.id,
    e: e
  }))))));
}

/* ======================================================================
   ABA ROTEIROS: ideias, gerador e roteiros salvos
   ====================================================================== */
/* Formatos que costumam funcionar com contador. O time pode publicar mais na aba Ideias do painel. */
const IDEIAS_FORMATOS = [{
  titulo: 'Quanto tempo você perde por semana com isso?',
  descricao: 'Comece com uma conta rápida do tempo gasto numa tarefa manual e mostre como fica com o Nibo.',
  produto: 'Conciliador',
  angulo: 'dor'
}, {
  titulo: 'Antes e depois da segunda-feira no e-CAC',
  descricao: 'Mostre como era abrir cliente por cliente e como é hoje.',
  produto: 'Radar e-CAC',
  angulo: 'antes'
}, {
  titulo: 'O cliente que pede a mesma guia toda semana',
  descricao: 'Situação que todo escritório conhece. Termine mostrando o app com a sua marca.',
  produto: 'App Personalizado',
  angulo: 'dor'
}, {
  titulo: 'O erro que mais vejo em escritório contábil',
  descricao: 'Fale de um erro comum de rotina e de como evitar.',
  produto: 'Obrigações Plus',
  angulo: 'erro'
}, {
  titulo: 'Como comecei a cobrar pelo financeiro do cliente',
  descricao: 'Conte sua experiência transformando ajuda em serviço de BPO.',
  produto: 'BPO Financeiro',
  angulo: 'experiencia'
}, {
  titulo: 'Fechamento de mês: o que eu faço diferente',
  descricao: 'Bastidor da sua rotina, com o Nibo aparecendo no meio, sem cara de anúncio.',
  produto: 'Nibo (geral)',
  angulo: 'experiencia'
}];
const TIPO_IDEIA = {
  campanha: {
    t: 'Campanha no ar',
    cor: NB.pink,
    bg: '#FFF0F8'
  },
  formato: {
    t: 'Funciona com contador',
    cor: NB.azul,
    bg: '#EAF3FD'
  },
  time: {
    t: 'Ideia do time',
    cor: NB.roxo,
    bg: '#F1ECFD'
  },
  embaixador: {
    t: 'Sua ideia',
    cor: '#0F6E56',
    bg: '#E1F5EE'
  }
};
function IdeiaCard({
  i,
  onRoteiro
}) {
  const tp = TIPO_IDEIA[i.tipo] || TIPO_IDEIA.formato;
  return /*#__PURE__*/React.createElement(Cartao, {
    pad: "16px 18px",
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Tag, {
    cor: tp.cor,
    bg: tp.bg
  }, tp.t), i.produto && i.produto !== 'Nibo (geral)' && /*#__PURE__*/React.createElement(Tag, null, i.produto), i.tipo === 'embaixador' && !i.publica && /*#__PURE__*/React.createElement(Tag, null, "Enviada pro time")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: NB.txt
    }
  }, i.titulo), i.descricao && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: NB.mut,
      lineHeight: 1.55,
      margin: 0
    }
  }, i.descricao), /*#__PURE__*/React.createElement("button", {
    onClick: () => onRoteiro(i),
    style: {
      alignSelf: 'flex-start',
      marginTop: 4,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: '8px 13px',
      background: NB.pink,
      border: 'none',
      borderRadius: 9,
      color: '#fff',
      fontSize: 12.5,
      fontWeight: 600
    }
  }, /*#__PURE__*/React.createElement(ISpark, {
    s: 13
  }), " Montar roteiro"));
}
function IdeiasRoteiro({
  onRoteiro
}) {
  const {
    comunicados,
    ideias,
    sugerirIdeia
  } = useApp();
  const [form, setForm] = useState(false);
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [produto, setProduto] = useState('Nibo (geral)');
  const [ok, setOk] = useState(false);
  const [erro, setErro] = useState('');
  const campanhas = comunicados.filter(c => c.tipo === 'campanha' && (!c.ate || c.ate >= hojeISO())).map(c => ({
    id: 'camp-' + c.id,
    tipo: 'campanha',
    titulo: c.titulo,
    descricao: c.texto,
    produto: c.produto,
    campanha: c.titulo
  }));
  const doTime = (ideias || []).filter(i => i.publica).map(i => ({
    ...i,
    tipo: i.origem === 'embaixador' ? 'time' : 'time'
  }));
  const minhas = (ideias || []).filter(i => i.origem === 'embaixador' && !i.publica).map(i => ({
    ...i,
    tipo: 'embaixador'
  }));
  const formatos = IDEIAS_FORMATOS.map((f, k) => ({
    ...f,
    id: 'fmt-' + k,
    tipo: 'formato'
  }));
  const enviar = async () => {
    setErro('');
    if (!titulo.trim()) return setErro('Escreve sua ideia em uma frase.');
    const r = sugerirIdeia ? await sugerirIdeia({
      titulo: titulo.trim(),
      descricao: descricao.trim(),
      produto
    }) : {
      ok: true
    };
    if (r && r.ok === false) return setErro(r.erro);
    setTitulo('');
    setDescricao('');
    setForm(false);
    setOk(true);
    setTimeout(() => setOk(false), 3000);
  };
  const grupo = (tit, lista) => lista.length > 0 && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      ...lbl,
      marginBottom: 10
    }
  }, tit), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))',
      gap: 12
    }
  }, lista.map(i => /*#__PURE__*/React.createElement(IdeiaCard, {
    key: i.id,
    i: i,
    onRoteiro: onRoteiro
  }))));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement(Cartao, {
    style: {
      background: 'linear-gradient(120deg,#FFF0F8,#FFFFFF 70%)',
      borderColor: '#FBC5E3'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'center',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '1 1 240px',
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14.5,
      fontWeight: 600,
      color: NB.txt,
      marginBottom: 3
    }
  }, "Tem uma ideia de vídeo?"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: NB.mut,
      lineHeight: 1.5
    }
  }, "Manda pra gente. Ela fica salva aqui e você já pode montar o roteiro em cima dela.")), !form && /*#__PURE__*/React.createElement("button", {
    onClick: () => setForm(true),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: '10px 16px',
      background: NB.pink,
      border: 'none',
      borderRadius: 9,
      color: '#fff',
      fontSize: 13,
      fontWeight: 600
    }
  }, /*#__PURE__*/React.createElement(IPlus, {
    s: 13
  }), " Sugerir ideia")), ok && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: '#0F6E56',
      marginTop: 10
    }
  }, "Ideia enviada! Ela aparece em \"Suas ideias\" logo abaixo."), form && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement(Campo, {
    rotulo: "Sua ideia em uma frase"
  }, /*#__PURE__*/React.createElement("input", {
    value: titulo,
    onChange: e => setTitulo(e.target.value),
    placeholder: "Ex.: o cliente que manda nota fiscal às 23h",
    style: {
      ...inp,
      padding: '10px 12px',
      fontSize: 13.5
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))',
      gap: '0 14px'
    }
  }, /*#__PURE__*/React.createElement(Campo, {
    rotulo: "Detalhe (opcional)"
  }, /*#__PURE__*/React.createElement("input", {
    value: descricao,
    onChange: e => setDescricao(e.target.value),
    placeholder: "O que você quer mostrar",
    style: {
      ...inp,
      padding: '10px 12px',
      fontSize: 13.5
    }
  })), /*#__PURE__*/React.createElement(Campo, {
    rotulo: "Produto"
  }, /*#__PURE__*/React.createElement(Selecao, {
    value: produto,
    onChange: setProduto,
    opcoes: Object.keys(PRODUTOS_ROTEIRO)
  }))), erro && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: '#B4232A',
      marginBottom: 10
    }
  }, erro), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 9
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: enviar,
    style: {
      padding: '10px 16px',
      background: NB.pink,
      border: 'none',
      borderRadius: 9,
      color: '#fff',
      fontSize: 13,
      fontWeight: 600
    }
  }, "Enviar ideia"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setForm(false),
    style: {
      padding: '10px 15px',
      background: '#fff',
      border: '1px solid ' + NB.bd,
      borderRadius: 9,
      color: NB.mut,
      fontSize: 13,
      fontWeight: 600
    }
  }, "Cancelar")))), grupo('Campanhas no ar', campanhas), grupo('Ideias do time', doTime), grupo('Suas ideias', minhas), grupo('Formatos que funcionam com contador', formatos));
}
function MeusRoteiros({
  irGerar
}) {
  const {
    meusRoteiros,
    excluirRoteiro
  } = useApp();
  const [aberto, setAberto] = useState(null);
  const lista = [...(meusRoteiros || [])].sort((a, b) => (b.criadoEm || '').localeCompare(a.criadoEm || ''));
  if (lista.length === 0) return /*#__PURE__*/React.createElement(Vazio, null, "Você ainda não salvou nenhum roteiro. Gere um e clique em \"Salvar roteiro\".", /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: irGerar,
    style: {
      padding: '9px 15px',
      background: NB.pink,
      border: 'none',
      borderRadius: 9,
      color: '#fff',
      fontSize: 12.5,
      fontWeight: 600
    }
  }, "Gerar roteiro")));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, lista.map(r => /*#__PURE__*/React.createElement(Cartao, {
    key: r.id,
    pad: "14px 18px"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '1 1 240px',
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      fontWeight: 600,
      color: NB.txt,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, r.gancho || r.produto), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: NB.mut2
    }
  }, r.produto, " · ", r.formato, " · ", fmtData(r.criadoEm), r.campanha ? ' · ' + r.campanha : '')), /*#__PURE__*/React.createElement("button", {
    onClick: () => setAberto(aberto === r.id ? null : r.id),
    style: {
      padding: '7px 12px',
      background: '#fff',
      border: '1px solid ' + NB.bd,
      borderRadius: 9,
      fontSize: 12.5,
      fontWeight: 600,
      color: NB.mut
    }
  }, aberto === r.id ? 'Fechar' : 'Ver'), /*#__PURE__*/React.createElement(BotaoCopiar, {
    texto: r.texto,
    rotulo: "Copiar"
  })), aberto === r.id && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement("pre", {
    style: {
      whiteSpace: 'pre-wrap',
      fontFamily: 'Poppins, sans-serif',
      fontSize: 12.5,
      color: NB.txt,
      lineHeight: 1.6,
      background: NB.col,
      border: '1px solid ' + NB.bdSoft,
      borderRadius: 10,
      padding: '12px 14px',
      margin: 0
    }
  }, r.texto), excluirRoteiro && /*#__PURE__*/React.createElement("button", {
    onClick: () => excluirRoteiro(r.id),
    style: {
      marginTop: 10,
      background: 'none',
      border: 'none',
      fontSize: 12,
      color: '#B4232A',
      textDecoration: 'underline'
    }
  }, "Apagar roteiro")))));
}
function RoteirosTab({
  p,
  preset
}) {
  const [sub, setSub] = useState(preset && preset.sub || (preset && (preset.produto || preset.ideia || preset.angulo) ? 'gerar' : 'ideias'));
  const [presetGerador, setPresetGerador] = useState(preset || null);
  const [chave, setChave] = useState(0);
  const deIdeia = i => {
    setPresetGerador({
      produto: PRODUTOS_ROTEIRO[i.produto] ? i.produto : 'Nibo (geral)',
      angulo: i.angulo || 'ideia',
      ideia: i.angulo ? '' : i.titulo + (i.descricao ? '. ' + i.descricao : ''),
      campanha: i.campanha || ''
    });
    setChave(k => k + 1);
    setSub('gerar');
  };
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement(Chips, {
    valor: sub,
    onChange: setSub,
    opcoes: [['ideias', 'Ideias'], ['gerar', 'Gerar roteiro'], ['meus', 'Meus roteiros']]
  })), sub === 'ideias' && /*#__PURE__*/React.createElement(Secao, {
    titulo: "Ideias de vídeo",
    sub: "Escolha uma ideia e o roteiro sai montado, com gancho e AIDA."
  }, /*#__PURE__*/React.createElement(IdeiasRoteiro, {
    onRoteiro: deIdeia
  })), sub === 'gerar' && /*#__PURE__*/React.createElement(GeradorRoteiro, {
    key: chave,
    p: p,
    preset: presetGerador
  }), sub === 'meus' && /*#__PURE__*/React.createElement(Secao, {
    titulo: "Meus roteiros",
    sub: "Os roteiros que você salvou ficam aqui."
  }, /*#__PURE__*/React.createElement(MeusRoteiros, {
    irGerar: () => setSub('gerar')
  })));
}

/* ---------- Painel: vídeos postados (o embaixador registra; o time só acompanha) ---------- */
function VideosGestao() {
  const {
    embaixadores,
    videos,
    registrarVideoAprovado,
    excluirVideo,
    embaixadorPorUid
  } = useApp();
  const [form, setForm] = useState(false);
  const ativos = embaixadores.filter(e => e.status !== 'Finalizada');
  const [quem, setQuem] = useState('');
  const [titulo, setTitulo] = useState('');
  const [ideiaPropria, setIdeiaPropria] = useState(false);
  const [erro, setErro] = useState('');
  const [ok, setOk] = useState('');
  const doMes = [...videos].filter(v => doMesAtual(v.criadoEm) && (v.status === 'aprovado' || v.status === 'postado')).sort((a, b) => (b.criadoEm || '').localeCompare(a.criadoEm || ''));
  const nomeDe = v => (v.embaixadorId && embaixadores.find(e => e.id === v.embaixadorId) || embaixadorPorUid(v.uid) || {}).nome || 'Embaixador';
  const registrar = async () => {
    setErro('');
    const e = ativos.find(x => x.id === quem);
    if (!e) return setErro('Escolhe o embaixador.');
    if (!titulo.trim()) return setErro('Coloca o tema do vídeo.');
    const r = await registrarVideoAprovado({
      embaixadorId: e.id,
      uid: e.uid || '',
      titulo: titulo.trim(),
      ideiaPropria
    });
    if (r && r.ok === false) return setErro(r.erro);
    setOk('Registrado pra ' + e.nome.split(' ')[0] + '. Já conta na meta.');
    setTitulo('');
    setIdeiaPropria(false);
    setTimeout(() => setOk(''), 3000);
  };
  return /*#__PURE__*/React.createElement(Secao, {
    titulo: "Vídeos postados",
    sub: "O próprio embaixador registra o link do post no portal e conta na meta (3 por mês). Se alguém esquecer, você pode registrar por ele.",
    acao: !form && /*#__PURE__*/React.createElement("button", {
      onClick: () => setForm(true),
      style: {
        padding: '9px 15px',
        background: '#fff',
        border: '1px solid ' + NB.bd,
        borderRadius: 9,
        color: NB.mut,
        fontSize: 12.5,
        fontWeight: 600
      }
    }, "Registrar por um embaixador")
  }, form && /*#__PURE__*/React.createElement(Cartao, {
    style: {
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))',
      gap: '0 14px'
    }
  }, /*#__PURE__*/React.createElement(Campo, {
    rotulo: "Embaixador"
  }, /*#__PURE__*/React.createElement(Selecao, {
    value: quem,
    onChange: setQuem,
    opcoes: [['', 'Escolha…'], ...ativos.map(e => [e.id, e.nome])]
  })), /*#__PURE__*/React.createElement(Campo, {
    rotulo: "Tema do vídeo"
  }, /*#__PURE__*/React.createElement("input", {
    value: titulo,
    onChange: x => setTitulo(x.target.value),
    placeholder: "Ex.: Radar e-CAC na segunda",
    style: {
      ...inp,
      padding: '10px 12px',
      fontSize: 13.5
    }
  }))), /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 9,
      fontSize: 13,
      color: NB.txt,
      marginBottom: 14,
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: ideiaPropria,
    onChange: x => setIdeiaPropria(x.target.checked),
    style: {
      width: 16,
      height: 16,
      accentColor: NB.pink
    }
  }), "A ideia foi do embaixador"), erro && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: '#B4232A',
      marginBottom: 10
    }
  }, erro), ok && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: '#0F6E56',
      marginBottom: 10
    }
  }, ok), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 9
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: registrar,
    style: {
      padding: '10px 17px',
      background: '#1D9E75',
      border: 'none',
      borderRadius: 9,
      color: '#fff',
      fontSize: 13,
      fontWeight: 600
    }
  }, "Registrar vídeo"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setForm(false),
    style: {
      padding: '10px 15px',
      background: '#fff',
      border: '1px solid ' + NB.bd,
      borderRadius: 9,
      color: NB.mut,
      fontSize: 13,
      fontWeight: 600
    }
  }, "Fechar"))), /*#__PURE__*/React.createElement("div", {
    style: {
      ...lbl,
      marginBottom: 10
    }
  }, "Postados em ", nomeMesAtual(), " (", doMes.length, ")"), doMes.length === 0 ? /*#__PURE__*/React.createElement(Vazio, null, "Nenhum vídeo registrado este mês.") : /*#__PURE__*/React.createElement(Cartao, {
    pad: "0",
    style: {
      overflow: 'hidden'
    }
  }, doMes.map((v, idx) => /*#__PURE__*/React.createElement("div", {
    key: v.id,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '12px 18px',
      borderTop: idx ? '1px solid ' + NB.bdSoft : 'none',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '1 1 220px',
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      fontWeight: 600,
      color: NB.txt
    }
  }, v.titulo), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: NB.mut2
    }
  }, nomeDe(v), " · ", fmtData(v.criadoEm), v.ideiaPropria ? ' · ideia dele(a)' : '')), v.linkPost && /*#__PURE__*/React.createElement("a", {
    href: urlSegura(v.linkPost),
    target: "_blank",
    rel: "noopener noreferrer",
    style: {
      fontSize: 12.5,
      fontWeight: 600,
      color: NB.azul,
      textDecoration: 'none',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5
    }
  }, "Ver post ", /*#__PURE__*/React.createElement(IExt, {
    s: 11
  })), excluirVideo && /*#__PURE__*/React.createElement("button", {
    onClick: () => excluirVideo(v.id),
    style: {
      background: 'none',
      border: 'none',
      fontSize: 12,
      color: NB.mut2,
      textDecoration: 'underline'
    }
  }, "Remover")))));
}

/* ---------- Painel: ideias de vídeo ---------- */
function IdeiasGestao() {
  const {
    ideias,
    publicarIdeia,
    atualizarIdeia,
    excluirIdeia,
    embaixadorPorUid
  } = useApp();
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [produto, setProduto] = useState('Nibo (geral)');
  const [erro, setErro] = useState('');
  const publicadas = (ideias || []).filter(i => i.publica);
  const sugeridas = (ideias || []).filter(i => !i.publica && i.origem === 'embaixador');
  const publicar = async () => {
    setErro('');
    if (!titulo.trim()) return setErro('Escreve a ideia.');
    const r = await publicarIdeia({
      titulo: titulo.trim(),
      descricao: descricao.trim(),
      produto
    });
    if (r && r.ok === false) return setErro(r.erro);
    setTitulo('');
    setDescricao('');
  };
  const linha = (i, acoes) => /*#__PURE__*/React.createElement("div", {
    key: i.id,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '12px 18px',
      borderTop: '1px solid ' + NB.bdSoft,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '1 1 240px',
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      fontWeight: 600,
      color: NB.txt
    }
  }, i.titulo), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: NB.mut2
    }
  }, [i.produto, i.origem === 'embaixador' ? 'sugerida por ' + ((embaixadorPorUid(i.uid) || {}).nome || 'embaixador') : '', fmtData(i.criadoEm)].filter(Boolean).join(' · ')), i.descricao && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: NB.mut,
      marginTop: 3
    }
  }, i.descricao)), acoes);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 30
    }
  }, /*#__PURE__*/React.createElement(Secao, {
    titulo: "Publicar ideia de vídeo",
    sub: "Aparece pra todos os embaixadores na aba Roteiros, com o botão de montar roteiro."
  }, /*#__PURE__*/React.createElement(Cartao, null, /*#__PURE__*/React.createElement(Campo, {
    rotulo: "Ideia"
  }, /*#__PURE__*/React.createElement("input", {
    value: titulo,
    onChange: x => setTitulo(x.target.value),
    placeholder: "Ex.: 3 sinais de que o escritório precisa de automação",
    style: {
      ...inp,
      padding: '10px 12px',
      fontSize: 13.5
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))',
      gap: '0 14px'
    }
  }, /*#__PURE__*/React.createElement(Campo, {
    rotulo: "Detalhe (opcional)"
  }, /*#__PURE__*/React.createElement("input", {
    value: descricao,
    onChange: x => setDescricao(x.target.value),
    style: {
      ...inp,
      padding: '10px 12px',
      fontSize: 13.5
    }
  })), /*#__PURE__*/React.createElement(Campo, {
    rotulo: "Produto"
  }, /*#__PURE__*/React.createElement(Selecao, {
    value: produto,
    onChange: setProduto,
    opcoes: Object.keys(PRODUTOS_ROTEIRO)
  }))), erro && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: '#B4232A',
      marginBottom: 10
    }
  }, erro), /*#__PURE__*/React.createElement("button", {
    onClick: publicar,
    style: {
      padding: '10px 17px',
      background: NB.navy1,
      border: 'none',
      borderRadius: 9,
      color: '#fff',
      fontSize: 13,
      fontWeight: 600
    }
  }, "Publicar ideia"))), /*#__PURE__*/React.createElement(Secao, {
    titulo: "Ideias sugeridas pelos embaixadores",
    sub: "Publique as boas pra todo mundo ver."
  }, sugeridas.length === 0 ? /*#__PURE__*/React.createElement(Vazio, null, "Nenhuma sugestão nova.") : /*#__PURE__*/React.createElement(Cartao, {
    pad: "0",
    style: {
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: -1
    }
  }, sugeridas.map(i => linha(i, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => atualizarIdeia(i.id, {
      publica: true
    }),
    style: {
      padding: '7px 12px',
      background: NB.navy1,
      border: 'none',
      borderRadius: 8,
      color: '#fff',
      fontSize: 12,
      fontWeight: 600
    }
  }, "Publicar pra todos"), /*#__PURE__*/React.createElement("button", {
    onClick: () => excluirIdeia(i.id),
    style: {
      padding: '7px 12px',
      background: '#fff',
      border: '1px solid ' + NB.bd,
      borderRadius: 8,
      color: NB.mut,
      fontSize: 12,
      fontWeight: 600
    }
  }, "Apagar"))))))), /*#__PURE__*/React.createElement(Secao, {
    titulo: "Ideias publicadas"
  }, publicadas.length === 0 ? /*#__PURE__*/React.createElement(Vazio, null, "Nenhuma ideia publicada ainda. Os embaixadores já veem os formatos padrão.") : /*#__PURE__*/React.createElement(Cartao, {
    pad: "0",
    style: {
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: -1
    }
  }, publicadas.map(i => linha(i, /*#__PURE__*/React.createElement("button", {
    onClick: () => excluirIdeia(i.id),
    style: {
      background: 'none',
      border: 'none',
      fontSize: 12,
      color: NB.mut2,
      textDecoration: 'underline'
    }
  }, "Tirar")))))));
}

/* ======================================================================
   APP DE VERDADE — Firebase (projeto nibo-embaixadores)
   #cadastro  → formulário público de embaixador novo
   sem login  → tela de entrada (embaixador: e-mail e senha; time: Google)
   e-mail @nibo.com.br verificado → Área do Marketing
   qualquer outro login → portal do embaixador (só os dados dele)
   ====================================================================== */
firebase.initializeApp(FIREBASE_EMBAIXADORES);
const auth = firebase.auth();
auth.languageCode = 'pt';
const db = firebase.firestore();
const agoraISO = () => new Date().toISOString();
/* Só estas contas entram na Área do Marketing. A mesma lista está nas regras do banco,
   que é quem de fato protege os dados. Pra incluir alguém, muda nos DOIS lugares. */
const TIME_EMAILS = ['clara.abrantes@nibo.com.br', 'mariana.araujo@nibo.com.br', 'jessica.goncalves@nibo.com.br', 'vivian.santos@nibo.com.br'];
const ehGoogle = u => !!u && u.providerData.some(p => p.providerId === 'google.com');
const ehDoTime = u => ehGoogle(u) && u.emailVerified === true && TIME_EMAILS.includes((u.email || '').toLowerCase());
const fotoDataOk = f => typeof f === 'string' && /^data:image\/(jpeg|png|webp);base64,/.test(f);
const Ctx = createContext(null);
const useApp = () => useContext(Ctx);
const MAX_FILE = 700 * 1024;

/* Ouve uma consulta do Firestore e devolve a lista (ou o doc). */
function useColecao(fazerConsulta, deps) {
  const [itens, setItens] = useState([]);
  useEffect(() => {
    const q = fazerConsulta();
    if (!q) {
      setItens([]);
      return;
    }
    return q.onSnapshot(s => setItens(s.docs.map(d => ({
      id: d.id,
      ...d.data()
    }))), e => {
      console.error(e);
      setItens([]);
    });
  }, deps);
  return itens;
}
function useColecaoComEstado(fazerConsulta, deps) {
  const [itens, setItens] = useState(undefined);
  useEffect(() => {
    setItens(undefined);
    return fazerConsulta().onSnapshot(s => setItens(s.docs.map(d => ({
      id: d.id,
      ...d.data()
    }))), e => {
      console.error(e);
      setItens([]);
    });
  }, deps);
  return itens;
}
function useDoc(ref, deps) {
  const [doc, setDoc] = useState(undefined);
  useEffect(() => {
    if (!ref) {
      setDoc(null);
      return;
    }
    return ref.onSnapshot(s => setDoc(s.exists ? {
      id: s.id,
      ...s.data()
    } : null), e => {
      console.error(e);
      setDoc(null);
    });
  }, deps);
  return doc;
}
const porData = l => [...l].sort((a, b) => (b.criadoEm || '').localeCompare(a.criadoEm || ''));
const erroMsg = e => e && e.code === 'permission-denied' ? 'Sem permissão pra isso.' : e && e.message || 'Algo deu errado. Tenta de novo.';

/* Cria o login do embaixador sem deslogar quem está no painel: usa uma
   segunda instância do Firebase, com senha aleatória, e manda o e-mail
   pra ele criar a própria senha. */
async function criarLoginEmbaixador(email) {
  const app2 = firebase.apps.find(a => a.name === 'criador') || firebase.initializeApp(FIREBASE_EMBAIXADORES, 'criador');
  const auth2 = app2.auth();
  auth2.languageCode = 'pt';
  const bytes = new Uint8Array(24);
  crypto.getRandomValues(bytes);
  const senha = Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('') + 'Aa1!';
  const cred = await auth2.createUserWithEmailAndPassword(email, senha);
  await auth2.sendPasswordResetEmail(email, {
    url: LINK_PORTAL
  });
  const uid = cred.user.uid;
  await auth2.signOut();
  return uid;
}

/* ---------- Tela de entrada ---------- */
function TelaEntrada() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [aviso, setAviso] = useState('');
  const [busy, setBusy] = useState(false);
  const entrar = async e => {
    e.preventDefault();
    setErro('');
    setAviso('');
    if (!email.trim() || !senha) return setErro('Preencha e-mail e senha.');
    setBusy(true);
    try {
      await auth.signInWithEmailAndPassword(email.trim(), senha);
    } catch (err) {
      const c = err && err.code;
      setErro(c === 'auth/invalid-credential' || c === 'auth/wrong-password' || c === 'auth/user-not-found' || c === 'auth/invalid-login-credentials' ? 'E-mail ou senha incorretos.' : c === 'auth/too-many-requests' ? 'Muitas tentativas. Espera um pouco e tenta de novo.' : c === 'auth/invalid-email' ? 'E-mail inválido.' : 'Não foi possível entrar.');
      setBusy(false);
    }
  };
  const esqueci = async () => {
    setErro('');
    setAviso('');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) return setErro('Digite seu e-mail acima e clique de novo.');
    try {
      await auth.sendPasswordResetEmail(email.trim(), {
        url: LINK_PORTAL
      });
    } catch (e) {}
    setAviso('Se esse e-mail tiver acesso, chega em alguns minutos um link pra criar uma senha nova. Olha também o spam.');
  };
  const entrarTime = async () => {
    setErro('');
    try {
      const p = new firebase.auth.GoogleAuthProvider();
      p.setCustomParameters({
        hd: 'nibo.com.br',
        prompt: 'select_account'
      });
      await auth.signInWithPopup(p);
    } catch (e) {
      if (e && e.code !== 'auth/popup-closed-by-user') setErro('Não foi possível entrar com o Google.');
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: '100vh',
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: NB.bg,
      padding: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      maxWidth: 380
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 11,
      marginBottom: 28
    }
  }, /*#__PURE__*/React.createElement(NiboSymbol, {
    size: 30,
    color: NB.navy1
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 700,
      color: NB.navy1
    }
  }, "Área do Embaixador")), /*#__PURE__*/React.createElement("form", {
    onSubmit: entrar,
    style: {
      background: '#fff',
      border: '1px solid ' + NB.bd,
      borderRadius: 16,
      padding: 28
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...lbl,
      marginBottom: 6
    }
  }, "E-mail cadastrado"), /*#__PURE__*/React.createElement("input", {
    type: "email",
    autoComplete: "username",
    value: email,
    onChange: e => {
      setEmail(e.target.value);
      setErro('');
    },
    placeholder: "seu@email.com",
    style: {
      ...inp,
      padding: '10px 12px',
      fontSize: 13.5
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...lbl,
      marginBottom: 6
    }
  }, "Senha"), /*#__PURE__*/React.createElement("input", {
    type: "password",
    autoComplete: "current-password",
    value: senha,
    onChange: e => {
      setSenha(e.target.value);
      setErro('');
    },
    placeholder: "••••••••",
    style: {
      ...inp,
      padding: '10px 12px',
      fontSize: 13.5
    }
  })), erro && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: '#B4232A',
      marginBottom: 16
    }
  }, erro), aviso && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: '#0F6E56',
      marginBottom: 16,
      lineHeight: 1.5
    }
  }, aviso), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    disabled: busy,
    style: {
      width: '100%',
      padding: '12px',
      background: NB.pink,
      border: 'none',
      borderRadius: 9,
      color: '#fff',
      fontWeight: 600,
      fontSize: 13.5,
      opacity: busy ? 0.7 : 1
    }
  }, busy ? 'Entrando…' : 'Entrar'), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: esqueci,
    style: {
      width: '100%',
      marginTop: 12,
      background: 'none',
      border: 'none',
      fontSize: 12.5,
      color: NB.azul,
      fontWeight: 600
    }
  }, "Esqueci minha senha / primeiro acesso")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12,
      color: NB.mut2,
      textAlign: 'center',
      marginTop: 18,
      lineHeight: 1.6
    }
  }, "Ainda não recebeu seu acesso? Fala com a equipe de Marketing do Nibo."), /*#__PURE__*/React.createElement("button", {
    onClick: entrarTime,
    style: {
      display: 'block',
      margin: '14px auto 0',
      background: 'none',
      border: 'none',
      fontSize: 12,
      color: NB.mut,
      textDecoration: 'underline'
    }
  }, "Sou do time Nibo, entrar com Google")));
}
function Carregando() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: NB.bg
    }
  }, /*#__PURE__*/React.createElement(NiboSymbol, {
    size: 40,
    color: NB.gelo
  }));
}
function Aviso({
  titulo,
  texto,
  onSair
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: NB.bg,
      padding: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 420,
      background: '#fff',
      border: '1px solid ' + NB.bd,
      borderRadius: 16,
      padding: '28px 26px',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement(NiboSymbol, {
    size: 34,
    color: NB.navy1
  }), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 18,
      fontWeight: 600,
      color: NB.txt,
      margin: '14px 0 8px'
    }
  }, titulo), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13.5,
      color: NB.mut,
      lineHeight: 1.6,
      marginBottom: 18
    }
  }, texto), /*#__PURE__*/React.createElement("button", {
    onClick: onSair,
    style: {
      padding: '10px 18px',
      background: NB.navy1,
      border: 'none',
      borderRadius: 9,
      color: '#fff',
      fontSize: 13,
      fontWeight: 600
    }
  }, "Sair")));
}

/* ---------- Embaixador logado ---------- */
function AppEmbaixador({
  user
}) {
  const uid = user.uid;
  const perfis = useColecaoComEstado(() => db.collection('embaixadoresPortal').where('uid', '==', uid).limit(1), [uid]);
  const portal = perfis === undefined ? undefined : perfis[0] || null;
  const comunicados = porData(useColecao(() => db.collection('embaixadoresComunicados'), [uid]));
  const respLista = useColecao(() => db.collection('embaixadoresRespostas').where('uid', '==', uid), [uid]);
  const indicacoes = useColecao(() => db.collection('embaixadoresIndicacoes').where('uid', '==', uid), [uid]);
  const videos = useColecao(() => db.collection('embaixadoresVideos').where('uid', '==', uid), [uid]);
  const fotos = porData(useColecao(() => db.collection('embaixadoresFotos').where('uid', '==', uid), [uid]));
  const ideiasPub = useColecao(() => db.collection('embaixadoresIdeias').where('publica', '==', true), [uid]);
  const ideiasMinhas = useColecao(() => db.collection('embaixadoresIdeias').where('uid', '==', uid), [uid]);
  const meusRoteiros = useColecao(() => db.collection('embaixadoresRoteiros').where('uid', '==', uid), [uid]);
  const ideias = [...ideiasPub, ...ideiasMinhas.filter(i => !i.publica)];
  const respostas = {};
  respLista.forEach(r => {
    respostas[r.comunicadoId] = r;
  });
  const logout = () => auth.signOut();
  if (portal === undefined) return /*#__PURE__*/React.createElement(Carregando, null);
  if (portal === null) return /*#__PURE__*/React.createElement(Aviso, {
    titulo: "Seu perfil ainda não está pronto",
    texto: "Sua conta existe, mas o perfil de embaixador ainda não foi ligado a ela. Fala com a equipe de Marketing do Nibo.",
    onSair: logout
  });
  if (portal.status === 'Finalizada') return /*#__PURE__*/React.createElement(Aviso, {
    titulo: "Parceria encerrada",
    texto: "Sua parceria como embaixador(a) Nibo foi encerrada, então o acesso à área não está mais disponível. Dúvidas: marketingteam@nibo.com.",
    onSair: logout
  });
  const valor = {
    user: {
      name: portal.nome,
      email: user.email
    },
    meuPortalEmbaixador: portal,
    logout,
    comunicados,
    respostas,
    indicacoes,
    videos,
    meusEnviosFotos: fotos,
    MAX_FILE,
    responderComunicado: async (comunicadoId, resposta) => {
      const ref = db.collection('embaixadoresRespostas').doc(comunicadoId + '_' + uid);
      try {
        if (resposta === null) await ref.delete();else await ref.set({
          uid,
          comunicadoId,
          resposta,
          em: agoraISO()
        });
      } catch (e) {
        alert(erroMsg(e));
      }
    },
    registrarIndicacao: async d => {
      try {
        await db.collection('embaixadoresIndicacoes').add({
          uid,
          ...d,
          status: 'recebida',
          origem: 'manual',
          criadoEm: agoraISO()
        });
        return {
          ok: true
        };
      } catch (e) {
        return {
          ok: false,
          erro: erroMsg(e)
        };
      }
    },
    enviarVideo: async d => {
      try {
        await db.collection('embaixadoresVideos').add({
          uid,
          titulo: d.titulo,
          link: d.link,
          campanhaId: d.campanhaId || '',
          ideiaPropria: !!d.ideiaPropria,
          status: 'analise',
          criadoEm: agoraISO()
        });
        return {
          ok: true
        };
      } catch (e) {
        return {
          ok: false,
          erro: erroMsg(e)
        };
      }
    },
    marcarVideoPostado: async (id, linkPost) => {
      try {
        await db.collection('embaixadoresVideos').doc(id).update({
          status: 'postado',
          linkPost: linkPost || ''
        });
      } catch (e) {
        alert(erroMsg(e));
      }
    },
    enviarFotoEmbaixador: async foto => {
      if (!fotoDataOk(foto)) return {
        ok: false,
        erro: 'Formato de imagem não aceito.'
      };
      try {
        await db.collection('embaixadoresFotos').add({
          uid,
          foto,
          criadoEm: agoraISO()
        });
        return {
          ok: true
        };
      } catch (e) {
        return {
          ok: false,
          erro: erroMsg(e)
        };
      }
    },
    salvarFotoPerfilEmbaixador: async (id, foto) => {
      try {
        if (fotoDataOk(foto)) await db.collection('embaixadoresPortal').doc(portal.id).update({
          fotoPerfil: foto
        });else await db.collection('embaixadoresPortal').doc(portal.id).update({
          fotoPulada: true
        });
        return {
          ok: true
        };
      } catch (e) {
        return {
          ok: false,
          erro: erroMsg(e)
        };
      }
    },
    pularFotoPerfil: async () => {
      try {
        await db.collection('embaixadoresPortal').doc(portal.id).update({
          fotoPulada: true
        });
      } catch (e) {}
    },
    gerarRoteiroComIA: null,
    ideias,
    meusRoteiros,
    registrarVideoPostado: async d => {
      try {
        await db.collection('embaixadoresVideos').add({
          uid,
          titulo: d.titulo,
          linkPost: d.linkPost,
          link: d.linkPost,
          ideiaPropria: !!d.ideiaPropria,
          status: 'postado',
          origem: 'embaixador',
          criadoEm: agoraISO()
        });
        return {
          ok: true
        };
      } catch (e) {
        return {
          ok: false,
          erro: erroMsg(e)
        };
      }
    },
    sugerirIdeia: async d => {
      try {
        await db.collection('embaixadoresIdeias').add({
          uid,
          titulo: d.titulo,
          descricao: d.descricao || '',
          produto: d.produto || '',
          origem: 'embaixador',
          publica: false,
          criadoEm: agoraISO()
        });
        return {
          ok: true
        };
      } catch (e) {
        return {
          ok: false,
          erro: erroMsg(e)
        };
      }
    },
    salvarRoteiro: async d => {
      try {
        await db.collection('embaixadoresRoteiros').add({
          uid,
          produto: d.produto || '',
          formato: d.formato || '',
          campanha: d.campanha || '',
          gancho: (d.gancho || '').slice(0, 300),
          texto: (d.texto || '').slice(0, 20000),
          criadoEm: agoraISO()
        });
        return {
          ok: true
        };
      } catch (e) {
        alert(erroMsg(e));
        return {
          ok: false
        };
      }
    },
    excluirRoteiro: async id => {
      try {
        await db.collection('embaixadoresRoteiros').doc(id).delete();
      } catch (e) {
        alert(erroMsg(e));
      }
    }
  };
  const primeiraVez = !portal.fotoPerfil && !portal.fotoPulada;
  return /*#__PURE__*/React.createElement(Ctx.Provider, {
    value: valor
  }, primeiraVez ? /*#__PURE__*/React.createElement(AdicionarFotoPrimeiroAcesso, null) : /*#__PURE__*/React.createElement(EmbaixadorPortalView, null));
}

/* ---------- Time logado ---------- */
function AppTime({
  user
}) {
  const embaixadores = useColecao(() => db.collection('embaixadoresPortal'), []).sort((a, b) => (a.nome || '').localeCompare(b.nome || '', 'pt-BR'));
  const comunicados = porData(useColecao(() => db.collection('embaixadoresComunicados'), []));
  const respostasTodas = useColecao(() => db.collection('embaixadoresRespostas'), []);
  const indicacoes = useColecao(() => db.collection('embaixadoresIndicacoes'), []);
  const videos = useColecao(() => db.collection('embaixadoresVideos'), []);
  const cadastros = porData(useColecao(() => db.collection('embaixadoresCadastroPrivado'), []));
  const ideias = porData(useColecao(() => db.collection('embaixadoresIdeias'), []));
  const porUid = {};
  embaixadores.forEach(e => {
    if (e.uid) porUid[e.uid] = e;
  });
  const criarAcessoEmbaixador = async ({
    nome,
    email,
    jornada,
    lpUrl,
    fotoPerfil,
    extra,
    docId
  }) => {
    if (embaixadores.some(e => e.id !== docId && (e.email || '').toLowerCase() === email.toLowerCase())) return {
      ok: false,
      erro: 'Já existe um embaixador com esse e-mail.'
    };
    try {
      const uid = await criarLoginEmbaixador(email);
      const perfilId = docId || uid;
      await db.collection('embaixadoresAcesso').doc(uid).set({
        embaixadorId: perfilId,
        criadoEm: agoraISO(),
        criadoPor: user.email
      });
      if (docId) {
        await db.collection('embaixadoresPortal').doc(docId).update({
          uid,
          email,
          acessoCriadoEm: agoraISO()
        });
        return {
          ok: true,
          uid
        };
      }
      const doc = {
        uid,
        nome,
        email,
        jornada: jornada || '',
        status: 'Ativa',
        criadoEm: agoraISO(),
        senhaTrocada: false
      };
      if (lpUrl) doc.lpUrl = lpUrl;
      if (fotoDataOk(fotoPerfil)) doc.fotoPerfil = fotoPerfil;
      Object.assign(doc, extra || {});
      await db.collection('embaixadoresPortal').doc(uid).set(doc);
      return {
        ok: true,
        uid
      };
    } catch (e) {
      return {
        ok: false,
        erro: e && e.code === 'auth/email-already-in-use' ? 'Esse e-mail já tem login. Peça pra pessoa usar "Esqueci minha senha".' : erroMsg(e)
      };
    }
  };
  const valor = {
    user: {
      name: user.displayName || user.email,
      email: user.email
    },
    logout: () => auth.signOut(),
    embaixadores,
    comunicados,
    respostasTodas,
    indicacoes,
    videos,
    cadastros,
    ideias,
    registrarVideoAprovado: async d => {
      try {
        await db.collection('embaixadoresVideos').add({
          uid: d.uid || '',
          embaixadorId: d.embaixadorId,
          titulo: d.titulo,
          ideiaPropria: !!d.ideiaPropria,
          status: 'aprovado',
          origem: 'whatsapp',
          link: '',
          criadoEm: agoraISO(),
          validadoPor: user.email
        });
        return {
          ok: true
        };
      } catch (e) {
        return {
          ok: false,
          erro: erroMsg(e)
        };
      }
    },
    excluirVideo: async id => {
      try {
        await db.collection('embaixadoresVideos').doc(id).delete();
      } catch (e) {
        alert(erroMsg(e));
      }
    },
    publicarIdeia: async d => {
      try {
        await db.collection('embaixadoresIdeias').add({
          titulo: d.titulo,
          descricao: d.descricao || '',
          produto: d.produto || '',
          origem: 'time',
          publica: true,
          autor: user.email,
          criadoEm: agoraISO()
        });
        return {
          ok: true
        };
      } catch (e) {
        return {
          ok: false,
          erro: erroMsg(e)
        };
      }
    },
    atualizarIdeia: async (id, patch) => {
      try {
        await db.collection('embaixadoresIdeias').doc(id).update(patch);
      } catch (e) {
        alert(erroMsg(e));
      }
    },
    excluirIdeia: async id => {
      try {
        await db.collection('embaixadoresIdeias').doc(id).delete();
      } catch (e) {
        alert(erroMsg(e));
      }
    },
    embaixadorPorUid: uid => porUid[uid] || null,
    publicarComunicado: async c => {
      const doc = {
        tipo: c.tipo,
        autor: c.autor,
        titulo: c.titulo,
        texto: c.texto,
        criadoEm: agoraISO()
      };
      if (c.produto) doc.produto = c.produto;
      if (c.ate) doc.ate = c.ate;
      if (c.vagas) doc.vagas = c.vagas;
      if (c.proximoPasso) doc.proximoPasso = c.proximoPasso;
      try {
        await db.collection('embaixadoresComunicados').add(doc);
        return {
          ok: true
        };
      } catch (e) {
        alert(erroMsg(e));
        return {
          ok: false
        };
      }
    },
    validarVideo: async (id, status, comentario) => {
      try {
        await db.collection('embaixadoresVideos').doc(id).update({
          status,
          comentario: comentario || '',
          validadoEm: agoraISO(),
          validadoPor: user.email
        });
      } catch (e) {
        alert(erroMsg(e));
      }
    },
    atualizarIndicacao: async (id, status) => {
      try {
        await db.collection('embaixadoresIndicacoes').doc(id).update({
          status
        });
      } catch (e) {
        alert(erroMsg(e));
      }
    },
    salvarEmbaixador: async (id, patch) => {
      const limpo = {};
      Object.keys(patch).forEach(k => {
        if (patch[k] !== undefined) limpo[k] = patch[k];
      });
      const e = embaixadores.find(x => x.id === id);
      try {
        await db.collection('embaixadoresPortal').doc(id).update(limpo);
        // Encerrar parceria corta o acesso no banco na hora; reativar devolve.
        if (e && e.uid && limpo.status === 'Finalizada') await db.collection('embaixadoresAcesso').doc(e.uid).delete();
        if (e && e.uid && limpo.status === 'Ativa') await db.collection('embaixadoresAcesso').doc(e.uid).set({
          embaixadorId: id,
          criadoEm: agoraISO(),
          criadoPor: user.email
        });
        return {
          ok: true
        };
      } catch (err) {
        return {
          ok: false,
          erro: erroMsg(err)
        };
      }
    },
    criarAcessoEmbaixador,
    adicionarEmbaixador: async ({
      nome,
      email,
      jornada,
      lpUrl
    }) => {
      if (email && embaixadores.some(e => (e.email || '').toLowerCase() === email.toLowerCase())) return {
        ok: false,
        erro: 'Já existe um embaixador com esse e-mail.'
      };
      const doc = {
        nome,
        jornada: jornada || '',
        status: 'Ativa',
        criadoEm: agoraISO(),
        origem: 'painel'
      };
      if (email) doc.email = email;
      if (lpUrl) doc.lpUrl = lpUrl;
      try {
        await db.collection('embaixadoresPortal').add(doc);
        return {
          ok: true
        };
      } catch (e) {
        return {
          ok: false,
          erro: erroMsg(e)
        };
      }
    },
    excluirEmbaixador: async id => {
      const e = embaixadores.find(x => x.id === id);
      try {
        if (e && e.uid) await db.collection('embaixadoresAcesso').doc(e.uid).delete();
        await db.collection('embaixadoresPortal').doc(id).delete();
        return {
          ok: true
        };
      } catch (err) {
        return {
          ok: false,
          erro: erroMsg(err)
        };
      }
    },
    avancarCadastro: async (id, extra) => {
      const c0 = cadastros.find(x => x.id === id);
      if (!c0) return {
        ok: false,
        erro: 'Cadastro não encontrado.'
      };
      const c = {
        ...c0,
        ...(extra || {})
      };
      const ordem = ETAPAS_CADASTRO.map(e => e[0]);
      const prox = ordem[Math.min(ordem.indexOf(c0.etapa) + 1, ordem.length - 1)];
      const salvar = {
        etapa: prox,
        jornada: c.jornada || '',
        lpUrl: c.lpUrl || '',
        grupo: c.grupo || '',
        digisacNoGrupo: !!c.digisacNoGrupo
      };
      if (prox === 'ativo') {
        const r = await criarAcessoEmbaixador({
          nome: c.nome,
          email: c.email,
          jornada: c.jornada,
          lpUrl: c.lpUrl,
          fotoPerfil: c.foto,
          extra: {
            grupo: c.grupo || '',
            cadastroId: id
          }
        });
        if (!r.ok) return r;
      }
      try {
        await db.collection('embaixadoresCadastroPrivado').doc(id).update(salvar);
        return {
          ok: true
        };
      } catch (e) {
        return {
          ok: false,
          erro: erroMsg(e)
        };
      }
    }
  };
  const [previa, setPrevia] = useState(null);
  valor.verComoEmbaixador = id => setPrevia(id);
  const ePrevia = previa && embaixadores.find(e => e.id === previa);
  if (ePrevia) return /*#__PURE__*/React.createElement(PreviaEmbaixador, {
    e: ePrevia,
    dados: valor,
    onSair: () => setPrevia(null),
    onTrocar: setPrevia
  });
  return /*#__PURE__*/React.createElement(Ctx.Provider, {
    value: valor
  }, /*#__PURE__*/React.createElement(PainelTime, null));
}

/* ---------- Raiz ---------- */
function App() {
  const [hash, setHash] = useState(window.location.hash);
  const [estado, setEstado] = useState({
    carregando: true,
    user: null
  });
  useEffect(() => {
    const f = () => setHash(window.location.hash);
    window.addEventListener('hashchange', f);
    return () => window.removeEventListener('hashchange', f);
  }, []);
  useEffect(() => auth.onAuthStateChanged(u => setEstado({
    carregando: false,
    user: u
  })), []);
  if (hash === '#cadastro') {
    const enviarCadastro = async c => {
      const doc = {
        nome: c.nome,
        cpf: (c.cpf || '').slice(0, 14),
        email: c.email,
        whatsapp: c.whatsapp,
        empresaNome: c.empresaNome || '',
        cnpj: c.cnpj || '',
        site: c.site || '',
        instagram: c.instagram || '',
        linkedin: c.linkedin || '',
        sobre: c.sobre || '',
        publico: c.publico || 'contadores',
        foto: c.foto,
        etapa: 'recebido',
        criadoEm: agoraISO(),
        aceite: true
      };
      try {
        await db.collection('embaixadoresCadastroPrivado').add(doc);
        return {
          ok: true
        };
      } catch (e) {
        return {
          ok: false,
          erro: 'Não foi possível enviar. Tenta de novo em instantes.'
        };
      }
    };
    return /*#__PURE__*/React.createElement(Ctx.Provider, {
      value: {
        enviarCadastro
      }
    }, /*#__PURE__*/React.createElement(CadastroEmbaixador, null));
  }
  if (estado.carregando) return /*#__PURE__*/React.createElement(Carregando, null);
  if (!estado.user) return /*#__PURE__*/React.createElement(TelaEntrada, null);
  const u = estado.user;
  if (ehDoTime(u)) return /*#__PURE__*/React.createElement(AppTime, {
    user: u
  });
  if (ehGoogle(u)) return /*#__PURE__*/React.createElement(Aviso, {
    titulo: "Conta sem acesso",
    texto: "A Área do Marketing é liberada só pra algumas contas do time. Se você precisa de acesso, fala com a Clara. Embaixador entra com e-mail e senha.",
    onSair: () => auth.signOut()
  });
  return /*#__PURE__*/React.createElement(AppEmbaixador, {
    user: u
  });
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(App, null));