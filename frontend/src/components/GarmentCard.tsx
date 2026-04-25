import { useState } from "react";
import { patchGarment, type Garment, type ClassificationFields } from "../api/garments";

interface Props {
  garment: Garment;
  onUpdated: () => void;
}

const FIELDS: (keyof ClassificationFields)[] = ["type", "damage", "material", "complexity"];

export function GarmentCard({ garment, onUpdated }: Props) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<ClassificationFields>({
    type: garment.type,
    damage: garment.damage,
    material: garment.material,
    complexity: garment.complexity,
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSave() {
    setSaving(true);
    setError(null);
    try {
      await patchGarment(garment.id, draft);
      setEditing(false);
      onUpdated();
    } catch {
      setError("Save failed. Try again.");
    } finally {
      setSaving(false);
    }
  }

  function handleCancel() {
    setDraft({
      type: garment.type,
      damage: garment.damage,
      material: garment.material,
      complexity: garment.complexity,
    });
    setEditing(false);
    setError(null);
  }

  const date = new Date(garment.created_at).toLocaleString();

  return (
    <article className="garment-card">
      <div className="garment-image-wrap">
        <img src={garment.image_url} alt={garment.type} className="garment-image" />
      </div>

      <div className="garment-info">
        <time className="garment-date">{date}</time>

        {editing ? (
          <div className="garment-fields">
            {FIELDS.map((field) => (
              <label key={field} className="field-row">
                <span className="field-label">{field}</span>
                <input
                  className="field-input"
                  value={draft[field] ?? ""}
                  onChange={(e) => setDraft((d) => ({ ...d, [field]: e.target.value }))}
                />
              </label>
            ))}
            {error && <p className="card-error">{error}</p>}
            <div className="card-actions">
              <button className="btn btn-save" onClick={handleSave} disabled={saving}>
                {saving ? "Saving…" : "Save"}
              </button>
              <button className="btn btn-cancel" onClick={handleCancel} disabled={saving}>
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div className="garment-fields">
            {FIELDS.map((field) => (
              <div key={field} className="field-row">
                <span className="field-label">{field}</span>
                <span className="field-value">{garment[field]}</span>
              </div>
            ))}
            <div className="card-actions">
              <button className="btn btn-edit" onClick={() => setEditing(true)}>
                Override
              </button>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
