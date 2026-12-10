import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Compass } from 'lucide-react';
import { EXPEDITIONS } from '../data/expeditions';

interface ExpeditionPlannerFormProps {
  selectedExpeditionId: string;
  onChangeExpedition: (id: string) => void;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
}

export function ExpeditionPlannerForm({
  selectedExpeditionId,
  onChangeExpedition,
}: ExpeditionPlannerFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [season, setSeason] = useState('Outubro – Dezembro 2026');
  const [travelers, setTravelers] = useState(2);
  const [experience, setExperience] = useState('Intermediário (trilhas de vários dias)');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const selectedExpedition =
    EXPEDITIONS.find((item) => item.id === selectedExpeditionId) ?? null;

  useEffect(() => {
    setSubmitted(false);
  }, [selectedExpeditionId]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 3) {
      nextErrors.name = 'Informe seu nome completo para contato.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Digite um endereço de e-mail válido.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.phone = 'Informe um número de WhatsApp ou telefone com DDD.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const estimatedTotal = selectedExpedition
    ? new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
        maximumFractionDigits: 0,
      }).format(selectedExpedition.priceBrl * travelers)
    : 'Sob consulta personalizada';

  return (
    <section
      id="contato"
      className="py-20 sm:py-24 bg-[#EEF1EF] border-t border-[#DCE2DF]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: Summary & Field Brief */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#0E1A16] text-[#F6F7F6] rounded-xl p-6 sm:p-8">
            <div className="space-y-5">
              <p className="font-mono text-xs text-[#FB923C] tracking-wide">
                PLANEJAMENTO DE EXPEDIÇÃO
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
                Desenhe sua próxima travessia com um especialista de campo
              </h2>
              <p className="text-sm sm:text-base text-[#C4D0C9] leading-relaxed">
                Cada roteiro passa por checagem de condicionamento, janela climática ideal e
                disponibilidade de permissões locais antes da confirmação.
              </p>
            </div>

            {/* Live Expedition Brief Card inside dark panel */}
            <div className="mt-8 pt-6 border-t border-[#243830] space-y-4">
              <div className="flex items-center justify-between text-xs text-[#A6B6AD]">
                <span>Rota selecionada</span>
                <Compass className="w-4 h-4 text-[#FB923C]" aria-hidden="true" />
              </div>

              {selectedExpedition ? (
                <div className="space-y-3">
                  <p className="font-display text-xl font-semibold text-white">
                    {selectedExpedition.title}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#C4D0C9]">
                    <span>{selectedExpedition.country}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{selectedExpedition.durationDays} dias</span>
                    <span aria-hidden="true">·</span>
                    <span>Nível {selectedExpedition.difficulty}</span>
                  </div>
                  <div className="pt-3 border-t border-[#243830] flex items-baseline justify-between gap-4">
                    <span className="text-xs text-[#A6B6AD]">
                      Estimativa ({travelers} {travelers === 1 ? 'viajante' : 'viajantes'})
                    </span>
                    <span className="font-mono text-lg font-semibold text-white tabular-nums">
                      {estimatedTotal}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <p className="font-display text-xl font-semibold text-white">
                    Expedição Privativa Sob Medida
                  </p>
                  <p className="text-xs text-[#C4D0C9]">
                    Roteiro desenhado conforme seu objetivo geográfico, data e perfil técnico.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right column: Lead Capture Form */}
          <div className="lg:col-span-7 bg-[#FFFFFF] rounded-xl border border-[#DCE2DF] p-6 sm:p-8 flex flex-col justify-center">
            {submitted ? (
              <div className="py-10 text-center space-y-4 max-w-md mx-auto">
                <CheckCircle2
                  className="w-12 h-12 text-[#15803D] mx-auto"
                  aria-hidden="true"
                />
                <h3 className="font-display text-2xl font-bold text-[#111815]">
                  Solicitação registrada com sucesso
                </h3>
                <p className="text-sm text-[#3D4B44] leading-relaxed">
                  Obrigado, <span className="font-semibold text-[#111815]">{name}</span>. Nossa
                  equipe em São Paulo enviará o dossiê técnico e as datas abertas para{' '}
                  <span className="font-medium text-[#111815]">{email}</span> em até 24 horas úteis.
                </p>
                <div className="pt-3">
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-2.5 text-sm font-semibold text-[#111815] bg-[#EEF1EF] hover:bg-[#DCE2DF] rounded-lg transition-colors cursor-pointer"
                  >
                    Enviar outra consulta
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="lead-name"
                      className="block text-xs font-semibold text-[#111815] mb-1.5"
                    >
                      Nome completo
                    </label>
                    <input
                      id="lead-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Ex.: Mariana Alencar"
                      aria-invalid={Boolean(errors.name)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#CBD4CF] bg-[#FFFFFF] text-[#111815] placeholder:text-[#78867F] focus:outline-none focus:border-[#C2410C] focus:ring-2 focus:ring-[#C2410C]/20"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-[#B91C1C] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="lead-email"
                      className="block text-xs font-semibold text-[#111815] mb-1.5"
                    >
                      E-mail
                    </label>
                    <input
                      id="lead-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="mariana@empresa.com.br"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#CBD4CF] bg-[#FFFFFF] text-[#111815] placeholder:text-[#78867F] focus:outline-none focus:border-[#C2410C] focus:ring-2 focus:ring-[#C2410C]/20"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#B91C1C] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="lead-phone"
                      className="block text-xs font-semibold text-[#111815] mb-1.5"
                    >
                      WhatsApp / Telefone
                    </label>
                    <input
                      id="lead-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="(11) 98765-4321"
                      aria-invalid={Boolean(errors.phone)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#CBD4CF] bg-[#FFFFFF] text-[#111815] placeholder:text-[#78867F] focus:outline-none focus:border-[#C2410C] focus:ring-2 focus:ring-[#C2410C]/20"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-[#B91C1C] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="lead-expedition"
                      className="block text-xs font-semibold text-[#111815] mb-1.5"
                    >
                      Destino ou expedição
                    </label>
                    <select
                      id="lead-expedition"
                      value={selectedExpeditionId}
                      onChange={(e) => onChangeExpedition(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#CBD4CF] bg-[#FFFFFF] text-[#111815] focus:outline-none focus:border-[#C2410C] focus:ring-2 focus:ring-[#C2410C]/20"
                    >
                      {EXPEDITIONS.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.title} ({item.country})
                        </option>
                      ))}
                      <option value="custom">Roteiro Privativo Sob Medida</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label
                      htmlFor="lead-season"
                      className="block text-xs font-semibold text-[#111815] mb-1.5"
                    >
                      Janela desejada
                    </label>
                    <select
                      id="lead-season"
                      value={season}
                      onChange={(e) => setSeason(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#CBD4CF] bg-[#FFFFFF] text-[#111815] focus:outline-none focus:border-[#C2410C] focus:ring-2 focus:ring-[#C2410C]/20"
                    >
                      <option>Outubro – Dezembro 2026</option>
                      <option>Janeiro – Março 2027</option>
                      <option>Abril – Julho 2027</option>
                      <option>Datas flexíveis</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="lead-experience"
                      className="block text-xs font-semibold text-[#111815] mb-1.5"
                    >
                      Experiência em campo
                    </label>
                    <select
                      id="lead-experience"
                      value={experience}
                      onChange={(e) => setExperience(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#CBD4CF] bg-[#FFFFFF] text-[#111815] focus:outline-none focus:border-[#C2410C] focus:ring-2 focus:ring-[#C2410C]/20"
                    >
                      <option>Iniciante ativo</option>
                      <option>Intermediário (trilhas de vários dias)</option>
                      <option>Avançado (alta montanha / expedição)</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="lead-travelers"
                      className="block text-xs font-semibold text-[#111815] mb-1.5"
                    >
                      Viajantes
                    </label>
                    <select
                      id="lead-travelers"
                      value={travelers}
                      onChange={(e) => setTravelers(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-lg border border-[#CBD4CF] bg-[#FFFFFF] text-[#111815] focus:outline-none focus:border-[#C2410C] focus:ring-2 focus:ring-[#C2410C]/20"
                    >
                      {[1, 2, 3, 4, 5, 6, 8, 10].map((num) => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? 'pessoa' : 'pessoas'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="lead-notes"
                    className="block text-xs font-semibold text-[#111815] mb-1.5"
                  >
                    Observações ou objetivos específicos (opcional)
                  </label>
                  <textarea
                    id="lead-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Restrições alimentares, interesse em fotografia, extensão de dias ou preferência por grupo fechado..."
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#CBD4CF] bg-[#FFFFFF] text-[#111815] placeholder:text-[#78867F] focus:outline-none focus:border-[#C2410C] focus:ring-2 focus:ring-[#C2410C]/20 resize-none"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#55635C]">
                    Atendimento consultivo direto, sem listas automáticas de spam.
                  </p>
                  <button
                    type="submit"
                    className="px-6 py-3 text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C]"
                  >
                    Solicitar Dossiê da Rota
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
