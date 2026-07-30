import { useEffect, useState } from 'react';
import DataTable from '../../components/ui/DataTable';
import Button from '../../components/common/Button';
import { getProjects, createProject, updateProject, deleteProject } from '../../services/projectsService';
import './ManageAdminResource.css';

const emptyForm = { title: '', client_name: '', location: '', sector: '', summary: '', is_featured: false, is_published: true };

export default function ManageProjects() {
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  function refresh() {
    getProjects({ published_only: false }).then(setProjects).catch(() => {});
  }
  useEffect(refresh, []);

  function startEdit(row) {
    setEditingId(row.id);
    setForm({
      title: row.title, client_name: row.client_name || '', location: row.location || '',
      sector: row.sector || '', summary: row.summary || '', is_featured: row.is_featured, is_published: row.is_published,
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
    if (editingId) await updateProject(editingId, form);
    else await createProject(form);
    setShowForm(false);
    refresh();
  }

  async function handleDelete(row) {
    if (!confirm(`Delete "${row.title}"?`)) return;
    await deleteProject(row.id);
    refresh();
  }

  return (
    <div>
      <div className="admin-resource__header">
        <h1>Projects</h1>
        <Button onClick={startCreate} icon={false} variant="primary">+ Add Project</Button>
      </div>

      {showForm && (
        <form className="admin-resource__form" onSubmit={handleSubmit}>
          <label>Title<input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required /></label>
          <label>Client<input value={form.client_name} onChange={(e) => setForm({ ...form, client_name: e.target.value })} /></label>
          <label>Location<input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} /></label>
          <label>Sector<input value={form.sector} onChange={(e) => setForm({ ...form, sector: e.target.value })} /></label>
          <label>Summary<textarea rows={3} value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} /></label>
          <label className="admin-resource__checkbox">
            <input type="checkbox" checked={form.is_featured} onChange={(e) => setForm({ ...form, is_featured: e.target.checked })} /> Featured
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
          { key: 'client_name', label: 'Client' },
          { key: 'sector', label: 'Sector' },
          { key: 'is_featured', label: 'Featured', render: (r) => (r.is_featured ? 'Yes' : 'No') },
        ]}
        rows={projects}
        onEdit={startEdit}
        onDelete={handleDelete}
        emptyMessage="No projects yet — add your first case study above."
      />
    </div>
  );
}
