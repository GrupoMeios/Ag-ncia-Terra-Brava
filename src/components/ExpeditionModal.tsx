import { useEffect } from 'react';
import { ArrowRight, Check, MapPin, Mountain, Users, X } from 'lucide-react';
import type { Expedition } from '../data/expeditions';
import { ExpeditionImage } from './ExpeditionVisual';

interface ExpeditionModalProps {
  expedition: Expedition | null;
  onClose: () => void;
  onSelectForBooking: (expeditionId: string) => void;
}

function formatPrice(value: number) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  }).format(value);
}

export function ExpeditionModal({
  expedition,
  onClose,
  onSelectForBooking,
}: ExpeditionModalProps) {
  useEffect(() => {
    if (!expedition) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [expedition, onClose]);

  if (!expedition) return null;

  const minElev = Math.min(...expedition.elevationProfile);
  const maxElev = Math.max(...expedition.elevationProfile);
  const span = Math.max(maxElev - minElev, 1);

  const chartPoints = expedition.elevationProfile
    .map((val, index) => {
      const x = (index / (expedition.elevationProfile.length - 1)) * 320;
      const y = 76 - ((val - minElev) / span) * 60;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0B1411]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="expedition-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FFFFFF] text-[#111815] rounded-xl border border-[#DCE2DF] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top media banner */}
        <div className="relative h-60 sm:h-72 w-full bg-[#0E1A16] overflow-hidden">
          <ExpeditionImage
            src={expedition.imageUrl}
            alt={expedition.imageAlt}
            title={expedition.title}
            coordinates={expedition.coordinates}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1411]/90 via-[#0B1411]/40 to-transparent" />

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar detalhes da expedição"
            className="absolute top-4 right-4 w-10 h-10 rounded-lg bg-[#0B1411]/75 text-white hover:bg-[#0B1411] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-5 left-6 right-6 text-white">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#E2E8E4] mb-2">
              <span>{expedition.country}</span>
              <span aria-hidden="true">·</span>
              <span>{expedition.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>Nível {expedition.difficulty}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{expedition.coordinates}</span>
            </div>
            <h2
              id="expedition-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white"
            >
              {expedition.title}
            </h2>
          </div>
        </div>

        {/* Body Content */}
        <div className="p-6 sm:p-8 space-y-8">
          {/* Quick Specs Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-6 border-b border-[#E5EAE7]">
            <div>
              <p className="text-xs text-[#55635C]">Duração total</p>
              <p className="mt-1 font-mono text-base font-medium text-[#111815] tabular-nums">
                {expedition.durationDays} dias
              </p>
            </div>
            <div>
              <p className="text-xs text-[#55635C]">Grupo máximo</p>
              <p className="mt-1 font-mono text-base font-medium text-[#111815] tabular-nums inline-flex items-center gap-1.5">
                <Users className="w-4 h-4 text-[#C2410C]" aria-hidden="true" />
                {expedition.maxGroupSize} viajantes
              </p>
            </div>
            <div>
              <p className="text-xs text-[#55635C]">Cota máxima</p>
              <p className="mt-1 font-mono text-base font-medium text-[#111815] tabular-nums inline-flex items-center gap-1.5">
                <Mountain className="w-4 h-4 text-[#C2410C]" aria-hidden="true" />
                {expedition.maxAltitudeMeters.toLocaleString('pt-BR')} m
              </p>
            </div>
            <div>
              <p className="text-xs text-[#55635C]">Próxima saída</p>
              <p className="mt-1 font-mono text-base font-medium text-[#111815] inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#C2410C]" aria-hidden="true" />
                {expedition.nextDeparture}
              </p>
            </div>
          </div>

          {/* Narrative + Elevation Profile */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-4">
              <h3 className="font-display text-lg font-semibold text-[#111815]">
                Visão da Travessia
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[#3D4B44]">
                {expedition.fullNarrative}
              </p>

              <div className="pt-2 space-y-2.5">
                <h4 className="text-sm font-semibold text-[#111815]">Destaques de Campo</h4>
                <ul className="space-y-2">
                  {expedition.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#3D4B44]"
                    >
                      <Check
                        className="w-4 h-4 text-[#C2410C] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              {/* Elevation Profile Box */}
              <div className="p-5 rounded-lg bg-[#F6F7F6] border border-[#DCE2DF]">
                <div className="flex items-center justify-between text-xs mb-3">
                  <span className="font-semibold text-[#111815]">Perfil Altimétrico</span>
                  <span className="font-mono text-[#55635C] tabular-nums">
                    {minElev}m — {maxElev}m
                  </span>
                </div>
                <svg
                  viewBox="0 0 320 88"
                  className="w-full h-22 overflow-visible"
                  role="img"
                  aria-label="Gráfico de variação de altitude da expedição"
                >
                  <line x1="0" y1="76" x2="320" y2="76" stroke="#DCE2DF" strokeWidth="1" />
                  <polyline
                    fill="none"
                    stroke="#C2410C"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={chartPoints}
                  />
                </svg>
              </div>

              {/* Included list */}
              <div className="space-y-2.5">
                <h4 className="text-sm font-semibold text-[#111815]">Logística Incluída</h4>
                <ul className="space-y-2 text-sm text-[#3D4B44]">
                  {expedition.included.map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <span className="text-[#C2410C] font-mono text-xs mt-1">—</span>
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Day-by-day Itinerary */}
          <div className="pt-4 border-t border-[#E5EAE7]">
            <h3 className="font-display text-lg font-semibold text-[#111815] mb-4">
              Roteiro Estruturado
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {expedition.itinerary.map((step) => (
                <div
                  key={step.dayRange}
                  className="p-4 rounded-lg bg-[#F6F7F6] border border-[#E5EAE7]"
                >
                  <p className="font-mono text-xs font-medium text-[#C2410C] tabular-nums">
                    {step.dayRange}
                  </p>
                  <p className="mt-1 font-display text-sm font-semibold text-[#111815]">
                    {step.title}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#4E5C55]">{step.summary}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Action Footer */}
          <div className="pt-6 border-t border-[#E5EAE7] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs text-[#55635C]">Investimento terrestre por viajante</p>
              <p className="font-display text-2xl font-bold text-[#111815] tabular-nums">
                {formatPrice(expedition.priceBrl)}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onSelectForBooking(expedition.id)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C]"
            >
              <span>Solicitar Reserva desta Rota</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
