import { type Garment } from "../api/garments";
import { GarmentCard } from "./GarmentCard";

interface Props {
  garments: Garment[];
  onUpdated: () => void;
}

export function GarmentList({ garments, onUpdated }: Props) {
  if (garments.length === 0) {
    return <p className="empty-state">No garments yet — upload one above.</p>;
  }

  return (
    <section className="garment-list">
      {garments.map((g) => (
        <GarmentCard key={g.id} garment={g} onUpdated={onUpdated} />
      ))}
    </section>
  );
}
