import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Users, Camera, RefreshCw } from 'lucide-react';

const RangoliCanvas = ({ pattern, animationSpeed }) => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    const drawRangoli = (angle) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(angle);
      ctx.translate(-centerX, -centerY);

      const colors = [
        '#FF6B6B', '#4ECDC4', '#FFE66D', '#FF8B94',
        '#A8E6CF', '#FFD93D', '#6BCF7F', '#C589E8'
      ];

      switch (pattern) {
        case 'lotus':
          drawLotusPattern(ctx, centerX, centerY, colors);
          break;
        case 'mandala':
          drawMandalaPattern(ctx, centerX, centerY, colors);
          break;
        case 'peacock':
          drawPeacockPattern(ctx, centerX, centerY, colors);
          break;
        case 'geometric':
          drawGeometricPattern(ctx, centerX, centerY, colors);
          break;
        default:
          drawLotusPattern(ctx, centerX, centerY, colors);
      }

      ctx.restore();
    };

    const animate = () => {
      setRotation(prev => prev + 0.01 * animationSpeed);
      drawRangoli(rotation);
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [pattern, rotation, animationSpeed]);

  const drawLotusPattern = (ctx, cx, cy, colors) => {
    for (let layer = 5; layer > 0; layer--) {
      const petals = 8;
      const radius = layer * 40;
      
      for (let i = 0; i < petals; i++) {
        const angle = (Math.PI * 2 * i) / petals;
        const x = cx + Math.cos(angle) * radius;
        const y = cy + Math.sin(angle) * radius;
        
        ctx.beginPath();
        ctx.arc(x, y, 30 - layer * 2, 0, Math.PI * 2);
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, 30);
        gradient.addColorStop(0, colors[i % colors.length]);
        gradient.addColorStop(1, 'rgba(255,255,255,0.1)');
        ctx.fillStyle = gradient;
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.5)';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    }

    ctx.beginPath();
    ctx.arc(cx, cy, 25, 0, Math.PI * 2);
    ctx.fillStyle = '#FFD93D';
    ctx.fill();
    ctx.strokeStyle = '#FF6B6B';
    ctx.lineWidth = 3;
    ctx.stroke();
  };

  const drawMandalaPattern = (ctx, cx, cy, colors) => {
    const layers = 6;
    
    for (let l = layers; l > 0; l--) {
      const points = l * 6;
      const radius = l * 35;
      
      ctx.beginPath();
      for (let i = 0; i <= points; i++) {
        const angle = (Math.PI * 2 * i) / points;
        const r = i % 2 === 0 ? radius : radius * 0.7;
        const x = cx + Math.cos(angle) * r;
        const y = cy + Math.sin(angle) * r;
        
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fillStyle = colors[l % colors.length] + '80';
      ctx.fill();
      ctx.strokeStyle = colors[(l + 2) % colors.length];
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    for (let i = 0; i < 12; i++) {
      const angle = (Math.PI * 2 * i) / 12;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(angle) * 200, cy + Math.sin(angle) * 200);
      ctx.strokeStyle = 'rgba(255,255,255,0.3)';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  };

  const drawPeacockPattern = (ctx, cx, cy, colors) => {
    const feathers = 12;
    
    for (let i = 0; i < feathers; i++) {
      const angle = (Math.PI * 2 * i) / feathers;
      const x = cx + Math.cos(angle) * 150;
      const y = cy + Math.sin(angle) * 150;
      
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, 40);
      gradient.addColorStop(0, colors[i % colors.length]);
      gradient.addColorStop(0.5, colors[(i + 1) % colors.length]);
      gradient.addColorStop(1, 'rgba(255,255,255,0.2)');
      
      ctx.beginPath();
      ctx.ellipse(x, y, 40, 60, angle, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();
      ctx.strokeStyle = '#FFD93D';
      ctx.lineWidth = 2;
      ctx.stroke();
      
      ctx.beginPath();
      ctx.arc(x, y, 15, 0, Math.PI * 2);
      ctx.fillStyle = '#4ECDC4';
      ctx.fill();
      
      ctx.beginPath();
      ctx.arc(x, y, 8, 0, Math.PI * 2);
      ctx.fillStyle = '#FF6B6B';
      ctx.fill();
    }

    ctx.beginPath();
    ctx.arc(cx, cy, 50, 0, Math.PI * 2);
    ctx.fillStyle = '#A8E6CF';
    ctx.fill();
    ctx.strokeStyle = '#FFD93D';
    ctx.lineWidth = 4;
    ctx.stroke();
  };

  const drawGeometricPattern = (ctx, cx, cy, colors) => {
    const sides = 6;
    const layers = 5;
    
    for (let l = layers; l > 0; l--) {
      const radius = l * 40;
      
      ctx.beginPath();
      for (let i = 0; i <= sides; i++) {
        const angle = (Math.PI * 2 * i) / sides - Math.PI / 2;
        const x = cx + Math.cos(angle) * radius;
        const y = cy + Math.sin(angle) * radius;
        
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fillStyle = colors[l % colors.length] + '60';
      ctx.fill();
      ctx.strokeStyle = colors[(l + 3) % colors.length];
      ctx.lineWidth = 3;
      ctx.stroke();
      
      for (let i = 0; i < sides; i++) {
        const angle = (Math.PI * 2 * i) / sides - Math.PI / 2;
        const x = cx + Math.cos(angle) * radius;
        const y = cy + Math.sin(angle) * radius;
        
        ctx.beginPath();
        ctx.arc(x, y, 12, 0, Math.PI * 2);
        ctx.fillStyle = colors[(i + l) % colors.length];
        ctx.fill();
        ctx.strokeStyle = '#FFF';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    }
  };

  return (
    <canvas
      ref={canvasRef}
      width={600}
      height={600}
      className="mx-auto"
      style={{
        filter: 'drop-shadow(0 0 20px rgba(255, 215, 0, 0.5))',
      }}
    />
  );
};

const GoddessImage = ({ goddess, name }) => {
  const goddessData = {
    durga: {
      color: 'from-red-600 via-orange-500 to-yellow-500',
      symbol: '🕉️',
      title: 'Maa Durga',
      blessing: 'May the divine mother bless you with strength and courage'
    },
    lakshmi: {
      color: 'from-pink-500 via-purple-500 to-indigo-500',
      symbol: '🪷',
      title: 'Maa Lakshmi',
      blessing: 'May prosperity and abundance flow into your life'
    },
    saraswati: {
      color: 'from-blue-400 via-cyan-400 to-teal-400',
      symbol: '📖',
      title: 'Maa Saraswati',
      blessing: 'May wisdom and knowledge illuminate your path'
    }
  };

  const data = goddessData[goddess] || goddessData.durga;

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <div className="absolute inset-0 bg-gradient-to-br from-orange-900/30 to-purple-900/30 animate-pulse" />
      
      <div className="relative z-10 text-center space-y-8 p-8">
        <div className="text-9xl animate-bounce">
          {data.symbol}
        </div>
        
        <h1 className={`text-7xl font-bold bg-gradient-to-r ${data.color} bg-clip-text text-transparent animate-pulse`}>
          {data.title}
        </h1>
        
        {name && (
          <div className="text-4xl font-semibold text-yellow-300 animate-fade-in">
            Welcome {name} 🙏
          </div>
        )}
        
        <p className="text-2xl text-white max-w-2xl mx-auto leading-relaxed">
          {data.blessing}
        </p>
        
        <div className="flex justify-center gap-8 text-6xl">
          <span className="animate-bounce" style={{ animationDelay: '0s' }}>✨</span>
          <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>🪔</span>
          <span className="animate-bounce" style={{ animationDelay: '0.4s' }}>✨</span>
        </div>
      </div>
      
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-yellow-400 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>
    </div>
  );
};

const App = () => {
  const [mode, setMode] = useState('rangoli');
  const [pattern, setPattern] = useState('lotus');
  const [goddess, setGoddess] = useState('durga');
  const [visitorName, setVisitorName] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [visitorCount, setVisitorCount] = useState(0);
  const [animationSpeed, setAnimationSpeed] = useState(1);
  const [autoSwitch, setAutoSwitch] = useState(true);

  const patterns = ['lotus', 'mandala', 'peacock', 'geometric'];
  const goddesses = ['durga', 'lakshmi', 'saraswati'];

  useEffect(() => {
    if (!autoSwitch) return;

    const interval = setInterval(() => {
      setMode(prev => {
        if (prev === 'rangoli') {
          setPattern(patterns[Math.floor(Math.random() * patterns.length)]);
          return 'goddess';
        } else {
          setGoddess(goddesses[Math.floor(Math.random() * goddesses.length)]);
          return 'rangoli';
        }
      });
    }, 6000);

    return () => clearInterval(interval);
  }, [autoSwitch]);

  const handleVisitorEntry = () => {
    if (visitorName.trim()) {
      setDisplayName(visitorName);
      setVisitorCount(prev => prev + 1);
      setMode('goddess');
      setVisitorName('');
      
      setTimeout(() => {
        setDisplayName('');
      }, 6000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 text-white overflow-hidden">
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
        }
        @keyframes fade-in {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-float {
          animation: float linear infinite;
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
      `}</style>

      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjEpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-20" />

      <div className="relative z-10">
        <header className="bg-gradient-to-r from-orange-600 to-pink-600 shadow-2xl border-b-4 border-yellow-400">
          <div className="container mx-auto px-6 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Sparkles className="w-10 h-10 text-yellow-300 animate-pulse" />
                <div>
                  <h1 className="text-4xl font-bold text-white">AI Rangoli Display System</h1>
                  <p className="text-yellow-200">Deep Learning Enabled Festive Framework</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 bg-white/20 px-6 py-3 rounded-full backdrop-blur-sm">
                <Users className="w-8 h-8 text-yellow-300" />
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-300">{visitorCount}</div>
                  <div className="text-sm text-yellow-100">Visitors</div>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-6 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
            <div className="lg:col-span-1 space-y-4">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-xl">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Camera className="w-6 h-6" />
                  Visitor Check-In
                </h3>
                <input
                  type="text"
                  value={visitorName}
                  onChange={(e) => setVisitorName(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleVisitorEntry()}
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/60 mb-3 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
                <button
                  onClick={handleVisitorEntry}
                  className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-purple-900 font-bold py-3 rounded-lg hover:from-yellow-500 hover:to-orange-600 transition-all shadow-lg"
                >
                  Enter & Get Blessing
                </button>
              </div>

              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-xl">
                <h3 className="text-xl font-bold mb-4">Display Controls</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm mb-2">Mode</label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => setMode('rangoli')}
                        className={`py-2 rounded-lg font-semibold transition-all ${
                          mode === 'rangoli'
                            ? 'bg-yellow-400 text-purple-900'
                            : 'bg-white/20 text-white'
                        }`}
                      >
                        Rangoli
                      </button>
                      <button
                        onClick={() => setMode('goddess')}
                        className={`py-2 rounded-lg font-semibold transition-all ${
                          mode === 'goddess'
                            ? 'bg-yellow-400 text-purple-900'
                            : 'bg-white/20 text-white'
                        }`}
                      >
                        Goddess
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm mb-2">Auto Switch</label>
                    <button
                      onClick={() => setAutoSwitch(!autoSwitch)}
                      className={`w-full py-2 rounded-lg font-semibold transition-all ${
                        autoSwitch
                          ? 'bg-green-500 text-white'
                          : 'bg-white/20 text-white'
                      }`}
                    >
                      {autoSwitch ? 'ON' : 'OFF'}
                    </button>
                  </div>

                  {mode === 'rangoli' && (
                    <>
                      <div>
                        <label className="block text-sm mb-2">Pattern</label>
                        <select
                          value={pattern}
                          onChange={(e) => setPattern(e.target.value)}
                          className="w-full px-4 py-2 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
                        >
                          <option value="lotus">Lotus</option>
                          <option value="mandala">Mandala</option>
                          <option value="peacock">Peacock</option>
                          <option value="geometric">Geometric</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm mb-2">Animation Speed: {animationSpeed}x</label>
                        <input
                          type="range"
                          min="0.5"
                          max="3"
                          step="0.5"
                          value={animationSpeed}
                          onChange={(e) => setAnimationSpeed(parseFloat(e.target.value))}
                          className="w-full"
                        />
                      </div>
                    </>
                  )}

                  {mode === 'goddess' && (
                    <div>
                      <label className="block text-sm mb-2">Goddess</label>
                      <select
                        value={goddess}
                        onChange={(e) => setGoddess(e.target.value)}
                        className="w-full px-4 py-2 rounded-lg bg-white/20 border border-white/30 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
                      >
                        <option value="durga">Maa Durga</option>
                        <option value="lakshmi">Maa Lakshmi</option>
                        <option value="saraswati">Maa Saraswati</option>
                      </select>
                    </div>
                  )}

                  <button
                    onClick={() => {
                      if (mode === 'rangoli') {
                        const nextIndex = (patterns.indexOf(pattern) + 1) % patterns.length;
                        setPattern(patterns[nextIndex]);
                      } else {
                        const nextIndex = (goddesses.indexOf(goddess) + 1) % goddesses.length;
                        setGoddess(goddesses[nextIndex]);
                      }
                    }}
                    className="w-full bg-gradient-to-r from-purple-500 to-pink-500 py-2 rounded-lg font-semibold flex items-center justify-center gap-2 hover:from-purple-600 hover:to-pink-600 transition-all"
                  >
                    <RefreshCw className="w-5 h-5" />
                    Change Design
                  </button>
                </div>
              </div>

              {/* <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-xl">
                <h3 className="text-xl font-bold mb-3">Technology Stack</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                    <span>HTML5 Canvas API</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                    <span>CSS3 Animations</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                    <span>React JS with Hooks</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                    <span>JavaScript Algorithms</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                    <span>Computer Vision UI</span>
                  </div>
                </div>
              </div> */}
            </div>

            <div className="lg:col-span-3">
              <div className="bg-gradient-to-br from-orange-500/20 to-purple-500/20 backdrop-blur-md rounded-3xl p-8 border-4 border-yellow-400/50 shadow-2xl min-h-[700px] flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/5 via-transparent to-pink-400/5 animate-pulse" />
                
                {mode === 'rangoli' ? (
                  <div className="relative z-10">
                    <RangoliCanvas pattern={pattern} animationSpeed={animationSpeed} />
                    <p className="text-center mt-6 text-2xl font-semibold text-yellow-300 capitalize">
                      {pattern} Rangoli Pattern
                    </p>
                  </div>
                ) : (
                  <GoddessImage goddess={goddess} name={displayName} />
                )}

                <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
                  {mode === 'rangoli' ? '🎨 AI Generated Rangoli' : '🙏 Divine Blessing'}
                </div>
              </div>
            </div>
          </div>


        </div>
      </div>
    </div>
  );
};

export default App;