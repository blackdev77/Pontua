import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import crypto from 'crypto';

const prisma = new PrismaClient();

// POST: Registrar novo ponto
export async function POST(request: Request) {
  try {
    const { funcionarioId, origem } = await request.json();

    if (!funcionarioId) {
      return NextResponse.json({ error: 'Funcionario ID é obrigatório' }, { status: 400 });
    }

    // Identificar qual tipo de registro é com base no último do dia
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    const registrosHoje = await prisma.registroPonto.findMany({
      where: {
        funcionarioId,
        dataHora: {
          gte: hoje
        }
      },
      orderBy: { dataHora: 'asc' }
    });

    let tipo = 'entrada';
    if (registrosHoje.length === 1) tipo = 'inicio_intervalo';
    else if (registrosHoje.length === 2) tipo = 'fim_intervalo';
    else if (registrosHoje.length === 3) tipo = 'saida';
    else if (registrosHoje.length > 3) {
      return NextResponse.json({ error: 'Jornada diária já concluída' }, { status: 400 });
    }

    const novoRegistro = await prisma.registroPonto.create({
      data: {
        funcionarioId,
        dataHora: new Date(),
        tipo,
        origem: origem || 'web',
        hashComprovante: crypto.randomBytes(16).toString('hex')
      }
    });

    return NextResponse.json(novoRegistro, { status: 201 });
  } catch (error) {
    console.error('Erro ao registrar ponto:', error);
    return NextResponse.json({ error: 'Erro interno ao registrar' }, { status: 500 });
  }
}

// GET: Obter registros de hoje para o dashboard
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const funcionarioId = searchParams.get('funcionarioId');

    if (!funcionarioId) {
      return NextResponse.json({ error: 'Funcionario ID é obrigatório' }, { status: 400 });
    }

    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    const registrosHoje = await prisma.registroPonto.findMany({
      where: {
        funcionarioId,
        dataHora: {
          gte: hoje
        }
      },
      orderBy: { dataHora: 'asc' }
    });

    return NextResponse.json(registrosHoje, { status: 200 });
  } catch (error) {
    console.error('Erro ao buscar registros:', error);
    return NextResponse.json({ error: 'Erro interno ao buscar' }, { status: 500 });
  }
}
