import { useState, useEffect, useRef, useCallback } from 'react';
import { Volume2, VolumeX, RotateCcw, Trophy, Mountain, Flower2 } from 'lucide-react';
import { QUIZ_QUESTIONS, ALTITUDE_STOPS, type QuizQuestion } from '../data/sapaData';
import { PlotIllustration, type PlotKind } from './FlowerIcons';
import { playCorrect, playWrong, playPetalPop, playMistHit, playVictory } from '../utils/sound';

type ActiveGame = 'quiz' | 'flowers';
type GameState = 'TITLE_MENU' | 'PLAYING' | 'GAME_OVER';

const QUIZ_STORAGE_KEY = 'sapa_quiz_best_v1';
const FLOWER_STORAGE_KEY = 'sapa_flower_best_v1';
const QUIZ_ROUND_COUNT = 8;
const FLOWER_ROUND_SECONDS = 30;

function readBest(key: string): number {
  try {
    const val = Number(localStorage.getItem(key) || '0');
    return Number.isFinite(val) ? val : 0;
  } catch {
    return 0;
  }
}

function saveBest(key: string, val: number) {
  try {
    localStorage.setItem(key, String(val));
  } catch {
    // Ignore storage errors
  }
}

function shuffleQuestions(): QuizQuestion[] {
  const copy = [...QUIZ_QUESTIONS];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, QUIZ_ROUND_COUNT);
}

interface ActiveSlot {
  slotIndex: number;
  kind: PlotKind;
  id: number;
}

interface FloatText {
  id: number;
  slotIndex: number;
  text: string;
  positive: boolean;
}

const FLOWER_META: Record<PlotKind, { label: string; points: number }> = {
  peach: { label: 'Hoa đào', points: 10 },
  verbena: { label: 'Hoa tím', points: 15 },
  rhodo: { label: 'Đỗ quyên', points: 20 },
  plum: { label: 'Hoa mận', points: 10 },
  golden: { label: 'Hoa vàng', points: 50 },
  mist: { label: 'Sương lạnh', points: -15 },
};

export function GamesSection() {
  const [activeGame, setActiveGame] = useState<ActiveGame>('quiz');
  const [soundOn, setSoundOn] = useState(true);

  // ---- Quiz game state ----
  const [quizState, setQuizState] = useState<GameState>('TITLE_MENU');
  const [quizDeck, setQuizDeck] = useState<QuizQuestion[]>([]);
  const [qIndex, setQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [quizStreak, setQuizStreak] = useState(0);
  const [quizBest, setQuizBest] = useState<number>(() => readBest(QUIZ_STORAGE_KEY));

  // ---- Flower catching game state ----
  const [flowerState, setFlowerState] = useState<GameState>('TITLE_MENU');
  const [flowerScore, setFlowerScore] = useState(0);
  const [flowerCombo, setFlowerCombo] = useState(0);
  const [pickedCount, setPickedCount] = useState(0);
  const [timeLeft, setTimeLeft] = useState(FLOWER_ROUND_SECONDS);
  const [activeSlot, setActiveSlot] = useState<ActiveSlot | null>(null);
  const [floats, setFloats] = useState<FloatText[]>([]);
  const [flowerBest, setFlowerBest] = useState<number>(() => readBest(FLOWER_STORAGE_KEY));

  const nextIdRef = useRef(1);
  const spawnTimerRef = useRef<number | null>(null);
  const countdownRef = useRef<number | null>(null);
  const soundRef = useRef(soundOn);
  const scoreRef = useRef(flowerScore);

  useEffect(() => {
    soundRef.current = soundOn;
  }, [soundOn]);

  useEffect(() => {
    scoreRef.current = flowerScore;
  }, [flowerScore]);

  const clearFlowerTimers = useCallback(() => {
    if (spawnTimerRef.current !== null) {
      window.clearTimeout(spawnTimerRef.current);
      spawnTimerRef.current = null;
    }
    if (countdownRef.current !== null) {
      window.clearInterval(countdownRef.current);
      countdownRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearFlowerTimers();
  }, [clearFlowerTimers]);

  // Stop active flower round if user switches tab away
  const handleSwitchGame = (target: ActiveGame) => {
    if (target !== activeGame && flowerState === 'PLAYING') {
      clearFlowerTimers();
      setActiveSlot(null);
      setFlowerState('TITLE_MENU');
    }
    setActiveGame(target);
  };

  // ---- Quiz handlers ----
  const startQuiz = () => {
    setQuizDeck(shuffleQuestions());
    setQIndex(0);
    setSelectedOption(null);
    setQuizScore(0);
    setCorrectCount(0);
    setQuizStreak(0);
    setQuizState('PLAYING');
  };

  const handleSelectOption = (idx: number) => {
    if (selectedOption !== null) return;
    const currentQ = quizDeck[qIndex];
    setSelectedOption(idx);
    if (idx === currentQ.correctIndex) {
      const nextStreak = quizStreak + 1;
      const earned = 100 + (nextStreak - 1) * 25;
      setQuizStreak(nextStreak);
      setCorrectCount((c) => c + 1);
      setQuizScore((s) => s + earned);
      if (soundRef.current) playCorrect();
    } else {
      setQuizStreak(0);
      if (soundRef.current) playWrong();
    }
  };

  const handleNextQuestion = () => {
    if (qIndex + 1 >= quizDeck.length) {
      setQuizState('GAME_OVER');
      if (soundRef.current) playVictory();
      if (quizScore > quizBest) {
        setQuizBest(quizScore);
        saveBest(QUIZ_STORAGE_KEY, quizScore);
      }
    } else {
      setQIndex((i) => i + 1);
      setSelectedOption(null);
    }
  };

  const currentAltitude = Math.round(
    1500 + (correctCount / QUIZ_ROUND_COUNT) * (3143 - 1500)
  );
  const progressPercent = Math.min(100, (correctCount / QUIZ_ROUND_COUNT) * 100);
  const reachedStop = [...ALTITUDE_STOPS].reverse().find((s) => currentAltitude >= s.meters) ?? ALTITUDE_STOPS[0];

  // ---- Flower game handlers ----
  const scheduleNextSpawn = useCallback(
    (delayOverride?: number) => {
      if (spawnTimerRef.current !== null) {
        window.clearTimeout(spawnTimerRef.current);
      }
      const delay = delayOverride ?? 900 + Math.random() * 420;
      spawnTimerRef.current = window.setTimeout(() => {
        const slotIndex = Math.floor(Math.random() * 9);
        const roll = Math.random();
        let kind: PlotKind = 'peach';
        if (roll < 0.14) kind = 'mist';
        else if (roll < 0.25) kind = 'golden';
        else if (roll < 0.44) kind = 'verbena';
        else if (roll < 0.63) kind = 'rhodo';
        else if (roll < 0.81) kind = 'plum';

        const id = nextIdRef.current++;
        setActiveSlot({ slotIndex, kind, id });
        // Auto hide and spawn next
        scheduleNextSpawn(kind === 'golden' ? 880 : 1150);
      }, delay);
    },
    []
  );

  const startFlowerGame = () => {
    clearFlowerTimers();
    setFlowerScore(0);
    setFlowerCombo(0);
    setPickedCount(0);
    setTimeLeft(FLOWER_ROUND_SECONDS);
    setFloats([]);
    setActiveSlot(null);
    setFlowerState('PLAYING');

    scheduleNextSpawn(350);

    countdownRef.current = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearFlowerTimers();
          setActiveSlot(null);
          setFlowerState('GAME_OVER');
          if (soundRef.current) playVictory();
          const finalScore = scoreRef.current;
          setFlowerBest((best) => {
            if (finalScore > best) {
              saveBest(FLOWER_STORAGE_KEY, finalScore);
              return finalScore;
            }
            return best;
          });
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const addFloat = (slotIndex: number, text: string, positive: boolean) => {
    const id = nextIdRef.current++;
    setFloats((prev) => [...prev.slice(-5), { id, slotIndex, text, positive }]);
    window.setTimeout(() => {
      setFloats((prev) => prev.filter((item) => item.id !== id));
    }, 680);
  };

  const handleTapPlot = (slotIndex: number) => {
    if (flowerState !== 'PLAYING' || !activeSlot || activeSlot.slotIndex !== slotIndex) {
      return;
    }

    const { kind } = activeSlot;
    setActiveSlot(null);

    if (kind === 'mist') {
      setFlowerCombo(0);
      setFlowerScore((s) => Math.max(0, s - 15));
      addFloat(slotIndex, '−15', false);
      if (soundRef.current) playMistHit();
    } else {
      const nextCombo = flowerCombo + 1;
      const bonus = nextCombo >= 3 ? Math.min(20, (nextCombo - 2) * 5) : 0;
      const earned = FLOWER_META[kind].points + bonus;
      setFlowerCombo(nextCombo);
      setPickedCount((p) => p + 1);
      setFlowerScore((s) => s + earned);
      addFloat(slotIndex, `+${earned}`, true);
      if (soundRef.current) playPetalPop(kind === 'golden');
    }

    scheduleNextSpawn(260);
  };

  const currentQuestion = quizDeck[qIndex];

  return (
    <section id="tro-choi" className="py-20 sm:py-28 bg-surface border-y border-line">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Header & Game Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-rhodo mb-2">Góc giải trí vùng cao</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink tracking-tight leading-tight">
              Chơi vui cùng Sa Pa trước giờ lên đường
            </h2>
            <p className="mt-3 text-base text-muted leading-relaxed">
              Hai trò chơi nhẹ nhàng giúp bạn vừa thư giãn vừa ghi nhớ thêm nhiều điều thú vị về đỉnh Fansipan, các mùa hoa và văn hóa bản địa. Kỷ lục cao nhất được lưu ngay trên trình duyệt.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start lg:self-end">
            <div
              role="tablist"
              aria-label="Chọn trò chơi"
              className="flex items-center gap-1 p-1 bg-stone-wash rounded-lg"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeGame === 'quiz'}
                onClick={() => handleSwitchGame('quiz')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-pine ${
                  activeGame === 'quiz' ? 'bg-surface text-ink shadow-xs' : 'text-muted hover:text-ink'
                }`}
              >
                <Mountain className="w-4 h-4" />
                Leo núi tri thức
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeGame === 'flowers'}
                onClick={() => handleSwitchGame('flowers')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-pine ${
                  activeGame === 'flowers' ? 'bg-surface text-ink shadow-xs' : 'text-muted hover:text-ink'
                }`}
              >
                <Flower2 className="w-4 h-4" />
                Hái hoa đồi cao
              </button>
            </div>
            <button
              type="button"
              onClick={() => setSoundOn((prev) => !prev)}
              aria-label={soundOn ? 'Tắt âm thanh trò chơi' : 'Bật âm thanh trò chơi'}
              title={soundOn ? 'Tắt âm thanh' : 'Bật âm thanh'}
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-stone-wash text-ink hover:bg-line/20 transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-pine"
            >
              {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Game Arena Container */}
        <div className="bg-mist border border-line rounded-xl p-6 sm:p-10">
          {activeGame === 'quiz' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left: Altitude Climb Graphic */}
              <div className="lg:col-span-4 space-y-5">
                <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-line">
                  <div>
                    <p className="text-xs text-muted mb-1">Độ cao hiện tại</p>
                    <p className="font-mono tabular-nums text-3xl font-semibold text-pine">
                      {quizState === 'TITLE_MENU' ? '1.500m' : `${currentAltitude.toLocaleString('vi-VN')}m`}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted mb-1">Kỷ lục</p>
                    <p className="font-mono tabular-nums text-lg font-medium text-ink">
                      {quizBest.toLocaleString('vi-VN')}đ
                    </p>
                  </div>
                </div>

                {/* Mountain Elevation SVG */}
                <div className="rounded-lg bg-surface border border-line p-4">
                  <svg viewBox="0 0 280 150" className="w-full h-auto" aria-label="Biểu đồ độ cao leo đỉnh Fansipan">
                    <path
                      d="M0 135 L52 108 L98 118 L152 72 L202 84 L244 26 L280 62 L280 150 L0 150 Z"
                      fill="#e3eae6"
                    />
                    <path
                      d="M0 135 L52 108 L98 118 L152 72 L202 84 L244 26"
                      fill="none"
                      stroke="#9eb2a9"
                      strokeWidth="2"
                      strokeDasharray="4 4"
                    />
                    <path
                      d="M0 135 L52 108 L98 118 L152 72 L202 84 L244 26"
                      fill="none"
                      stroke="#1b4336"
                      strokeWidth="3"
                      strokeLinecap="round"
                      pathLength="100"
                      strokeDasharray={`${quizState === 'TITLE_MENU' ? 0 : progressPercent} 100`}
                    />
                    {/* Summit Flag */}
                    <line x1="244" y1="26" x2="244" y2="9" stroke="#14201c" strokeWidth="2" />
                    <polygon points="244,9 262,15 244,20" fill="#a93245" />
                    <text x="12" y="146" fontSize="10" fill="#4b5c56" fontFamily="JetBrains Mono, monospace">
                      1.500m
                    </text>
                    <text x="206" y="146" fontSize="10" fill="#1b4336" fontFamily="JetBrains Mono, monospace">
                      3.143m
                    </text>
                  </svg>
                  <p className="mt-2 text-xs text-muted">
                    Vị trí: <strong className="font-medium text-ink">{quizState === 'TITLE_MENU' ? 'Thị xã Sa Pa' : reachedStop.label}</strong>
                  </p>
                </div>

                {quizState === 'PLAYING' && (
                  <div className="flex items-center justify-between text-sm text-muted tabular-nums">
                    <span>Điểm: <strong className="font-mono text-ink">{quizScore}</strong></span>
                    <span>Chuỗi đúng: <strong className="font-mono text-pine">{quizStreak}</strong></span>
                  </div>
                )}
              </div>

              {/* Right: Quiz Interactive Area */}
              <div className="lg:col-span-8">
                {quizState === 'TITLE_MENU' && (
                  <div className="py-4 sm:py-6 space-y-5">
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
                      Leo núi tri thức: Chinh phục Fansipan
                    </h3>
                    <p className="text-base text-muted leading-relaxed max-w-xl">
                      Trả lời 8 câu hỏi trắc nghiệm thú vị về Nóc nhà Đông Dương, các mùa hoa Sa Pa, lịch sử Mường Hoa và ẩm thực vùng cao. Mỗi câu trả lời đúng sẽ đưa bạn leo cao hơn về phía cột mốc 3.143m. Chuỗi trả lời đúng liên tiếp được cộng thêm điểm thưởng!
                    </p>
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={startQuiz}
                        className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-pine hover:bg-pine-hover text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
                      >
                        Bắt đầu hành trình
                      </button>
                    </div>
                  </div>
                )}

                {quizState === 'PLAYING' && currentQuestion && (
                  <div key={currentQuestion.id} className="space-y-6 animate-soft-fade">
                    <div className="flex items-center justify-between text-xs sm:text-sm text-muted tabular-nums">
                      <span>Câu hỏi {qIndex + 1} / {quizDeck.length}</span>
                      <span className="font-mono">
                        {Math.round(((qIndex + (selectedOption !== null ? 1 : 0)) / quizDeck.length) * 100)}% hoàn thành
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-ink leading-snug">
                      {currentQuestion.question}
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {currentQuestion.options.map((opt, idx) => {
                        const isPicked = selectedOption === idx;
                        const isCorrect = idx === currentQuestion.correctIndex;
                        const revealed = selectedOption !== null;

                        let styleClass =
                          'bg-surface border-line text-ink hover:border-pine/50 hover:bg-stone-wash/60';
                        let prefix = String.fromCharCode(65 + idx);

                        if (revealed) {
                          if (isCorrect) {
                            styleClass = 'bg-[#e6f2ec] border-pine text-[#123026]';
                            prefix = '✓';
                          } else if (isPicked && !isCorrect) {
                            styleClass = 'bg-rhodo-soft border-rhodo text-[#781f2f]';
                            prefix = '✗';
                          } else {
                            styleClass = 'bg-surface/60 border-line text-muted opacity-70';
                          }
                        }

                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => handleSelectOption(idx)}
                            disabled={revealed}
                            className={`text-left px-4 py-3.5 rounded-lg border transition-colors duration-150 flex items-start gap-3 min-h-[52px] focus-visible:outline-2 focus-visible:outline-pine ${
                              revealed ? 'cursor-default' : 'cursor-pointer'
                            } ${styleClass}`}
                          >
                            <span className="font-mono text-sm font-semibold shrink-0 w-5">{prefix}</span>
                            <span className="text-sm sm:text-[15px] font-medium leading-snug">{opt}</span>
                          </button>
                        );
                      })}
                    </div>

                    {selectedOption !== null && (
                      <div className="pt-4 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-soft-fade">
                        <p className="text-sm text-ink/90 leading-relaxed max-w-xl">
                          <strong className={`font-semibold ${selectedOption === currentQuestion.correctIndex ? 'text-pine' : 'text-rhodo'}`}>
                            {selectedOption === currentQuestion.correctIndex ? 'Chính xác! ' : 'Chưa đúng rồi! '}
                          </strong>
                          {currentQuestion.fact}
                        </p>
                        <button
                          type="button"
                          onClick={handleNextQuestion}
                          className="px-5 py-2.5 rounded-lg bg-pine hover:bg-pine-hover text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {qIndex + 1 >= quizDeck.length ? 'Xem kết quả' : 'Câu tiếp theo'}
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {quizState === 'GAME_OVER' && (
                  <div className="py-4 space-y-5 animate-soft-fade">
                    <div className="inline-flex items-center gap-2 text-sm font-medium text-pine">
                      <Trophy className="w-4 h-4" />
                      Hoàn thành chuyến leo núi
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
                      {correctCount === QUIZ_ROUND_COUNT
                        ? 'Tuyệt vời! Bạn đã chạm đỉnh Fansipan 3.143m'
                        : correctCount >= 5
                          ? `Rất ấn tượng! Bạn dừng chân ở ${currentAltitude.toLocaleString('vi-VN')}m`
                          : `Chuyến đi thú vị! Bạn đã lên tới ${currentAltitude.toLocaleString('vi-VN')}m`}
                    </h3>
                    <div className="flex flex-wrap gap-x-8 gap-y-3 py-4 border-y border-line tabular-nums">
                      <div>
                        <span className="text-xs text-muted block">Tổng điểm</span>
                        <span className="font-mono text-2xl font-semibold text-ink">{quizScore}</span>
                      </div>
                      <div>
                        <span className="text-xs text-muted block">Câu trả lời đúng</span>
                        <span className="font-mono text-2xl font-semibold text-pine">
                          {correctCount} / {QUIZ_ROUND_COUNT}
                        </span>
                      </div>
                      <div>
                        <span className="text-xs text-muted block">Kỷ lục cao nhất</span>
                        <span className="font-mono text-2xl font-semibold text-ink">{quizBest}</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={startQuiz}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-pine hover:bg-pine-hover text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <RotateCcw className="w-4 h-4" />
                        Chơi lại
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSwitchGame('flowers')}
                        className="px-5 py-3 rounded-lg bg-stone-wash hover:bg-line/20 text-ink text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Thử trò Hái hoa đồi cao
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* Flower Picking Game */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left: Rules & Score Legend */}
              <div className="lg:col-span-4 space-y-5">
                <div className="grid grid-cols-2 gap-4 pb-4 border-b border-line tabular-nums">
                  <div>
                    <p className="text-xs text-muted mb-1">Điểm số</p>
                    <p className="font-mono text-3xl font-semibold text-pine">{flowerScore}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted mb-1">Thời gian</p>
                    <p className={`font-mono text-3xl font-semibold ${timeLeft <= 7 && flowerState === 'PLAYING' ? 'text-rhodo' : 'text-ink'}`}>
                      {timeLeft}s
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm text-muted tabular-nums">
                  <span>Chuỗi combo: <strong className="font-mono text-pine">{flowerCombo}</strong></span>
                  <span>Kỷ lục: <strong className="font-mono text-ink">{flowerBest}đ</strong></span>
                </div>

                <div className="space-y-2.5 pt-4 border-t border-line text-sm">
                  <p className="font-semibold text-ink">Bảng điểm loài hoa</p>
                  <div className="flex justify-between text-muted">
                    <span>Hoa đào / Hoa mận</span>
                    <span className="font-mono tabular-nums text-ink">+10đ</span>
                  </div>
                  <div className="flex justify-between text-muted">
                    <span>Hoa tím mã tiên thảo</span>
                    <span className="font-mono tabular-nums text-ink">+15đ</span>
                  </div>
                  <div className="flex justify-between text-muted">
                    <span>Hoa đỗ quyên đỏ</span>
                    <span className="font-mono tabular-nums text-ink">+20đ</span>
                  </div>
                  <div className="flex justify-between text-muted">
                    <span>Hoa vàng quý hiếm</span>
                    <span className="font-mono tabular-nums text-pine font-semibold">+50đ</span>
                  </div>
                  <div className="flex justify-between text-muted">
                    <span>Đám mây sương lạnh (Tránh!)</span>
                    <span className="font-mono tabular-nums text-rhodo font-semibold">−15đ</span>
                  </div>
                </div>
              </div>

              {/* Right: 3x3 Mountain Garden Grid */}
              <div className="lg:col-span-8">
                {flowerState === 'TITLE_MENU' && (
                  <div className="py-4 sm:py-6 space-y-5">
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
                      Hái hoa đồi cao: 30 giây rộn ràng
                    </h3>
                    <p className="text-base text-muted leading-relaxed max-w-xl">
                      Chạm thật nhanh vào những bông hoa Sa Pa đang bung nở trên 9 luống vườn đá để thu thập điểm số và tích chuỗi combo. Hãy nhanh tay đón lấy bông hoa vàng quý (+50đ) và đừng chạm nhầm vào đám mây sương lạnh nhé!
                    </p>
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={startFlowerGame}
                        className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-rhodo hover:bg-[#8f2637] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rhodo"
                      >
                        Bắt đầu hái hoa
                      </button>
                    </div>
                  </div>
                )}

                {flowerState === 'PLAYING' && (
                  <div>
                    <div className="grid grid-cols-3 gap-3 sm:gap-4 max-w-[460px] mx-auto">
                      {Array.from({ length: 9 }).map((_, idx) => {
                        const isOccupied = activeSlot?.slotIndex === idx;
                        const slotFloats = floats.filter((f) => f.slotIndex === idx);
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => handleTapPlot(idx)}
                            aria-label={isOccupied ? `Chạm ${FLOWER_META[activeSlot.kind].label}` : 'Luống đất trống'}
                            className={`relative aspect-square rounded-xl border transition-all duration-150 flex flex-col items-center justify-center select-none focus-visible:outline-2 focus-visible:outline-pine ${
                              isOccupied
                                ? activeSlot.kind === 'mist'
                                  ? 'bg-[#e3eaec] border-[#788e96] cursor-pointer active:scale-95'
                                  : 'bg-surface border-pine/30 hover:border-pine cursor-pointer active:scale-95'
                                : 'bg-[#e7ece7] border-line/70 cursor-default'
                            }`}
                          >
                            {isOccupied ? (
                              <div key={activeSlot.id} className="animate-bloom-pop flex flex-col items-center gap-1">
                                <PlotIllustration kind={activeSlot.kind} />
                                <span className={`text-[11px] font-medium leading-none ${activeSlot.kind === 'mist' ? 'text-[#465861]' : 'text-ink/85'}`}>
                                  {FLOWER_META[activeSlot.kind].label}
                                </span>
                              </div>
                            ) : (
                              <div className="w-10 h-2 rounded-full bg-[#ced7d0]" aria-hidden="true" />
                            )}

                            {slotFloats.map((f) => (
                              <span
                                key={f.id}
                                className={`pointer-events-none absolute top-2 left-1/2 font-mono text-sm font-bold animate-float-score ${
                                  f.positive ? 'text-pine' : 'text-rhodo'
                                }`}
                              >
                                {f.text}
                              </span>
                            ))}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {flowerState === 'GAME_OVER' && (
                  <div className="py-4 space-y-5 animate-soft-fade">
                    <div className="inline-flex items-center gap-2 text-sm font-medium text-rhodo">
                      <Trophy className="w-4 h-4" />
                      Hết giờ! Giỏ hoa đầy ắp rồi
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
                      Bạn đã thu được {flowerScore} điểm từ {pickedCount} bông hoa
                    </h3>
                    <div className="flex flex-wrap gap-x-8 gap-y-3 py-4 border-y border-line tabular-nums">
                      <div>
                        <span className="text-xs text-muted block">Điểm lượt này</span>
                        <span className="font-mono text-2xl font-semibold text-pine">{flowerScore}</span>
                      </div>
                      <div>
                        <span className="text-xs text-muted block">Số hoa hái được</span>
                        <span className="font-mono text-2xl font-semibold text-ink">{pickedCount}</span>
                      </div>
                      <div>
                        <span className="text-xs text-muted block">Kỷ lục cao nhất</span>
                        <span className="font-mono text-2xl font-semibold text-ink">{flowerBest}</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={startFlowerGame}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-rhodo hover:bg-[#8f2637] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <RotateCcw className="w-4 h-4" />
                        Chơi lại
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSwitchGame('quiz')}
                        className="px-5 py-3 rounded-lg bg-stone-wash hover:bg-line/20 text-ink text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Chuyển sang Leo núi tri thức
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
