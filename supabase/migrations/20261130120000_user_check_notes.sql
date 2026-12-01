-- Notizen je Check (Werkzeug „Notizen“ in der Werkzeugleiste, assets/js/modules/ui/notes-store.js).
-- Eine Notiz pro Nutzer und Check, reiner Text. Ohne Konto bleibt die Notiz im Browser (localStorage);
-- mit Konto wird sie hier gespeichert. Lesen per RLS (nur eigene Zeilen), Schreiben und Löschen nur über
-- die RPC save_check_note (Besitz über auth.uid()). Konflikte löst der Client über updated_at (neuere gewinnt).
-- Größe: höchstens 20 000 Zeichen je Notiz (Free Tier: selbst 1 000 Nutzer × 60 Notizen ≈ 60 MB).
-- Löschpfade: leere Notiz löscht die Zeile; Kontolöschung über on delete cascade.
-- check_id ist der Schlüssel wie bei allen Nutzerdaten: Bei Umnummerierungen von Checks in die
-- Umschlüssel-Migration aufnehmen (vgl. 20261127120000_rentenrechnung_check_03_streichen.sql).

create table public.user_check_notes (
    user_id uuid not null references auth.users(id) on delete cascade,
    check_id text not null check (char_length(trim(check_id)) > 0),
    body text not null check (char_length(body) between 1 and 20000),
    updated_at timestamptz not null default now(),
    primary key (user_id, check_id)
);

alter table public.user_check_notes enable row level security;

create policy user_check_notes_select_own
    on public.user_check_notes
    for select
    to authenticated
    using ((select auth.uid()) = user_id);

grant select on public.user_check_notes to authenticated;


-- Speichert (oder löscht bei leerem Text) die eigene Notiz zu einem Check.
-- p_updated_at: Zeitpunkt der Änderung im Browser; eine ältere Fassung überschreibt keine neuere.
create or replace function public.save_check_note(p_check_id text, p_body text, p_updated_at timestamptz default now())
returns timestamptz
language plpgsql
security definer
set search_path = public
as $$
declare
    current_user_id uuid := auth.uid();
    saved_at timestamptz;
begin
    if current_user_id is null then
        raise exception 'Authentication required';
    end if;
    if char_length(trim(coalesce(p_check_id, ''))) = 0 then
        raise exception 'check_id required';
    end if;

    if char_length(trim(coalesce(p_body, ''))) = 0 then
        delete from public.user_check_notes
        where user_id = current_user_id and check_id = p_check_id;
        return null;
    end if;

    insert into public.user_check_notes (user_id, check_id, body, updated_at)
    values (current_user_id, p_check_id, left(p_body, 20000), coalesce(p_updated_at, now()))
    on conflict (user_id, check_id) do update
        set body = excluded.body, updated_at = excluded.updated_at
        where public.user_check_notes.updated_at <= excluded.updated_at
    returning updated_at into saved_at;

    return saved_at;
end;
$$;

revoke all on function public.save_check_note(text, text, timestamptz) from public;
grant execute on function public.save_check_note(text, text, timestamptz) to authenticated;
