'use client';

import React from 'react';

export default function ManagerDashboard() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      <div className="flex-between">
        <div>
          <h1 className="text-h1" style={{ fontSize: '1.75rem' }}>Visão da Equipe</h1>
          <p className="text-muted">Acompanhamento em tempo real (TI - Desenvolvimento)</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
            Filtros
          </button>
          <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
            Exportar
          </button>
        </div>
      </div>

      {/* Cards de Resumo */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
        {[
          { title: 'Presentes Hoje', value: '42', total: '45', color: 'var(--success)', icon: <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/> },
          { title: 'Atrasos (Semana)', value: '3', color: 'var(--warning)', icon: <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/> },
          { title: 'Faltas', value: '1', color: 'var(--danger)', icon: <path d="M18 6 6 18"/><path d="M6 6l12 12"/> },
          { title: 'Pendentes', value: '5', color: 'var(--info)', icon: <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/><polyline points="10 9 9 9 8 9"/> }
        ].map((kpi, i) => (
          <div key={i} className="glass-panel" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: `${kpi.color}15`, color: kpi.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {kpi.icon}
                </svg>
              </div>
            </div>
            <div>
              <p className="text-muted" style={{ fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.25rem' }}>{kpi.title}</p>
              <h2 className="text-h2" style={{ fontSize: '2rem' }}>
                {kpi.value}
                {kpi.total && <span style={{ fontSize: '1rem', color: 'var(--text-muted)', fontWeight: 400 }}> / {kpi.total}</span>}
              </h2>
            </div>
          </div>
        ))}
      </div>

      {/* Caixa de Entrada de Aprovações */}
      <h3 className="text-h2" style={{ fontSize: '1.25rem', marginTop: '1rem' }}>Aprovações Pendentes</h3>
      <div className="glass-panel" style={{ overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead style={{ background: 'var(--bg-main)', borderBottom: '1px solid var(--border-color)' }}>
            <tr>
              <th style={{ padding: '1rem 1.5rem', fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-muted)' }}>Colaborador</th>
              <th style={{ padding: '1rem 1.5rem', fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-muted)' }}>Tipo</th>
              <th style={{ padding: '1rem 1.5rem', fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-muted)' }}>Data</th>
              <th style={{ padding: '1rem 1.5rem', fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-muted)' }}>Ações</th>
            </tr>
          </thead>
          <tbody>
            {[
              { nome: 'Carlos Mendes', cargo: 'Desenvolvedor Frontend', tipo: 'Esquecimento', data: '22/05 - Saída', avatar: 'CM' },
              { nome: 'Ana Beatriz', cargo: 'Designer UX', tipo: 'Atestado Médico', data: '20/05 (Dia Inteiro)', avatar: 'AB' },
              { nome: 'Roberto Alves', cargo: 'QA Tester', tipo: 'Hora Extra', data: '19/05 (+2h30)', avatar: 'RA' },
            ].map((item, i) => (
              <tr key={i} style={{ borderBottom: i !== 2 ? '1px solid var(--border-color)' : 'none' }}>
                <td style={{ padding: '1rem 1.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 600 }}>{item.avatar}</div>
                    <div>
                      <p style={{ fontWeight: 500, fontSize: '0.875rem' }}>{item.nome}</p>
                      <p className="text-muted" style={{ fontSize: '0.75rem' }}>{item.cargo}</p>
                    </div>
                  </div>
                </td>
                <td style={{ padding: '1rem 1.5rem' }}>
                  <span className={`status-badge ${item.tipo === 'Atestado Médico' ? 'danger' : item.tipo === 'Esquecimento' ? 'warning' : 'info'}`}>
                    {item.tipo}
                  </span>
                </td>
                <td style={{ padding: '1rem 1.5rem', fontSize: '0.875rem' }}>{item.data}</td>
                <td style={{ padding: '1rem 1.5rem' }}>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button style={{ padding: '0.35rem 0.75rem', fontSize: '0.75rem', borderRadius: 'var(--radius-sm)', background: 'var(--success)', color: 'white', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg> Aprovar
                    </button>
                    <button className="btn-secondary" style={{ padding: '0.35rem 0.75rem', fontSize: '0.75rem', borderRadius: 'var(--radius-sm)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      Revisar
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}
