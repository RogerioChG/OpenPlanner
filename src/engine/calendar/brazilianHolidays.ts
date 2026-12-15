import type { HolidaySet } from './holidayRules';

export const BR_SET: HolidaySet = {
  country: 'BR',
  defs: [
    { id: 'br-confraternizacao', name: 'Confraternização Universal', rule: { kind: 'fixed', month: 1, day: 1 } },
    { id: 'br-paixao', name: 'Paixão de Cristo', rule: { kind: 'easter', offset: -2 } },
    { id: 'br-tiradentes', name: 'Tiradentes', rule: { kind: 'fixed', month: 4, day: 21 } },
    { id: 'br-trabalho', name: 'Dia Mundial do Trabalho', rule: { kind: 'fixed', month: 5, day: 1 } },
    { id: 'br-independencia', name: 'Independência do Brasil', rule: { kind: 'fixed', month: 9, day: 7 } },
    { id: 'br-aparecida', name: 'Nossa Senhora Aparecida', rule: { kind: 'fixed', month: 10, day: 12 }, fromYear: 1980 },
    { id: 'br-finados', name: 'Finados', rule: { kind: 'fixed', month: 11, day: 2 } },
    { id: 'br-republica', name: 'Proclamação da República', rule: { kind: 'fixed', month: 11, day: 15 } },
    { id: 'br-consciencia-negra', name: 'Dia Nacional de Zumbi e da Consciência Negra', rule: { kind: 'fixed', month: 11, day: 20 }, fromYear: 2024 },
    { id: 'br-natal', name: 'Natal', rule: { kind: 'fixed', month: 12, day: 25 } },
  ],
};
