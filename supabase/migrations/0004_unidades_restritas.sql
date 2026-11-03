-- ============================================================================
-- Migração 0004: escopo opcional por unidade (além de município)
-- ============================================================================
-- Caso concreto (2026-11-03): diretora administrativa precisa ver só a UPA
-- Jurema (Caucaia), não as outras 3 unidades do município. Até aqui o
-- escopo só ia até município inteiro (migration 0003).
--
-- "unidades" é NULL/vazio por padrão — nesse caso o comportamento não muda
-- em nada pra ninguém (escopo continua sendo o município inteiro, como
-- sempre foi). Só quando a lista tem itens é que o acesso fica restrito
-- às unidades específicas ali listadas, dentro do(s) município(s) já
-- permitido(s) em "municipios".
--
-- Formato de cada item: "Município|Unidade" (mesmo texto exato da aba
-- Equipamentos) — ex.: "Caucaia|UPA Jurema". Comparação tolera acento/caixa
-- (ver normalizarTexto() em dashboard-proxy, mesma lição do bug
-- Maracanau/Maracanaú da Fase 2).
-- ============================================================================

alter table public.perfis add column if not exists unidades text[];

comment on column public.perfis.unidades is
  'Opcional. Restringe o escopo de municipios a unidades específicas —
   cada item no formato "Município|Unidade". NULL/vazio = sem restrição
   extra (vê todas as unidades do(s) município(s) em "municipios", como
   antes desta coluna existir). Nunca usado pra super_admin.';
