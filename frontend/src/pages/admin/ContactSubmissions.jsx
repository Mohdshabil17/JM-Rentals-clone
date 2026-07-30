import { useEffect, useState } from 'react';
import DataTable from '../../components/ui/DataTable';
import { getContactMessages, markMessageRead, deleteMessage } from '../../services/contactService';
import './ManageAdminResource.css';

export default function ContactSubmissions() {
  const [messages, setMessages] = useState([]);
  const [unreadOnly, setUnreadOnly] = useState(false);

  function refresh() {
    getContactMessages({ unread_only: unreadOnly }).then(setMessages).catch(() => {});
  }
  useEffect(refresh, [unreadOnly]);

  async function handleRead(row) {
    await markMessageRead(row.id);
    refresh();
  }

  async function handleDelete(row) {
    if (!confirm(`Delete message from "${row.name}"?`)) return;
    await deleteMessage(row.id);
    refresh();
  }

  return (
    <div>
      <div className="admin-resource__header">
        <h1>Contact Submissions</h1>
        <label style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', fontSize: '0.9rem' }}>
          <input type="checkbox" checked={unreadOnly} onChange={(e) => setUnreadOnly(e.target.checked)} />
          Unread only
        </label>
      </div>

      <DataTable
        columns={[
          { key: 'name', label: 'Name' },
          { key: 'email', label: 'Email' },
          { key: 'subject', label: 'Subject' },
          { key: 'is_quote_request', label: 'Type', render: (r) => (r.is_quote_request ? 'Quote Request' : 'General') },
          { key: 'is_read', label: 'Status', render: (r) => (r.is_read ? 'Read' : 'Unread') },
        ]}
        rows={messages}
        onEdit={(row) => !row.is_read && handleRead(row)}
        onDelete={handleDelete}
        emptyMessage="No contact submissions yet."
      />
    </div>
  );
}
