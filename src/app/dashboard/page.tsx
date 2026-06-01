'use client';

import React, { useState, useEffect } from 'react';

type RegistroPonto = {
  id: string;
  dataHora: string;
  tipo: string;
};

export default function EmployeeDashboard() {
  const [time, setTime] = useState<Date | null>(null);
  const [isPunching, setIsPunching] = useState(false);
  const [status, setStatus] = useState<'normal' | 'success'>('normal');
  const [registros, setRegistros] = useState<RegistroPonto[]>([]);
  // Hardcoded ID para o MVP (João Silva gerado no Seed)
  const [funcionarioId, setFuncionarioId] = useState<string | null>(null);

  useEffect(() => {
    setTime(new Date());
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Busca o funcionário via API ou usa um mockado (neste MVP, vamos buscar o usuário do localStorage ou deixar fixo para demo)
    // Para simplificar, vou puxar do backend todos os registros, assumindo que há apenas 1 func no mock,
    // mas o correto é batermos num endpoint /api/me primeiro. Como não temos auth real, usaremos fetch na raça:
    fetchRegistros();
  }, [funcionarioId]);

  const fetchRegistros = async () => {
    try {
      // Como não temos a sessão real, vamos buscar da API passando o ID fixo ou o sistema detectará depois
      // Vamos tentar recuperar o ID da URL se quisermos simular, ou apenas pegar o primeiro
      // Como no seed nós temos o joao, vamos adaptar a API se o ID não for passado, retornar de quem estiver la
      const res = await fetch('/api/ponto'); // Precisa adaptar a rota para pegar o 1º se n passar ID
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) {
          setRegistros(data);
        }
      }
    } catch (e) {
      console.error(e);
    }
  }

  const handlePunchClock = async () => {
    setIsPunching(true);
    try {
      // Enviando POST genérico, a API resolve
      const res = await fetch('/api/ponto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ origem: 'web' })
      });
      
      if (res.ok) {
        setStatus('success');
        fetchRegistros(); // Atualiza a timeline
        setTimeout(() => setStatus('normal'), 3000);
      } else {
        alert('Erro ao registrar ponto');
      }
    } catch (e) {
      alert('Erro na conexão');
    } finally {
      setIsPunching(false);
    }
  };

  const formattedTime = time ? time.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '--:--:--';
  const formattedDate = time ? time.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : 'Carregando...';

  const getTipoFormatado = (tipo: string) => {
    switch(tipo) {
      case 'entrada': return { nome: 'Entrada', cor: 'success' };
      case 'inicio_intervalo': return { nome: 'Ida Intervalo', cor: 'warning' };
      case 'fim_intervalo': return { nome: 'Volta Intervalo', cor: 'info' };
      case 'saida': return { nome: 'Saída', cor: 'danger' };
      default: return { nome: tipo, cor: 'success' };
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Top Section - Resumo */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          </div>
          <div>
            <p className="text-muted" style={{ fontSize: '0.875rem', fontWeight: 500 }}>Horas Hoje</p>
            <p className="text-h2" style={{ fontSize: '1.5rem' }}>00:00 <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: 400 }}>/ 08:00</span></p>
          </div>
        </div>
        
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(59, 130, 246, 0.1)', color: 'var(--info)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/></svg>
          </div>
          <div>
            <p className="text-muted" style={{ fontSize: '0.875rem', fontWeight: 500 }}>Banco de Horas</p>
            <p className="text-h2" style={{ fontSize: '1.5rem', color: 'var(--success)' }}>+ 12:45</p>
          </div>
        </div>
      </div>

      {/* Main Clock Area */}
      <div className="glass-panel" style={{ padding: '3rem 1.5rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '350px', position: 'relative', overflow: 'hidden' }}>
        
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '300px', height: '300px', borderRadius: '50%', background: 'radial-gradient(circle, var(--brand-100) 0%, transparent 60%)', opacity: 0.3, zIndex: 0 }}></div>

        <div style={{ position: 'relative', zIndex: 1 }}>
          <h3 style={{ textTransform: 'capitalize', fontSize: '1.125rem', color: 'var(--text-muted)', marginBottom: '0.5rem', fontWeight: 500 }}>{formattedDate}</h3>
          <h1 style={{ fontSize: '4rem', fontWeight: 700, letterSpacing: '-0.05em', lineHeight: 1, marginBottom: '2rem', fontVariantNumeric: 'tabular-nums' }}>
            {formattedTime}
          </h1>

          {status === 'success' ? (
            <div className="animate-fade-in" style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--success)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 20px rgba(16,185,129,0.4)' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              </div>
              <p style={{ fontWeight: 600, color: 'var(--success)', fontSize: '1.125rem' }}>Ponto Registrado!</p>
            </div>
          ) : (
            <button 
              onClick={handlePunchClock}
              disabled={isPunching}
              className="btn-primary" 
              style={{ 
                padding: '1rem 3rem', 
                fontSize: '1.125rem', 
                borderRadius: '999px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.75rem',
                transform: isPunching ? 'scale(0.95)' : 'scale(1)',
                opacity: isPunching ? 0.8 : 1
              }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v4"/><path d="M12 18v4"/><path d="M4.93 4.93l2.83 2.83"/><path d="M16.24 16.24l2.83 2.83"/><path d="M2 12h4"/><path d="M18 12h4"/><path d="M4.93 19.07l2.83-2.83"/><path d="M16.24 7.76l2.83-2.83"/></svg>
              {isPunching ? 'Registrando...' : 'Registrar Ponto'}
            </button>
          )}
        </div>
      </div>

      {/* Timeline do Dia */}
      <div>
        <h3 className="text-h2" style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Marcações de Hoje</h3>
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', position: 'relative' }}>
            <div style={{ position: 'absolute', left: '15px', top: '20px', bottom: '20px', width: '2px', background: 'var(--border-color)', zIndex: 0 }}></div>

            {registros.length === 0 && (
              <p className="text-muted" style={{ paddingLeft: '3rem' }}>Nenhum ponto registrado hoje ainda.</p>
            )}

            {registros.map((registro, idx) => {
              const format = getTipoFormatado(registro.tipo);
              const data = new Date(registro.dataHora);
              return (
                <div key={registro.id} style={{ display: 'flex', gap: '1rem', position: 'relative', zIndex: 1 }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: `var(--${format.cor})`, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '4px solid var(--bg-card)' }}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>
                  <div style={{ paddingBottom: '0.5rem' }}>
                    <p style={{ fontWeight: 600, fontSize: '1rem' }}>
                      {data.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })} 
                      <span className={`status-badge ${format.cor}`} style={{ marginLeft: '0.5rem', fontSize: '0.75rem' }}>{format.nome}</span>
                    </p>
                    <p className="text-muted" style={{ fontSize: '0.875rem', marginTop: '0.25rem' }}>Sincronizado na Nuvem</p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
      
    </div>
  );
}
