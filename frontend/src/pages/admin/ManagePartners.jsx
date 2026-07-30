import { useEffect, useState } from 'react';
import DataTable from '../../components/ui/DataTable';
import Button from '../../components/common/Button';
import { getPartners, createPartner, updatePartner, deletePartner } from '../../services/partnersService';
import './ManageAdminResource.css';

const emptyForm = { name: '', logo_url: '', website_url: '', category: 'partnership', display_order: 0, is_active: true };

export default function ManagePartners() {
  const [partners, setPartners] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  function refresh() {
    getPartners().then(setPartners).catch(() => {});
  }
  useEffect(refresh, []);

  function startEdit(row) {
    setEditingId(row.id);
    setForm({
      name: row.name, logo_url: row.logo_url, website_url: row.website_url || '',
      category: row.category, display_order: row.display_order, is_active: row.is_active,
    });
    setShowForm(true);
  }
  function startCreate() {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (editingId) await updatePartner(editingId, form);
    else await createPartner(form);
    setShowForm(false);
    refresh();
  }

  async function handleDelete(row) {
    if (!confirm(`Remove "${row.name}"?`)) return;
    await deletePartner(row.id);
    refresh();
  }

  return (
    <div>
      <div className="admin-resource__header">
        <h1>Partner &amp; Client Logos</h1>
        <Button onClick={startCreate} icon={false} variant="primary">+ Add Logo</Button>
      </div>

      {showForm && (
        <form className="admin-resource__form" onSubmit={handleSubmit}>
          <label>Name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></label>
          <label>Logo URL<input value={form.logo_url} onChange={(e) => setForm({ ...form, logo_url: e.target.value })} required /></label>
          <label>Website URL<input value={form.website_url} onChange={(e) => setForm({ ...form, website_url: e.target.value })} /></label>
          <label>
            Category
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              <option value="partnership">Partnership (top strip)</option>
              <option value="vision_2030">Vision 2030 (bottom strip)</option>
              <option value="client">Client</option>
            </select>
          </label>
          <div className="admin-resource__form-actions">
            <Button type="submit" variant="primary" icon={false}>{editingId ? 'Save Changes' : 'Create'}</Button>
            <Button type="button" variant="outline" icon={false} onClick={() => setShowForm(false)}>Cancel</Button>
          </div>
        </form>
      )}

      <DataTable
        columns={[
          { key: 'name', label: 'Name' },
          { key: 'category', label: 'Category' },
          { key: 'display_order', label: 'Order' },
          { key: 'is_active', label: 'Active', render: (r) => (r.is_active ? 'Yes' : 'No') },
        ]}
        rows={partners}
        onEdit={startEdit}
        onDelete={handleDelete}
        emptyMessage="No partner logos yet — add your first one above."
      />
    </div>
  );
}
