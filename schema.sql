-- Schema Inicial - BlackDev Ponto (PostgreSQL / Supabase)

-- Habilitar extensão para UUIDs se necessário
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Perfis e Usuários (Estendendo o auth.users do Supabase ou similar)
CREATE TABLE perfis (
    id UUID PRIMARY KEY, -- Referência ao auth.users.id do Supabase
    email VARCHAR(255) UNIQUE NOT NULL,
    role VARCHAR(50) NOT NULL CHECK (role IN ('funcionario', 'gestor', 'admin')),
    criado_em TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Empresas (Tenants)
CREATE TABLE empresas (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    cnpj VARCHAR(14) UNIQUE NOT NULL,
    razao_social VARCHAR(255) NOT NULL,
    ativo BOOLEAN DEFAULT TRUE,
    configuracoes JSONB DEFAULT '{}'::jsonb,
    criado_em TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Funcionários
CREATE TABLE funcionarios (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    perfil_id UUID REFERENCES perfis(id),
    empresa_id UUID REFERENCES empresas(id) NOT NULL,
    gestor_id UUID REFERENCES funcionarios(id), -- Auto-relacionamento
    nome_completo VARCHAR(255) NOT NULL,
    cpf VARCHAR(11) UNIQUE NOT NULL,
    pis VARCHAR(11),
    matricula VARCHAR(50),
    data_admissao DATE NOT NULL,
    ativo BOOLEAN DEFAULT TRUE,
    criado_em TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Jornadas (Regras de Trabalho)
CREATE TABLE jornadas (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    empresa_id UUID REFERENCES empresas(id) NOT NULL,
    nome VARCHAR(100) NOT NULL,
    tipo VARCHAR(50) NOT NULL CHECK (tipo IN ('fixa', 'flexivel', 'escala')),
    carga_horaria_diaria INT NOT NULL, -- em minutos
    regras JSONB NOT NULL, -- Ex: {"entrada": "08:00", "saida": "18:00", "intervalo": 60}
    tolerancia_minutos INT DEFAULT 10
);

-- Relacionamento Funcionário x Jornada
ALTER TABLE funcionarios ADD COLUMN jornada_id UUID REFERENCES jornadas(id);

-- Registros de Ponto (Imutável conforme Portaria 671)
CREATE TABLE registros_ponto (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    funcionario_id UUID REFERENCES funcionarios(id) NOT NULL,
    data_hora TIMESTAMP WITH TIME ZONE NOT NULL,
    tipo VARCHAR(50) NOT NULL CHECK (tipo IN ('entrada', 'inicio_intervalo', 'fim_intervalo', 'saida')),
    origem VARCHAR(50) NOT NULL CHECK (origem IN ('web', 'app', 'manual_ajuste')),
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    foto_url VARCHAR(255),
    hash_comprovante VARCHAR(255) UNIQUE NOT NULL,
    status VARCHAR(50) DEFAULT 'valido' CHECK (status IN ('valido', 'desconsiderado_por_ajuste')),
    criado_em TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Justificativas e Ajustes (Trilha de auditoria para edições)
CREATE TABLE ajustes_ponto (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    funcionario_id UUID REFERENCES funcionarios(id) NOT NULL,
    gestor_id UUID REFERENCES funcionarios(id),
    registro_original_id UUID REFERENCES registros_ponto(id), -- Nulo se for adição de esquecimento
    registro_novo_id UUID REFERENCES registros_ponto(id), -- Registro criado após aprovação
    tipo_ajuste VARCHAR(50) NOT NULL CHECK (tipo_ajuste IN ('esquecimento', 'atestado', 'abono', 'edicao_horario')),
    motivo TEXT NOT NULL,
    anexo_url VARCHAR(255),
    status VARCHAR(50) DEFAULT 'pendente' CHECK (status IN ('pendente', 'aprovado', 'reprovado')),
    data_solicitacao TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    data_decisao TIMESTAMP WITH TIME ZONE
);

-- Banco de Horas
CREATE TABLE banco_horas (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    funcionario_id UUID REFERENCES funcionarios(id) NOT NULL,
    data_referencia DATE NOT NULL,
    minutos INT NOT NULL, -- Positivo (crédito/extra) ou Negativo (débito/falta)
    origem VARCHAR(50) NOT NULL, -- Ex: 'fechamento_diario', 'ajuste_manual'
    criado_em TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Auditoria (LGPD e Portaria 671)
CREATE TABLE auditoria_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    perfil_id UUID REFERENCES perfis(id) NOT NULL,
    acao VARCHAR(100) NOT NULL,
    tabela_afetada VARCHAR(100) NOT NULL,
    registro_id UUID NOT NULL,
    dados_anteriores JSONB,
    dados_novos JSONB,
    ip_origem VARCHAR(45),
    criado_em TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
