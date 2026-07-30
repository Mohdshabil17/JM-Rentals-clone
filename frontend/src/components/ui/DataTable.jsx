import './DataTable.css';

// columns: [{ key, label, render? }]  rows: [{...}]
export default function DataTable({ columns, rows, onEdit, onDelete, emptyMessage = 'No records yet.' }) {
  if (!rows.length) {
    return <p className="data-table__empty">{emptyMessage}</p>;
  }

  return (
    <div className="data-table__wrap">
      <table className="data-table">
        <thead>
          <tr>
            {columns.map((col) => <th key={col.key}>{col.label}</th>)}
            {(onEdit || onDelete) && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              {columns.map((col) => (
                <td key={col.key}>{col.render ? col.render(row) : row[col.key]}</td>
              ))}
              {(onEdit || onDelete) && (
                <td className="data-table__actions">
                  {onEdit && <button onClick={() => onEdit(row)}>Edit</button>}
                  {onDelete && <button className="data-table__delete" onClick={() => onDelete(row)}>Delete</button>}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
