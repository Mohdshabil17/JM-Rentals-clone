import { useEffect, useState } from 'react';
import { getServices } from '../../services/servicesService';
import { getProjects } from '../../services/projectsService';
import { getPartners } from '../../services/partnersService';
import { getContactMessages } from '../../services/contactService';
import './AdminDashboard.css';

export default function AdminDashboard() {
  const [counts, setCounts] = useState({ services: 0, projects: 0, partners: 0, unread: 0 });

  useEffect(() => {
    Promise.all([
      getServices().catch(() => []),
      getProjects().catch(() => []),
      getPartners().catch(() => []),
      getContactMessages({ unread_only: true }).catch(() => []),
    ]).then(([services, projects, partners, messages]) => {
      setCounts({
        services: services.length,
        projects: projects.length,
        partners: partners.length,
        unread: messages.length,
      });
    });
  }, []);

  const cards = [
    { label: 'Services', value: counts.services },
    { label: 'Projects', value: counts.projects },
    { label: 'Partner Logos', value: counts.partners },
    { label: 'Unread Messages', value: counts.unread },
  ];

  return (
    <div>
      <h1>Dashboard</h1>
      <div className="admin-dashboard__grid">
        {cards.map((c) => (
          <div key={c.label} className="admin-dashboard__card">
            <span className="admin-dashboard__value">{c.value}</span>
            <span className="admin-dashboard__label">{c.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
