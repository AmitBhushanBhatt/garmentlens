import { UploadZone } from "./components/UploadZone";
import { GarmentList } from "./components/GarmentList";
import { useGarments } from "./api/useGarments";

export default function App() {
  const { garments, error, refresh } = useGarments();

  return (
    <div className="app">
      <header className="header">
        <h1 className="logo">GarmentLens</h1>
        <p className="tagline">Intake · Classify · Track</p>
      </header>

      <main className="main">
        <section className="upload-section">
          <UploadZone onUploaded={refresh} />
        </section>

        <section className="list-section">
          <div className="list-header">
            <h2 className="list-title">Intake Queue</h2>
            <span className="count-badge">{garments.length}</span>
          </div>
          {error && <p className="server-error">{error}</p>}
          <GarmentList garments={garments} onUpdated={refresh} />
        </section>
      </main>
    </div>
  );
}
