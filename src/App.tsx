import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, MapPin, RotateCcw } from 'lucide-react';
import {
  CATEGORY_OPTIONS,
  DIFFICULTY_OPTIONS,
  EXPEDITIONS,
  HERO_IMAGE,
  METHODOLOGY_PILLARS,
  TESTIMONIALS,
  type DifficultyLevel,
  type Expedition,
  type TerrainCategory,
} from './data/expeditions';
import { Navbar } from './components/Navbar';
import { ExpeditionImage } from './components/ExpeditionVisual';
import { ExpeditionModal } from './components/ExpeditionModal';
import { ExpeditionPlannerForm } from './components/ExpeditionPlannerForm';

const OPERATIONAL_METRICS = [
  {
    value: '42',
    label: 'Rotas Mapeadas em Campo',
    detail: 'Reconhecimento anual próprio em 5 continentes',
  },
  {
    value: '8–12',
    label: 'Viajantes por Grupo',
    detail: 'Baixo impacto ambiental e ritmo coeso',
  },
  {
    value: '98,4%',
    label: 'Conclusão de Travessias',
    detail: 'Índice auditado na temporada 2025–2026',
  },
  {
    value: '24h',
    label: 'Suporte Satelital Ativo',
    detail: 'Comunicação dupla Garmin inReach em rota',
  },
];

function formatPriceBrl(value: number) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  }).format(value);
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<TerrainCategory>('todos');
  const [selectedDifficulty, setSelectedDifficulty] = useState<'todas' | DifficultyLevel>('todas');
  const [activeExpedition, setActiveExpedition] = useState<Expedition | null>(null);
  const [plannerExpeditionId, setPlannerExpeditionId] = useState<string>(EXPEDITIONS[0].id);

  const filteredExpeditions = useMemo(() => {
    return EXPEDITIONS.filter((item) => {
      const matchCategory = selectedCategory === 'todos' || item.category === selectedCategory;
      const matchDifficulty =
        selectedDifficulty === 'todas' || item.difficulty === selectedDifficulty;
      return matchCategory && matchDifficulty;
    });
  }, [selectedCategory, selectedDifficulty]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenPlanner = () => {
    scrollToSection('contato');
  };

  const handleSelectForBooking = (expeditionId: string) => {
    setPlannerExpeditionId(expeditionId);
    setActiveExpedition(null);
    setTimeout(() => {
      scrollToSection('contato');
    }, 80);
  };

  const resetFilters = () => {
    setSelectedCategory('todos');
    setSelectedDifficulty('todas');
  };

  const isDefaultFilter = selectedCategory === 'todos' && selectedDifficulty === 'todas';

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F6] text-[#111815]">
      <Navbar onOpenPlanner={handleOpenPlanner} />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-[#0E1A16] text-white overflow-hidden">
          <div className="relative min-h-[540px] lg:min-h-[640px] max-w-[1600px] mx-auto flex items-end">
            <img
              src={HERO_IMAGE.url}
              alt={HERO_IMAGE.alt}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#0B1411]/95 via-[#0B1411]/60 to-[#0B1411]/25"
              aria-hidden="true"
            />

            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
              <div className="max-w-3xl space-y-5">
                <p className="font-mono text-xs sm:text-sm text-[#FB923C] tracking-wide">
                  EXPEDIÇÕES & DESTINOS EXÓTICOS · BASE SÃO PAULO
                </p>

                <h1 className="font-display text-[clamp(2.25rem,4.5vw,4rem)] font-bold leading-[1.06] tracking-tight text-white [text-wrap:balance]">
                  Rotas remotas guiadas com precisão de campo e logística autônoma
                </h1>

                <p className="text-base sm:text-lg text-[#D7E0DB] leading-relaxed max-w-2xl">
                  Levamos grupos reduzidos a arquipélagos isolados, depressões vulcânicas e
                  travessias de alta montanha fora do turismo convencional.
                </p>

                <div className="pt-3 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => scrollToSection('destinos')}
                    className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span>Explorar Expedições</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <a
                    href="#contato"
                    onClick={(e) => {
                      e.preventDefault();
                      handleOpenPlanner();
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium text-[#EEF1EF] hover:text-white border border-white/25 hover:border-white/55 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span>Falar com Especialista</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width 4-column operational metrics strip */}
          <div className="bg-[#0B1411] border-t border-[#1E2E27]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#1E2E27]">
                {OPERATIONAL_METRICS.map((metric) => (
                  <div key={metric.label} className="py-5 sm:px-6 first:sm:pl-0 last:sm:pr-0">
                    <p className="font-mono text-2xl sm:text-3xl font-semibold text-white tabular-nums">
                      {metric.value}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#E2E8E4]">{metric.label}</p>
                    <p className="mt-0.5 text-xs text-[#9BB0A5]">{metric.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Destinations & Interactive Filter Bento Section */}
        <section id="destinos" className="py-20 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DCE2DF]">
            <div className="max-w-2xl space-y-2.5">
              <p className="font-mono text-xs text-[#C2410C] font-medium">
                TEMPORADA 2026–2027
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111815] [text-wrap:balance]">
                Expedições abertas por bioma e exigência física
              </h2>
            </div>
            <p className="text-sm text-[#4E5C55] max-w-md leading-relaxed">
              Selecione qualquer território para filtrar o catálogo ou clique em uma rota para
              inspecionar o perfil altimétrico e o roteiro dia a dia.
            </p>
          </div>

          {/* Filter Toolbar */}
          <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div
              className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#E9EEEC] rounded-lg"
              role="group"
              aria-label="Filtrar por tipo de território"
            >
              {CATEGORY_OPTIONS.map((cat) => {
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    aria-pressed={isActive}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C] ${
                      isActive
                        ? 'bg-[#FFFFFF] text-[#111815] shadow-sm'
                        : 'text-[#44534B] hover:text-[#111815]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div
              className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#E9EEEC] rounded-lg self-start lg:self-auto"
              role="group"
              aria-label="Filtrar por nível de dificuldade"
            >
              {DIFFICULTY_OPTIONS.map((diff) => {
                const isActive = selectedDifficulty === diff.id;
                return (
                  <button
                    key={diff.id}
                    type="button"
                    onClick={() => setSelectedDifficulty(diff.id)}
                    aria-pressed={isActive}
                    className={`px-3 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C] ${
                      isActive
                        ? 'bg-[#0E1A16] text-white'
                        : 'text-[#44534B] hover:text-[#111815]'
                    }`}
                  >
                    {diff.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bento Grid of Expeditions */}
          {filteredExpeditions.length === 0 ? (
            <div className="mt-10 p-12 text-center bg-[#FFFFFF] rounded-xl border border-[#DCE2DF] space-y-4">
              <p className="font-display text-xl font-semibold text-[#111815]">
                Nenhuma expedição combina exatamente com os filtros atuais
              </p>
              <p className="text-sm text-[#4E5C55] max-w-md mx-auto">
                Você pode redefinir a seleção para visualizar todas as rotas ou solicitar um roteiro
                privativo sob medida no formulário abaixo.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-lg transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Limpar filtros</span>
              </button>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredExpeditions.map((expedition) => {
                const useWideSpan = isDefaultFilter && expedition.featuredSpan;

                return (
                  <article
                    key={expedition.id}
                    className={`group bg-[#FFFFFF] rounded-xl border border-[#DCE2DF] overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5 ${
                      useWideSpan ? 'lg:col-span-2' : ''
                    }`}
                  >
                    <div>
                      {/* Media Container */}
                      <button
                        type="button"
                        onClick={() => setActiveExpedition(expedition)}
                        className="relative block w-full text-left overflow-hidden bg-[#0E1A16] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C]"
                        aria-label={`Abrir detalhes da expedição ${expedition.title}`}
                      >
                        <div className={useWideSpan ? 'h-64 sm:h-72' : 'h-56 sm:h-60'}>
                          <ExpeditionImage
                            src={expedition.imageUrl}
                            alt={expedition.imageAlt}
                            title={expedition.title}
                            coordinates={expedition.coordinates}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        </div>
                      </button>

                      {/* Card Body */}
                      <div className="p-6 space-y-3">
                        {/* Unboxed quiet metadata line — Zero Pills */}
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#55635C]">
                          <span className="font-medium text-[#111815] inline-flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-[#C2410C]" aria-hidden="true" />
                            {expedition.country}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{expedition.categoryLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{expedition.durationDays} dias</span>
                          <span aria-hidden="true">·</span>
                          <span>Nível {expedition.difficulty}</span>
                        </div>

                        <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#111815]">
                          {expedition.title}
                        </h3>

                        <p className="text-sm text-[#44534B] leading-relaxed">
                          {expedition.shortDescription}
                        </p>
                      </div>
                    </div>

                    {/* Card Footer */}
                    <div className="px-6 pb-6 pt-4 border-t border-[#EEF1EF] flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xs text-[#55635C]">Saída {expedition.nextDeparture}</p>
                        <p className="font-mono text-base font-semibold text-[#111815] tabular-nums">
                          {formatPriceBrl(expedition.priceBrl)}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveExpedition(expedition)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-[#111815] bg-[#F0F3F1] hover:bg-[#C2410C] hover:text-white rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C]"
                      >
                        <span>Ver Roteiro</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Methodology + Adjacent Proof / Testimonials Section */}
        <section
          id="metodologia"
          className="py-20 sm:py-24 bg-[#FFFFFF] border-t border-[#DCE2DF]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
              {/* Left: Editorial Numbered Capabilities (01 - 04) */}
              <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
                <div className="space-y-3">
                  <p className="font-mono text-xs text-[#C2410C] font-medium">
                    METODOLOGIA DE OPERAÇÃO
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111815] [text-wrap:balance]">
                    Por que territórios extremos exigem engenharia de expedição
                  </h2>
                  <p className="text-sm sm:text-base text-[#44534B] leading-relaxed">
                    Não operamos pacotes padronizados. Cada saída é conduzida com planejamento
                    climático, redundância de suprimentos e parceria direta com lideranças locais.
                  </p>
                </div>

                <div className="divide-y divide-[#DCE2DF] border-t border-b border-[#DCE2DF]">
                  {METHODOLOGY_PILLARS.map((pillar) => (
                    <div key={pillar.number} className="py-5 flex items-start gap-4">
                      <span className="font-mono text-sm font-semibold text-[#C2410C] pt-0.5 tabular-nums shrink-0">
                        {pillar.number}
                      </span>
                      <div className="space-y-1">
                        <h3 className="font-display text-lg font-semibold text-[#111815]">
                          {pillar.title}
                        </h3>
                        <p className="text-sm text-[#44534B] leading-relaxed">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Adjacent Proof & Attributable Testimonials */}
              <div
                id="depoimentos"
                className="lg:col-span-6 bg-[#0E1A16] text-[#F6F7F6] rounded-xl p-6 sm:p-8 flex flex-col justify-between space-y-8"
              >
                <div className="space-y-5">
                  <p className="font-mono text-xs text-[#FB923C]">
                    EVIDÊNCIA DE CAMPO · 2025–2026
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-6 border-b border-[#243830]">
                    <div>
                      <p className="font-mono text-3xl font-semibold text-white tabular-nums">
                        98,4%
                      </p>
                      <p className="mt-1 text-xs sm:text-sm text-[#C4D0C9] leading-relaxed">
                        Taxa de conclusão integral de travessias e passos acima de 4.500m em 28
                        saídas auditadas.
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-3xl font-semibold text-white tabular-nums">
                        65%
                      </p>
                      <p className="mt-1 text-xs sm:text-sm text-[#C4D0C9] leading-relaxed">
                        Do orçamento terrestre direcionado diretamente a guias, arrieiros e famílias
                        anfitriãs locais.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Attributable Testimonials */}
                <div className="space-y-6">
                  {TESTIMONIALS.map((item) => (
                    <blockquote
                      key={item.author}
                      className="pt-5 first:pt-0 border-t first:border-t-0 border-[#243830] space-y-3"
                    >
                      <p className="text-sm sm:text-base text-[#EEF1EF] leading-relaxed">
                        “{item.quote}”
                      </p>
                      <footer className="space-y-0.5">
                        <p className="text-sm font-semibold text-white">{item.author}</p>
                        <p className="text-xs text-[#A6B6AD]">{item.role}</p>
                        <p className="font-mono text-xs text-[#FB923C] pt-0.5">
                          {item.expedition}
                        </p>
                      </footer>
                    </blockquote>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Expedition Planner & Lead Capture */}
        <ExpeditionPlannerForm
          selectedExpeditionId={plannerExpeditionId}
          onChangeExpedition={setPlannerExpeditionId}
        />
      </main>

      {/* Quiet Footer */}
      <footer className="bg-[#0B1411] text-[#A6B6AD] border-t border-[#1E2E27]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#1E2E27]">
            <div className="md:col-span-5 space-y-3">
              <p className="font-display text-xl font-bold text-white">Terra Brava</p>
              <p className="text-sm leading-relaxed max-w-sm">
                Operadora brasileira de expedições de aventura e viagens em territórios remotos.
              </p>
            </div>

            <div className="md:col-span-3 space-y-2.5 text-sm">
              <p className="font-semibold text-white">Navegação</p>
              <ul className="space-y-2">
                <li>
                  <a href="#destinos" className="hover:text-white transition-colors">
                    Destinos
                  </a>
                </li>
                <li>
                  <a href="#metodologia" className="hover:text-white transition-colors">
                    Metodologia
                  </a>
                </li>
                <li>
                  <a href="#depoimentos" className="hover:text-white transition-colors">
                    Depoimentos
                  </a>
                </li>
                <li>
                  <a href="#contato" className="hover:text-white transition-colors">
                    Planejar Roteiro
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-2.5 text-sm">
              <p className="font-semibold text-white">Base Operacional</p>
              <p>Av. Brigadeiro Faria Lima, 2410 · Jardim Paulistano</p>
              <p>São Paulo, SP · Brasil</p>
              <p className="font-mono text-xs text-[#E2E8E4] pt-1">
                expedicoes@terrabrava.com.br
              </p>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
            <p>© {new Date().getFullYear()} Terra Brava Expedições Ltda. Todos os direitos reservados.</p>
            <p className="font-mono">CADASTUR 26.849102.10.0001-4</p>
          </div>
        </div>
      </footer>

      <ExpeditionModal
        expedition={activeExpedition}
        onClose={() => setActiveExpedition(null)}
        onSelectForBooking={handleSelectForBooking}
      />
    </div>
  );
}
