import { useState } from "react";
import "./entry.css";

interface EntryFormProps {
  onSubmit: (data: { conteudo: string; data: string; marcacoes: string[] }) => void;
  onCancel: () => void;
  defaultDate?: string;
  initialData?: { conteudo: string; data: string; marcacoes: string[] };
}

function EntryForm({ onSubmit, onCancel, defaultDate, initialData }: EntryFormProps) {
  const [conteudo, setConteudo] = useState(initialData?.conteudo || '');
  const [data, setData] = useState(initialData?.data || defaultDate || new Date().toISOString().split('T')[0]);
  const [marcacoesInput, setMarcacoesInput] = useState(initialData?.marcacoes?.join(', ') || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const marcacoes = marcacoesInput
      .split(',')
      .map(m => m.trim())
      .filter(m => m.length > 0);
    
    onSubmit({ conteudo, data, marcacoes });
    setConteudo('');
    setMarcacoesInput('');
  };

  return (
    <div className="entry-form-card">
      <h3 className="entry-form-title">{initialData ? 'Editar Anotação' : 'Nova Anotação'}</h3>
      <form onSubmit={handleSubmit} className="entry-form">
        <div className="form-group">
          <label htmlFor="data" className="form-label">Data</label>
          <input
            id="data"
            type="date"
            value={data}
            onChange={(e) => setData(e.target.value)}
            required
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label htmlFor="conteudo" className="form-label">Conteúdo</label>
          <textarea
            id="conteudo"
            value={conteudo}
            onChange={(e) => setConteudo(e.target.value)}
            required
            className="form-textarea"
            placeholder="Escreva sua anotação aqui..."
            rows={8}
          />
        </div>

        <div className="form-group">
          <label htmlFor="marcacoes" className="form-label">Marcações (separadas por vírgula)</label>
          <input
            id="marcacoes"
            type="text"
            value={marcacoesInput}
            onChange={(e) => setMarcacoesInput(e.target.value)}
            className="form-input"
            placeholder="ex: trabalho, pessoal, importante"
          />
        </div>

        <div className="form-actions">
          <button type="button" onClick={onCancel} className="cancel-button">
            Cancelar
          </button>
          <button type="submit" className="submit-button">
            {initialData ? 'Atualizar' : 'Salvar'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default EntryForm;

