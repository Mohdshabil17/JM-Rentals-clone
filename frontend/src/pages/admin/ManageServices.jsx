import { useEffect, useState } from 'react';
import DataTable from '../../components/ui/DataTable';
import Button from '../../components/common/Button';
import {
  getServices, createService, updateService, deleteService,
} from '../../services/servicesService';
import './ManageAdminResource.css';

const emptyForm = { title: '', short_description: '', description: '', is_published: true, display_order: 0 };

export default function ManageServices() {
  const [services, setServices] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  function refresh() {
    getServices().then(setServices).catch(() => {});
  }

  useEffect(refresh, []);

  function startEdit(row) {
    setEditingId(row.id);
    setForm({
      title: row.title,
      short_description: row.short_description || '',
      description: row.description || '',
      is_published: row.is_published,
      display_order: row.display_order,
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
    if (editingId) {
      await updateService(editingId, form);
    } else {
      await createService(form);
    }
    setShowForm(false);
    refresh();
  }

  async function handleDelete(row) {
    if (!confirm(`Delete "${row.title}"?`)) return;
    await deleteService(row.id);
    refresh();
  }

  return (
    <div>
      <div className="admin-resource__header">
        <h1>Services</h1>
        <Button onClick={startCreate} icon={false} variant="primary">+ Add Service</Button>
      </div>

      {showForm && (
        <form className="admin-resource__form" onSubmit={handleSubmit}>
          <label>
            Title
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          </label>
          <label>
            Short Description
            <input value={form.short_description} onChange={(e) => setForm({ ...form, short_description: e.target.value })} />
          </label>
          <label>
            Full Description
            <textarea rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </label>
          <label className="admin-resource__checkbox">
            <input type="checkbox" checked={form.is_published} onChange={(e) => setForm({ ...form, is_published: e.target.checked })} />
            Published
          </label>
          <div className="admin-resource__form-actions">
            <Button type="submit" variant="primary" icon={false}>{editingId ? 'Save Changes' : 'Create'}</Button>
            <Button type="button" variant="outline" icon={false} onClick={() => setShowForm(false)}>Cancel</Button>
          </div>
        </form>
      )}

      <DataTable
        columns={[
          { key: 'title', label: 'Title' },
          { key: 'slug', label: 'Slug' },
          { key: 'is_published', label: 'Published', render: (r) => (r.is_published ? 'Yes' : 'No') },
          { key: 'display_order', label: 'Order' },
        ]}
        rows={services}
        onEdit={startEdit}
        onDelete={handleDelete}
        emptyMessage="No services yet — add your first one above."
      />
    </div>
  );
}
