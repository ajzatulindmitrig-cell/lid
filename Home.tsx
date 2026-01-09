import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Diamond, Shield, Heart, Zap, BookOpen, Rocket, HelpCircle, Star, Volume2, VolumeX } from 'lucide-react';

/**
 * Briefbusiness Premium Presentation
 * Design: Luxury Minimalism with Ethereal Motion
 * - Playfair Display for elegant titles
 * - Generous whitespace and breathing room
 * - Scroll-triggered animations with ease-out timing
 * - Gold accent lines and subtle particle effects
 * - Asymmetric layouts with organic curves
 */

interface ScrollAnimationElement {
  element: HTMLElement;
  startY: number;
  endY: number;
}

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [animatedElements, setAnimatedElements] = useState<ScrollAnimationElement[]>([]);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Handle scroll animations
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);

      // Animate elements as they come into view
      animatedElements.forEach(({ element, startY, endY }) => {
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;
        const windowHeight = window.innerHeight;

        if (elementBottom > 0 && elementTop < windowHeight) {
          const progress = Math.max(0, Math.min(1, (windowHeight - elementTop) / (windowHeight + element.clientHeight)));
          
          if (progress > 0.1) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [animatedElements]);

  // Setup animated elements
  useEffect(() => {
    if (!containerRef.current) return;

    const elements = containerRef.current.querySelectorAll('[data-animate]');
    const animatedItems: ScrollAnimationElement[] = [];

    elements.forEach((el) => {
      const htmlEl = el as HTMLElement;
      htmlEl.style.opacity = '0';
      htmlEl.style.transform = 'translateY(30px)';
      htmlEl.style.transition = 'opacity 0.8s cubic-bezier(0.34, 1.56, 0.64, 1), transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)';

      animatedItems.push({
        element: htmlEl,
        startY: htmlEl.offsetTop,
        endY: htmlEl.offsetTop + htmlEl.clientHeight,
      });
    });

    setAnimatedElements(animatedItems);
  }, []);

  // Handle audio playback
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isAudioPlaying) {
      audio.play().catch(() => {
        // Auto-play might be blocked by browser
        setIsAudioPlaying(false);
      });
    } else {
      audio.pause();
    }
  }, [isAudioPlaying]);

  const toggleAudio = () => {
    setIsAudioPlaying(!isAudioPlaying);
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-gradient-to-b from-[#f8f6f3] to-[#faf9f7]">
      {/* Slide 1: Welcome */}
      <section className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden">
        {/* Background particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-br from-[#d4a574] to-transparent rounded-full opacity-20 blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-10 w-40 h-40 bg-gradient-to-tl from-[#a8b8a8] to-transparent rounded-full opacity-15 blur-3xl" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="relative z-10 max-w-2xl text-center" data-animate>
          <div className="mb-8 inline-block">
            <Diamond className="w-16 h-16 text-[#d4a574] animate-pulse-gold" />
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-[#1a1a1a] mb-6 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
            Добро пожаловать!
          </h1>
          
          <p className="text-xl md:text-2xl text-[#8b7355] mb-8 leading-relaxed font-light">
            Это канал <span className="text-[#d4a574] font-semibold">@briefbiz_elena</span> — путь к неприлично богатой, осознанной жизни.
          </p>

          <p className="text-lg md:text-xl text-[#1a1a1a] mb-12 font-light">
            Меня зовут <span className="font-semibold">Елена Айзатулина</span>.
          </p>

          <div className="bg-white/60 backdrop-blur-sm rounded-lg p-8 mb-12 border border-[#e8e5e0]">
            <p className="text-lg text-[#1a1a1a] mb-6 font-light">Сегодня ты узнаешь:</p>
            <ul className="space-y-4 text-left max-w-sm mx-auto">
              <li className="flex items-start gap-3">
                <span className="text-[#d4a574] font-bold text-xl mt-1">•</span>
                <span className="text-[#1a1a1a] text-lg">Что такое Брэйфбизнес?</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#d4a574] font-bold text-xl mt-1">•</span>
                <span className="text-[#1a1a1a] text-lg">Почему это не пирамида?</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#d4a574] font-bold text-xl mt-1">•</span>
                <span className="text-[#1a1a1a] text-lg">Как начать свой путь?</span>
              </li>
            </ul>
          </div>

          <p className="text-2xl md:text-3xl text-[#d4a574] font-light mb-8">
            Готов(а)? Поехали! <Star className="inline w-8 h-8 ml-2" />
          </p>

          <div className="flex justify-center animate-bounce">
            <ChevronDown className="w-8 h-8 text-[#d4a574]" />
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="h-px gold-line mx-8"></div>

      {/* Slide 2: What is Briefbusiness */}
      <section className="relative min-h-screen flex items-center px-4 py-20">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img 
            src="/images/image1_path_to_rich_life.png" 
            alt="Path to wealth" 
            className="absolute right-0 top-1/2 transform -translate-y-1/2 w-1/2 h-auto opacity-30 object-cover"
          />
        </div>

        <div className="relative z-10 max-w-2xl" data-animate>
          <h2 className="text-5xl md:text-6xl font-bold text-[#1a1a1a] mb-12" style={{ fontFamily: "'Playfair Display', serif" }}>
            Что такое Брэйфбизнес?
          </h2>

          <div className="space-y-8">
            <div className="border-l-4 border-[#d4a574] pl-6">
              <p className="text-xl text-[#1a1a1a] font-light leading-relaxed">
                <span className="text-2xl text-[#d4a574] font-bold">🔹</span> Брэйфбизнес — это <span className="font-semibold">не просто бизнес</span>.
              </p>
              <p className="text-lg text-[#8b7355] font-light mt-2">
                Это новый принцип ведения бизнеса, основанный на благотворительности и всестороннем развитии.
              </p>
            </div>

            <div className="border-l-4 border-[#a8b8a8] pl-6">
              <p className="text-xl text-[#1a1a1a] font-light leading-relaxed">
                <span className="text-2xl text-[#a8b8a8] font-bold">🔹</span> Основа: Принцип <span className="font-semibold">"шеста"</span>
              </p>
              <p className="text-lg text-[#8b7355] font-light mt-2">
                Один человек помогает тысячам — и сам поднимается выше.
              </p>
            </div>

            <div className="border-l-4 border-[#d4a574] pl-6">
              <p className="text-xl text-[#1a1a1a] font-light">
                <span className="text-2xl text-[#d4a574] font-bold">🔹</span> Рождение системы: <span className="font-semibold">9 марта 1999 года</span>
              </p>
            </div>

            <div className="border-l-4 border-[#a8b8a8] pl-6">
              <p className="text-xl text-[#1a1a1a] font-light">
                <span className="text-2xl text-[#a8b8a8] font-bold">🔹</span> Занял <span className="font-semibold">1 место на международном конкурсе</span> лучших изобретений в сфере бизнеса
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="h-px gold-line mx-8"></div>

      {/* Slide 3: Why Not a Pyramid */}
      <section className="relative min-h-screen flex items-center px-4 py-20">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img 
            src="/images/image3_intellectual_property.png" 
            alt="Intellectual property" 
            className="absolute left-0 top-1/2 transform -translate-y-1/2 w-1/2 h-auto opacity-30 object-cover"
          />
        </div>

        <div className="relative z-10 max-w-2xl ml-auto" data-animate>
          <h2 className="text-5xl md:text-6xl font-bold text-[#1a1a1a] mb-12" style={{ fontFamily: "'Playfair Display', serif" }}>
            Почему это НЕ пирамида?
          </h2>

          <div className="space-y-6 mb-12">
            <div className="bg-red-50/50 border-l-4 border-[#c85a17] pl-6 py-4 rounded-r">
              <p className="text-xl text-[#1a1a1a] font-light">
                <span className="text-2xl font-bold">❌</span> Не пирамида. Не MLM. Не мошенничество.
              </p>
            </div>

            <div className="bg-green-50/50 border-l-4 border-[#a8b8a8] pl-6 py-4 rounded-r">
              <p className="text-xl text-[#1a1a1a] font-light">
                <span className="text-2xl font-bold">✅</span> Это <span className="font-semibold">изобретение</span>.
              </p>
            </div>
          </div>

          <div className="bg-white/60 backdrop-blur-sm rounded-lg p-8 border border-[#e8e5e0]">
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Shield className="w-6 h-6 text-[#d4a574] mt-1 flex-shrink-0" />
                <span className="text-lg text-[#1a1a1a] font-light">Защищено авторским правом (не патентом)</span>
              </li>
              <li className="flex items-start gap-3">
                <Star className="w-6 h-6 text-[#d4a574] mt-1 flex-shrink-0" />
                <span className="text-lg text-[#1a1a1a] font-light">Не имеет аналогов в мире</span>
              </li>
              <li className="flex items-start gap-3">
                <Zap className="w-6 h-6 text-[#d4a574] mt-1 flex-shrink-0" />
                <span className="text-lg text-[#1a1a1a] font-light">Работает с 1999 года</span>
              </li>
              <li className="flex items-start gap-3">
                <Diamond className="w-6 h-6 text-[#d4a574] mt-1 flex-shrink-0" />
                <span className="text-lg text-[#1a1a1a] font-light">Нет конкуренции — каждый развивается в своей нише</span>
              </li>
            </ul>
          </div>

          <p className="text-lg text-[#8b7355] mt-8 font-light italic">
            Это единственный в мире бизнес, охраняемый законом как интеллектуальная собственность.
          </p>
        </div>
      </section>

      <div className="h-px gold-line mx-8"></div>

      {/* Slide 4: System Goal */}
      <section className="relative min-h-screen flex items-center px-4 py-20">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img 
            src="/images/image4_charity_goal.png" 
            alt="Charity goal" 
            className="absolute right-0 top-1/2 transform -translate-y-1/2 w-1/2 h-auto opacity-30 object-cover"
          />
        </div>

        <div className="relative z-10 max-w-2xl" data-animate>
          <h2 className="text-5xl md:text-6xl font-bold text-[#1a1a1a] mb-12" style={{ fontFamily: "'Playfair Display', serif" }}>
            Цель системы
          </h2>

          <div className="flex items-center gap-4 mb-12">
            <Heart className="w-12 h-12 text-[#d4a574] flex-shrink-0" />
            <h3 className="text-3xl text-[#1a1a1a] font-light">Помощь детям-сиротам и инвалидам</h3>
          </div>

          <div className="bg-gradient-to-br from-[#d4a574]/10 to-[#a8b8a8]/10 rounded-lg p-8 border border-[#d4a574]/30 mb-8">
            <p className="text-lg text-[#8b7355] font-light mb-4">Система направлена на помощь на сумму:</p>
            <p className="text-4xl md:text-5xl font-bold text-[#d4a574] mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              МИНИМУМ 1 млрд 48 млн 576 тыс. евро
            </p>
            <p className="text-xl text-[#1a1a1a] font-light">за один цикл</p>
          </div>

          <div className="space-y-4">
            <p className="text-lg text-[#1a1a1a] font-light">
              <span className="font-semibold">Это не обещание.</span>
            </p>
            <p className="text-lg text-[#1a1a1a] font-light">
              <span className="font-semibold">Это программа, встроенная в систему.</span>
            </p>
            <p className="text-2xl text-[#d4a574] font-light mt-8">
              Ты помогаешь — и сам становишься богаче.
            </p>
          </div>
        </div>
      </section>

      <div className="h-px gold-line mx-8"></div>

      {/* Slide 5: Income System */}
      <section className="relative min-h-screen flex items-center px-4 py-20">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img 
            src="/images/image2_shaft_principle.png" 
            alt="Shaft principle" 
            className="absolute left-0 top-1/2 transform -translate-y-1/2 w-1/2 h-auto opacity-30 object-cover"
          />
        </div>

        <div className="relative z-10 max-w-2xl ml-auto" data-animate>
          <h2 className="text-5xl md:text-6xl font-bold text-[#1a1a1a] mb-12" style={{ fontFamily: "'Playfair Display', serif" }}>
            Доход: как он работает?
          </h2>

          <div className="bg-white/60 backdrop-blur-sm rounded-lg p-8 border border-[#e8e5e0] mb-8">
            <p className="text-2xl text-[#d4a574] font-light mb-6">💰 Самые высокодоходные системы выплат</p>
            <p className="text-3xl font-bold text-[#1a1a1a] mb-8">Доход с каждого уровня — до 100%</p>
          </div>

          <div className="space-y-6">
            <div className="border-l-4 border-[#d4a574] pl-6">
              <p className="text-xl text-[#1a1a1a] font-light">
                <span className="font-semibold">«Спираль» выплат</span> — интеллектуальная собственность
              </p>
            </div>
            <div className="border-l-4 border-[#a8b8a8] pl-6">
              <p className="text-xl text-[#1a1a1a] font-light">
                <span className="font-semibold">Отсутствие конкуренции</span>
              </p>
            </div>
            <div className="border-l-4 border-[#d4a574] pl-6">
              <p className="text-xl text-[#1a1a1a] font-light">
                <span className="font-semibold">Доход = помощь + развитие</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="h-px gold-line mx-8"></div>

      {/* Slide 6: System Projects */}
      <section className="relative min-h-screen flex items-center px-4 py-20">
        <div className="relative z-10 max-w-4xl mx-auto" data-animate>
          <h2 className="text-5xl md:text-6xl font-bold text-[#1a1a1a] mb-12 text-center" style={{ fontFamily: "'Playfair Display', serif" }}>
            Проекты системы
          </h2>

          <p className="text-2xl text-[#8b7355] text-center mb-12 font-light">🛠 Что входит в экосистему?</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: 'TeESeT', desc: 'Бесплатное обучение IT' },
              { title: 'ЭлитСофт', desc: 'Софт для оздоровления и обучения' },
              { title: 'МЭЦ «Парапсихология как наука»', desc: 'Аудио/видео программы' },
              { title: 'Почтовый сервис', desc: 'Профессиональная почта для лидеров' },
              { title: 'Объединение «Потребитель»', desc: 'Охрана здоровья' },
              { title: 'Проект «Единство»', desc: 'Объединение участников' },
            ].map((project, idx) => (
              <div 
                key={idx}
                className="bg-white/60 backdrop-blur-sm rounded-lg p-6 border border-[#e8e5e0] hover:border-[#d4a574] transition-colors duration-300"
              >
                <h3 className="text-xl font-semibold text-[#d4a574] mb-2">{project.title}</h3>
                <p className="text-lg text-[#8b7355] font-light">{project.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="h-px gold-line mx-8"></div>

      {/* Slide 7: Free Education */}
      <section className="relative min-h-screen flex items-center px-4 py-20">
        <div className="relative z-10 max-w-2xl" data-animate>
          <h2 className="text-5xl md:text-6xl font-bold text-[#1a1a1a] mb-12" style={{ fontFamily: "'Playfair Display', serif" }}>
            Бесплатное обучение
          </h2>

          <p className="text-2xl text-[#8b7355] mb-12 font-light">📚 Ты учишься бесплатно — и становишься богаче</p>

          <div className="bg-gradient-to-br from-[#d4a574]/10 to-[#a8b8a8]/10 rounded-lg p-8 border border-[#d4a574]/30 mb-8">
            <p className="text-lg text-[#8b7355] font-light mb-6">Через проект «ЭлитСофт» ты получаешь:</p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <BookOpen className="w-6 h-6 text-[#d4a574] mt-1 flex-shrink-0" />
                <span className="text-lg text-[#1a1a1a] font-light">Обучение Брэйфбизнесу</span>
              </li>
              <li className="flex items-start gap-3">
                <Star className="w-6 h-6 text-[#d4a574] mt-1 flex-shrink-0" />
                <span className="text-lg text-[#1a1a1a] font-light">Эксклюзивный софт для исцеления и омоложения</span>
              </li>
              <li className="flex items-start gap-3">
                <Zap className="w-6 h-6 text-[#d4a574] mt-1 flex-shrink-0" />
                <span className="text-lg text-[#1a1a1a] font-light">Инструменты для создания сайтов и интернет-магазинов</span>
              </li>
            </ul>
          </div>

          <p className="text-xl text-[#1a1a1a] font-light mb-6">И всё это — <span className="font-semibold">абсолютно бесплатно</span>.</p>

          <div className="bg-white/60 backdrop-blur-sm rounded-lg p-6 border border-[#e8e5e0]">
            <p className="text-lg text-[#8b7355] font-light mb-2">Скачай "Джентльменский набор":</p>
            <p className="text-xl font-mono text-[#d4a574] break-all">stbr.biz/STEP-BREYFING.rar</p>
          </div>
        </div>
      </section>

      <div className="h-px gold-line mx-8"></div>

      {/* Slide 8: How to Start */}
      <section className="relative min-h-screen flex items-center px-4 py-20">
        <div className="relative z-10 max-w-2xl ml-auto" data-animate>
          <h2 className="text-5xl md:text-6xl font-bold text-[#1a1a1a] mb-12" style={{ fontFamily: "'Playfair Display', serif" }}>
            Как начать?
          </h2>

          <p className="text-2xl text-[#8b7355] mb-12 font-light">🚀 Твой путь новичка:</p>

          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-[#d4a574] text-white font-bold">1</div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-[#1a1a1a] mb-2">Напиши в ЛС: "начать"</h3>
                <p className="text-lg text-[#8b7355] font-light">Получи PDF "7 Кодов Жизни"</p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-[#a8b8a8] text-white font-bold">2</div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-[#1a1a1a] mb-2">Посмотри эфир</h3>
                <p className="text-lg text-[#8b7355] font-light">Включи аудиопрограммы МЭЦ — подними вибрации</p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-[#d4a574] text-white font-bold">3</div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-[#1a1a1a] mb-2">Делись с другими</h3>
                <p className="text-lg text-[#8b7355] font-light">И войди в поток</p>
              </div>
            </div>
          </div>

          <div className="mt-12 bg-gradient-to-br from-[#d4a574]/10 to-[#a8b8a8]/10 rounded-lg p-8 border border-[#d4a574]/30">
            <p className="text-2xl text-[#d4a574] font-light">
              Ты уже в системе. <Diamond className="inline w-8 h-8 ml-2" />
            </p>
          </div>
        </div>
      </section>

      <div className="h-px gold-line mx-8"></div>

      {/* Slide 9: Answers to Doubts */}
      <section className="relative min-h-screen flex items-center px-4 py-20">
        <div className="relative z-10 max-w-2xl" data-animate>
          <h2 className="text-5xl md:text-6xl font-bold text-[#1a1a1a] mb-12" style={{ fontFamily: "'Playfair Display', serif" }}>
            Ответы на сомнения
          </h2>

          <div className="bg-white/60 backdrop-blur-sm rounded-lg p-8 border border-[#e8e5e0] mb-8">
            <p className="text-2xl text-[#d4a574] font-light mb-6">❓ "А если не получится?"</p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Zap className="w-6 h-6 text-[#d4a574] mt-1 flex-shrink-0" />
                <span className="text-lg text-[#1a1a1a] font-light">Система работает с 1999 года</span>
              </li>
              <li className="flex items-start gap-3">
                <Zap className="w-6 h-6 text-[#d4a574] mt-1 flex-shrink-0" />
                <span className="text-lg text-[#1a1a1a] font-light">Более 3,5 млн человек в рассылке</span>
              </li>
              <li className="flex items-start gap-3">
                <Zap className="w-6 h-6 text-[#d4a574] mt-1 flex-shrink-0" />
                <span className="text-lg text-[#1a1a1a] font-light">Люди отмечают: рост дохода, улучшение здоровья, ясность мышления</span>
              </li>
            </ul>
          </div>

          <p className="text-xl text-[#1a1a1a] font-light mb-8">Начни с малого:</p>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-[#d4a574] rounded-full mt-2 flex-shrink-0"></div>
              <span className="text-lg text-[#1a1a1a] font-light">Пройди опрос в ЛС</span>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-[#d4a574] rounded-full mt-2 flex-shrink-0"></div>
              <span className="text-lg text-[#1a1a1a] font-light">Напиши "ПОМОЩЬ" — пришлю реальные истории</span>
            </div>
          </div>
        </div>
      </section>

      <div className="h-px gold-line mx-8"></div>

      {/* Slide 10: Call to Action */}
      <section className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden">
        {/* Background particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 right-10 w-32 h-32 bg-gradient-to-br from-[#d4a574] to-transparent rounded-full opacity-20 blur-3xl animate-float"></div>
          <div className="absolute bottom-20 left-10 w-40 h-40 bg-gradient-to-tl from-[#a8b8a8] to-transparent rounded-full opacity-15 blur-3xl" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="relative z-10 max-w-2xl text-center" data-animate>
          <h2 className="text-5xl md:text-7xl font-bold text-[#1a1a1a] mb-8 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
            Ты готов(а) сделать скачок?
          </h2>

          <div className="my-12 space-y-6">
            <p className="text-2xl text-[#8b7355] font-light">
              Этот момент — не случайность.
            </p>
            <p className="text-2xl text-[#8b7355] font-light">
              Вселенная шепчет: <span className="text-[#d4a574] font-semibold">"Пора менять реальность"</span>.
            </p>
          </div>

          <div className="bg-gradient-to-br from-[#d4a574]/10 to-[#a8b8a8]/10 rounded-lg p-8 border border-[#d4a574]/30 mb-12">
            <p className="text-xl text-[#1a1a1a] font-light mb-6">👉 Напиши в ЛС "начать" — и получи:</p>
            <ul className="space-y-3 text-left max-w-sm mx-auto">
              <li className="flex items-start gap-3">
                <span className="text-[#d4a574] font-bold">✓</span>
                <span className="text-lg text-[#1a1a1a] font-light">PDF "7 Кодов Жизни"</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#d4a574] font-bold">✓</span>
                <span className="text-lg text-[#1a1a1a] font-light">Аудиопрограмму "Настройка на изобилие"</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#d4a574] font-bold">✓</span>
                <span className="text-lg text-[#1a1a1a] font-light">Ссылку на первый эфир</span>
              </li>
            </ul>
          </div>

          <p className="text-2xl text-[#1a1a1a] font-light mb-8">
            Всё начинается с энергии.
          </p>

          <p className="text-3xl text-[#d4a574] font-light">
            С тобой — Елена и Брэйфбизнес. <Diamond className="inline w-10 h-10 ml-2 animate-pulse-gold" />
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white/50 backdrop-blur-sm border-t border-[#e8e5e0] py-8 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#8b7355] font-light">
            © 2024 Briefbusiness by Elena Aizatulina. Все права защищены.
          </p>
          <p className="text-sm text-[#a8b8a8] mt-2 font-light">
            Создано с любовью и вниманием к деталям.
          </p>
        </div>
      </footer>

      {/* Audio element */}
      <audio
        ref={audioRef}
        src="/audio/meditation-background.mp3"
        loop
        crossOrigin="anonymous"
      />

      {/* Floating audio control button */}
      <button
        onClick={toggleAudio}
        className="fixed top-6 right-6 z-50 p-3 rounded-full bg-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 border border-[#d4a574]/20"
        aria-label="Toggle audio"
        title={isAudioPlaying ? 'Выключить звук' : 'Включить звук'}
      >
        {isAudioPlaying ? (
          <Volume2 className="w-6 h-6 text-[#d4a574] animate-pulse" />
        ) : (
          <VolumeX className="w-6 h-6 text-[#1a1a1a]" />
        )}
      </button>
    </div>
  );
}
