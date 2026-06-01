import { PrismaClient } from '@prisma/client';
import crypto from 'crypto';

const prisma = new PrismaClient();

async function main() {
  console.log('Iniciando o seeding de dados...');

  // Limpa tudo (para rodar repetidas vezes se necessário)
  await prisma.registroPonto.deleteMany();
  await prisma.funcionario.deleteMany();
  await prisma.perfil.deleteMany();
  await prisma.jornada.deleteMany();
  await prisma.empresa.deleteMany();

  // 1. Criar Empresa
  const empresa = await prisma.empresa.create({
    data: {
      razaoSocial: 'BlackDev Tech Ltda',
      cnpj: '12345678000199',
    }
  });

  // 2. Criar Jornada Padrão
  const jornada = await prisma.jornada.create({
    data: {
      empresaId: empresa.id,
      nome: 'Horário Comercial (08h às 18h)',
      tipo: 'fixa',
      cargaHorariaDiaria: 480, // 8 horas em minutos
      toleranciaMinutos: 10
    }
  });

  // 3. Criar Perfil de Funcionário
  const perfilFuncionario = await prisma.perfil.create({
    data: {
      email: 'joao@blackdev.com',
      role: 'funcionario'
    }
  });

  // 4. Criar Funcionário
  const funcionario = await prisma.funcionario.create({
    data: {
      perfilId: perfilFuncionario.id,
      empresaId: empresa.id,
      jornadaId: jornada.id,
      nomeCompleto: 'João Silva',
      cpf: '11122233344',
    }
  });

  // 5. Criar Perfil de Gestor
  const perfilGestor = await prisma.perfil.create({
    data: {
      email: 'gestor@blackdev.com',
      role: 'gestor'
    }
  });

  // 6. Criar Gestor (que também é um funcionário)
  const gestor = await prisma.funcionario.create({
    data: {
      perfilId: perfilGestor.id,
      empresaId: empresa.id,
      nomeCompleto: 'Maria Gestora',
      cpf: '55566677788',
    }
  });

  // Vincular gestor ao funcionário
  await prisma.funcionario.update({
    where: { id: funcionario.id },
    data: { gestorId: gestor.id }
  });

  // 7. Criar alguns registros de ponto falsos para João Silva para hoje
  const hoje = new Date();
  hoje.setHours(8, 0, 0, 0); // Entrada às 08:00
  
  await prisma.registroPonto.create({
    data: {
      funcionarioId: funcionario.id,
      dataHora: hoje,
      tipo: 'entrada',
      origem: 'web',
      hashComprovante: crypto.randomBytes(16).toString('hex')
    }
  });

  console.log('Seeding finalizado com sucesso!');
  console.log('✅ Empresa: BlackDev Tech Ltda');
  console.log('✅ Funcionário criado: joao@blackdev.com');
  console.log('✅ Gestor criado: gestor@blackdev.com');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
