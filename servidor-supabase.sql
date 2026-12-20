-- Lab do Campo: servidor das turmas com código (Supabase > SQL Editor > colar e executar)
create table if not exists public.lab_turmas(id uuid primary key default gen_random_uuid(),codigo text unique not null,nome text not null,escola text,prof_hash text not null,criado timestamptz default now());
create table if not exists public.lab_alunos(id uuid primary key default gen_random_uuid(),turma_id uuid not null references public.lab_turmas(id) on delete cascade,nome text not null,chave uuid not null default gen_random_uuid(),dados jsonb not null default '{}'::jsonb,atualizado timestamptz default now(),criado timestamptz default now(),unique(turma_id,nome));
create table if not exists public.lab_avaliacoes(id text primary key,turma_id uuid not null references public.lab_turmas(id) on delete cascade,titulo text not null,itens jsonb not null,ativa boolean default true,criado timestamptz default now());
alter table public.lab_turmas enable row level security;alter table public.lab_alunos enable row level security;alter table public.lab_avaliacoes enable row level security;
revoke all on public.lab_turmas,public.lab_alunos,public.lab_avaliacoes from anon,authenticated;

create or replace function public.lab_hash(t text) returns text language sql immutable set search_path=public,extensions as $$ select encode(extensions.digest(t,'sha256'),'hex') $$;
create or replace function public.lab_tid(p_codigo text,p_segredo text) returns uuid language sql stable security definer set search_path=public,extensions as $$ select id from lab_turmas where codigo=upper(p_codigo) and prof_hash=lab_hash(p_segredo) $$;

create or replace function public.lab_criar_turma(p_nome text,p_escola text,p_segredo text) returns text language plpgsql security definer set search_path=public,extensions as $$
declare c text;i int;abc text:='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
begin
 if length(coalesce(p_segredo,''))<16 then raise exception 'segredo';end if;
 if length(trim(coalesce(p_nome,'')))<1 or length(p_nome)>60 then raise exception 'nome';end if;
 loop c:='';for i in 1..6 loop c:=c||substr(abc,1+floor(random()*32)::int,1);end loop;exit when not exists(select 1 from lab_turmas where codigo=c);end loop;
 insert into lab_turmas(codigo,nome,escola,prof_hash) values(c,trim(p_nome),left(p_escola,80),lab_hash(p_segredo));return c;end $$;

create or replace function public.lab_entrar(p_codigo text,p_nome text) returns json language plpgsql security definer set search_path=public,extensions as $$
declare t lab_turmas;a lab_alunos;
begin
 select * into t from lab_turmas where codigo=upper(trim(p_codigo));if t.id is null then raise exception 'turma';end if;
 if length(trim(coalesce(p_nome,'')))<3 or length(p_nome)>80 then raise exception 'nome invalido';end if;
 if exists(select 1 from lab_alunos where turma_id=t.id and lower(nome)=lower(trim(p_nome))) then raise exception 'nome';end if;
 if (select count(*) from lab_alunos where turma_id=t.id)>=80 then raise exception 'cheia';end if;
 insert into lab_alunos(turma_id,nome) values(t.id,trim(p_nome)) returning * into a;
 return json_build_object('aluno',a.id,'chave',a.chave,'turma',t.nome);end $$;

create or replace function public.lab_enviar(p_aluno uuid,p_chave uuid,p_dados jsonb) returns boolean language plpgsql security definer set search_path=public as $$
begin if octet_length(p_dados::text)>400000 then raise exception 'grande';end if;
 update lab_alunos set dados=p_dados,atualizado=now() where id=p_aluno and chave=p_chave;return found;end $$;

create or replace function public.lab_aval_aluno(p_aluno uuid,p_chave uuid) returns json language sql stable security definer set search_path=public as $$
 select coalesce(json_agg(json_build_object('id',v.id,'titulo',v.titulo,'itens',v.itens,'criado',v.criado) order by v.criado),'[]'::json)
 from lab_avaliacoes v join lab_alunos a on a.turma_id=v.turma_id where a.id=p_aluno and a.chave=p_chave and v.ativa $$;

create or replace function public.lab_prof(p_codigo text,p_segredo text) returns json language plpgsql stable security definer set search_path=public,extensions as $$
declare tid uuid:=lab_tid(p_codigo,p_segredo);
begin if tid is null then raise exception 'senha';end if;
 return json_build_object('turma',(select json_build_object('codigo',codigo,'nome',nome,'escola',escola) from lab_turmas where id=tid),
 'alunos',(select coalesce(json_agg(json_build_object('id',id,'nome',nome,'dados',dados,'atualizado',atualizado) order by nome),'[]'::json) from lab_alunos where turma_id=tid),
 'avaliacoes',(select coalesce(json_agg(json_build_object('id',id,'titulo',titulo,'itens',itens,'criado',criado) order by criado),'[]'::json) from lab_avaliacoes where turma_id=tid));end $$;

create or replace function public.lab_criar_aval(p_codigo text,p_segredo text,p_id text,p_titulo text,p_itens jsonb) returns boolean language plpgsql security definer set search_path=public,extensions as $$
declare tid uuid:=lab_tid(p_codigo,p_segredo);
begin if tid is null then raise exception 'senha';end if;if octet_length(p_itens::text)>50000 then raise exception 'grande';end if;
 insert into lab_avaliacoes(id,turma_id,titulo,itens) values(left(p_id,20),tid,left(p_titulo,120),p_itens) on conflict(id) do update set titulo=excluded.titulo,itens=excluded.itens;return true;end $$;

create or replace function public.lab_remover_aluno(p_codigo text,p_segredo text,p_aluno uuid) returns boolean language plpgsql security definer set search_path=public,extensions as $$
declare tid uuid:=lab_tid(p_codigo,p_segredo);
begin if tid is null then raise exception 'senha';end if;delete from lab_alunos where id=p_aluno and turma_id=tid;return found;end $$;

revoke execute on function public.lab_tid(text,text) from public,anon,authenticated;
grant execute on function public.lab_criar_turma(text,text,text),public.lab_entrar(text,text),public.lab_enviar(uuid,uuid,jsonb),public.lab_aval_aluno(uuid,uuid),public.lab_prof(text,text),public.lab_criar_aval(text,text,text,text,jsonb),public.lab_remover_aluno(text,text,uuid) to anon;
