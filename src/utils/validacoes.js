import { z } from 'zod';

export function todosDigitosIguais(numeroCartao) {
  const apenasDigitos = String(numeroCartao).replace(/\D/g, '');
  if (!apenasDigitos) return false;
  return /^(\d)\1+$/.test(apenasDigitos);
}

export const esquemaPagamento = z.object({
  titular: z
    .string()
    .trim()
    .min(3, 'Informe o nome completo do titular do cartão'),
  numeroCartao: z
    .string()
    .transform((val) => val.replace(/[\s-]/g, ''))
    .refine((val) => /^\d{16}$/.test(val), {
      message: 'O cartão deve conter exatamente 16 dígitos numéricos',
    }),
  validade: z
    .string()
    .trim()
    .refine(
      (val) => {
        const match = val.match(/^(\d{2})\/(\d{2})$/);
        if (!match) return false;
        const mes = Number(match[1]);
        return mes >= 1 && mes <= 12;
      },
      { message: 'Validade inválida. Use MM/AA com mês entre 01 e 12' }
    ),
  cvv: z
    .string()
    .trim()
    .refine((val) => /^\d{3}$/.test(val), {
      message: 'O CVV deve conter exatamente 3 dígitos',
    }),
});
