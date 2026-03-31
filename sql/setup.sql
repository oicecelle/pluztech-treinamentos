CREATE TABLE IF NOT EXISTS treinamento_modulos (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  titulo text NOT NULL, descricao text, icone text, ordem integer,
  cargo_alvo text[] DEFAULT '{"assistente","suporte","supervisao"}',
  duracao_minutos integer, ativo boolean DEFAULT true,
  criado_em timestamptz DEFAULT now()
);
CREATE TABLE IF NOT EXISTS treinamento_aulas (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  modulo_id uuid REFERENCES treinamento_modulos(id),
  titulo text NOT NULL, descricao text, tipo text DEFAULT 'video',
  conteudo_markdown text, video_url text, pdf_url text,
  duracao_minutos integer, ordem integer, ativo boolean DEFAULT true
);
CREATE TABLE IF NOT EXISTS treinamento_quizzes (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  modulo_id uuid REFERENCES treinamento_modulos(id),
  titulo text, questoes jsonb DEFAULT '[]', nota_minima integer DEFAULT 80
);
CREATE TABLE IF NOT EXISTS treinamento_progresso (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid, aula_id uuid REFERENCES treinamento_aulas(id),
  concluida boolean DEFAULT false, concluida_em timestamptz,
  UNIQUE(user_id, aula_id)
);
CREATE TABLE IF NOT EXISTS treinamento_usuarios (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  auth_id uuid UNIQUE, nome text, email text,
  cargo text, ativo boolean DEFAULT true,
  criado_em timestamptz DEFAULT now()
);
