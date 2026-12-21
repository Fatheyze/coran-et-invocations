-- Iqra : sauvegarde de la progression par compte email.
-- À exécuter une seule fois dans Supabase : SQL Editor > New query > coller > Run.

create table if not exists public.progress (
  user_id    uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  state      jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  constraint progress_state_size check (pg_column_size(state) < 200000)
);

alter table public.progress enable row level security;

-- Chaque personne ne voit et ne change que sa propre ligne
create policy "lire sa progression"   on public.progress for select using (user_id = auth.uid());
create policy "créer sa progression"  on public.progress for insert with check (user_id = auth.uid());
create policy "modifier sa progression" on public.progress for update using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "effacer sa progression" on public.progress for delete using (user_id = auth.uid());

-- Supprimer son compte : efface l'accès et, en cascade, la progression
create or replace function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if auth.uid() is null then
    raise exception 'non connecté';
  end if;
  delete from auth.users where id = auth.uid();
end;
$$;

revoke all on function public.delete_my_account() from public;
grant execute on function public.delete_my_account() to authenticated;
