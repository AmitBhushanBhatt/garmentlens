export interface Garment {
  id: string;
  image_url: string;
  type: string;
  damage: string;
  material: string;
  complexity: string;
  created_at: string;
}

export interface ClassificationFields {
  type?: string;
  damage?: string;
  material?: string;
  complexity?: string;
}

const BASE = "";

export async function uploadGarment(file: File): Promise<Garment> {
  const body = new FormData();
  body.append("image", file);

  const res = await fetch(`${BASE}/upload`, { method: "POST", body });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: "Upload failed" }));
    throw new Error(err.error ?? "Upload failed");
  }
  return res.json();
}

export async function fetchGarments(): Promise<Garment[]> {
  const res = await fetch(`${BASE}/garments`);
  if (!res.ok) throw new Error("Failed to fetch garments");
  return res.json();
}

export async function patchGarment(
  id: string,
  fields: ClassificationFields
): Promise<Garment> {
  const res = await fetch(`${BASE}/garments/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(fields),
  });
  if (!res.ok) throw new Error("Failed to update garment");
  return res.json();
}
