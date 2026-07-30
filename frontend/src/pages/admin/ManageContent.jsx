import { useEffect, useState } from 'react';
import Button from '../../components/common/Button';
import { getSiteContent, upsertSiteContent } from '../../services/contentService';
import './ManageAdminResource.css';

// The editable homepage text blocks, grouped by section — mirrors SiteContent(section, key).
const FIELDS = [
  { section: 'hero', key: 'heading', label: 'Hero Heading' },
  { section: 'hero', key: 'cta_label', label: 'Hero CTA Label' },
  { section: 'about', key: 'heading', label: 'About Heading' },
  { section: 'about', key: 'body', label: 'About Body' },
  { section: 'sustainability', key: 'heading', label: 'Sustainability Heading' },
  { section: 'sustainability', key: 'body', label: 'Sustainability Body' },
  { section: 'footer', key: 'phone', label: 'Footer Phone' },
  { section: 'footer', key: 'email', label: 'Footer Email' },
  { section: 'footer', key: 'address', label: 'Footer Address' },
];

export default function ManageContent() {
  const [values, setValues] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getSiteContent().then((rows) => {
      const map = {};
      rows.forEach((r) => { map[`${r.section}.${r.key}`] = r.value; });
      setValues(map);
    }).catch(() => {});
  }, []);

  function handleChange(section, key, value) {
    setValues((prev) => ({ ...prev, [`${section}.${key}`]: value }));
  }

  async function handleSave() {
    setSaving(true);
    try {
      await Promise.all(
        FIELDS.map((f) =>
          upsertSiteContent({ section: f.section, key: f.key, value: values[`${f.section}.${f.key}`] || '' })
        )
      );
    } finally {
      setSaving(false);
    }
  }

  const sections = [...new Set(FIELDS.map((f) => f.section))];

  return (
    <div>
      <div className="admin-resource__header">
        <h1>Homepage Content</h1>
        <Button onClick={handleSave} icon={false} variant="primary">{saving ? 'Saving…' : 'Save All'}</Button>
      </div>

      {sections.map((section) => (
        <div key={section} className="admin-resource__form" style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ textTransform: 'capitalize', margin: 0 }}>{section}</h3>
          {FIELDS.filter((f) => f.section === section).map((f) => (
            <label key={f.key}>
              {f.label}
              <textarea
                rows={2}
                value={values[`${f.section}.${f.key}`] || ''}
                onChange={(e) => handleChange(f.section, f.key, e.target.value)}
              />
            </label>
          ))}
        </div>
      ))}
    </div>
  );
}
