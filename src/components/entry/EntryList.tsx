import { useState } from "react";
import "./entry.css";

interface Entry {
  id: number;
  conteudo: string;
  data: string;
  marcacoes: string[];
  criadoEm: string;
  atualizadoEm: string;
}

interface EntryListProps {
  entries: Entry[];
  loading: boolean;
  onUpdate: (id: number, data: { conteudo?: string; data?: string; marcacoes?: string[] }) => void;
  onDelete: (id: number) => void;
}

function EntryList({ entries, loading, onUpdate, onDelete }: EntryListProps) {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editData, setEditData] = useState<{ conteudo: string; data: string; marcacoes: string[] } | null>(null);

  const handleEdit = (entry: Entry) => {
    setEditingId(entry.id);
    setEditData({
      conteudo: entry.conteudo,
      data: entry.data.split('T')[0],
      marcacoes: entry.marcacoes || [],
    });
  };

  const handleSave = (id: number) => {
    if (editData) {
      onUpdate(id, editData);
      setEditingId(null);
      setEditData(null);
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditData(null);
  };

  // Função melhorada para formatar data no padrão brasileiro
  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    
    // Pegar apenas a parte da data (YYYY-MM-DD), ignorando hora/timezone
    const datePart = dateString.split('T')[0];
    const [year, month, day] = datePart.split('-');
    
    // Retornar no formato DD/MM/YYYY
    return `${day}/${month}/${year}`;
  };

  if (loading) {
    return (
      <div className="entry-list-loading">
        <p>Carregando anotações...</p>
      </div>
    );
  }

  if (entries.length === 0) {
    return (
      <div className="entry-list-empty">
        <p>Nenhuma anotação encontrada para esta data.</p>
      </div>
    );
  }

  return (
    <div className="entry-list">
      {entries.map((entry) => (
        <div key={entry.id} className="entry-card">
          {editingId === entry.id ? (
            <div className="entry-edit-form">
              <div className="form-group">
                <label className="form-label">Data</label>
                <input
                  type="date"
                  value={editData?.data || ''}
                  onChange={(e) => setEditData({ ...editData!, data: e.target.value })}
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Conteúdo</label>
                <textarea
                  value={editData?.conteudo || ''}
                  onChange={(e) => setEditData({ ...editData!, conteudo: e.target.value })}
                  className="form-textarea"
                  rows={6}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Marcações</label>
                <input
                  type="text"
                  value={editData?.marcacoes?.join(', ') || ''}
                  onChange={(e) => setEditData({
                    ...editData!,
                    marcacoes: e.target.value.split(',').map(m => m.trim()).filter(m => m.length > 0)
                  })}
                  className="form-input"
                  placeholder="ex: trabalho, pessoal"
                />
              </div>
              <div className="entry-actions">
                <button onClick={handleCancel} className="cancel-button">Cancelar</button>
                <button onClick={() => handleSave(entry.id)} className="save-button">Salvar</button>
              </div>
            </div>
          ) : (
            <>
              <div className="entry-header">
                <div className="entry-date">{formatDate(entry.data)}</div>
                <div className="entry-actions">
                  <button onClick={() => handleEdit(entry)} className="edit-button">✏️</button>
                  <button onClick={() => onDelete(entry.id)} className="delete-button">🗑️</button>
                </div>
              </div>
              <div className="entry-content">{entry.conteudo}</div>
              {entry.marcacoes && entry.marcacoes.length > 0 && (
                <div className="entry-tags">
                  {entry.marcacoes.map((tag, index) => (
                    <span key={index} className="entry-tag">#{tag}</span>
                  ))}
                </div>
              )}
              <div className="entry-footer">
                <span className="entry-time">
                  Criado em {new Date(entry.criadoEm).toLocaleString('pt-BR')}
                </span>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default EntryList;