import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { FaArrowLeft, FaRotateLeft } from "react-icons/fa6";
import CollectionEditor from "../components/ui/CollectionEditor";
import { usePortfolioStore } from "../hooks/usePortfolioStore";

const projectFields = [
  { name: "title", label: "Title", required: true },
  { name: "type", label: "Type", required: true },
  { name: "period", label: "Period", required: true },
  { name: "description", label: "Short description", kind: "textarea", required: true, fullWidth: true },
  { name: "detail", label: "Detailed brief", kind: "textarea", rows: 5, required: true, fullWidth: true },
  { name: "tools", label: "Tools (comma separated)", kind: "list", required: true, fullWidth: true },
  { name: "outcome", label: "Outcome", kind: "textarea", required: true, fullWidth: true },
  { name: "image", label: "Image URL or asset path", required: true, fullWidth: true },
  { name: "posterFile", label: "Poster/PDF URL", required: true, fullWidth: true },
  { name: "highlights", label: "Highlights (comma separated)", kind: "list", required: true, fullWidth: true }
];

const conferenceFields = [
  { name: "title", label: "Title", required: true },
  { name: "host", label: "Host", required: true },
  { name: "date", label: "Date", required: true },
  { name: "location", label: "Location", required: true },
  { name: "city", label: "City", required: true },
  { name: "description", label: "Description", kind: "textarea", required: true, fullWidth: true },
  { name: "mapX", label: "Map X %", kind: "number", step: "1", required: true },
  { name: "mapY", label: "Map Y %", kind: "number", step: "1", required: true }
];

const experienceFields = [
  { name: "title", label: "Title", required: true },
  { name: "organization", label: "Organization", required: true },
  { name: "period", label: "Period", required: true },
  { name: "location", label: "Location", required: true },
  { name: "summary", label: "Summary", kind: "textarea", required: true, fullWidth: true },
  { name: "responsibilities", label: "Responsibilities (comma separated)", kind: "list", required: true, fullWidth: true },
  { name: "impact", label: "Impact", kind: "textarea", required: true, fullWidth: true },
  { name: "skills", label: "Skills (comma separated)", kind: "list", required: true, fullWidth: true }
];

export default function AdminPage() {
  const { portfolio, addItem, updateItem, deleteItem, resetPortfolio } = usePortfolioStore();

  return (
    <>
      <Helmet>
        <title>Admin Console | Suraj Rishab Kumar Portfolio</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <main className="min-h-screen px-4 py-8 sm:px-6">
        <div className="section-shell">
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <span className="pill">Hidden Admin Route</span>
              <h1 className="mt-4 font-display text-4xl font-bold">Portfolio content console</h1>
              <p className="mt-3 max-w-3xl muted-copy">
                Add, edit, and delete projects, conferences, and experiences. Changes are stored in browser LocalStorage and appear on the public site immediately.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link to="/" className="btn-secondary">
                <FaArrowLeft />
                Back to portfolio
              </Link>
              <button type="button" onClick={resetPortfolio} className="btn-primary">
                <FaRotateLeft />
                Reset defaults
              </button>
            </div>
          </div>

          <div className="grid gap-6">
            <CollectionEditor
              title="Projects manager"
              description="Use this to publish new projects, posters, or research briefs."
              items={portfolio.projects}
              fields={projectFields}
              onCreate={(payload) => addItem("projects", payload)}
              onUpdate={(id, payload) => updateItem("projects", id, payload)}
              onDelete={(id) => deleteItem("projects", id)}
              cardPreview={(item) => `${item.type} • ${item.period}`}
              fromItem={(item) => ({
                title: item.title,
                type: item.type,
                period: item.period,
                description: item.description,
                detail: item.detail,
                tools: item.tools.join(", "),
                outcome: item.outcome,
                image: item.image,
                posterFile: item.posterFile,
                highlights: item.highlights.join(", ")
              })}
            />

            <CollectionEditor
              title="Conferences manager"
              description="Add workshops, symposia, and conference participation records."
              items={portfolio.conferences}
              fields={conferenceFields}
              onCreate={(payload) =>
                addItem("conferences", {
                  title: payload.title,
                  host: payload.host,
                  date: payload.date,
                  location: payload.location,
                  city: payload.city,
                  description: payload.description,
                  coordinates: {
                    x: payload.mapX,
                    y: payload.mapY
                  }
                })
              }
              onUpdate={(id, payload) =>
                updateItem("conferences", id, {
                  title: payload.title,
                  host: payload.host,
                  date: payload.date,
                  location: payload.location,
                  city: payload.city,
                  description: payload.description,
                  coordinates: {
                    x: payload.mapX,
                    y: payload.mapY
                  }
                })
              }
              onDelete={(id) => deleteItem("conferences", id)}
              cardPreview={(item) => `${item.date} • ${item.location}`}
              fromItem={(item) => ({
                title: item.title,
                host: item.host,
                date: item.date,
                location: item.location,
                city: item.city,
                description: item.description,
                mapX: item.coordinates.x,
                mapY: item.coordinates.y
              })}
            />

            <CollectionEditor
              title="Experiences manager"
              description="Maintain internships, assistantships, and research roles."
              items={portfolio.experiences}
              fields={experienceFields}
              onCreate={(payload) => addItem("experiences", payload)}
              onUpdate={(id, payload) => updateItem("experiences", id, payload)}
              onDelete={(id) => deleteItem("experiences", id)}
              cardPreview={(item) => `${item.organization} • ${item.period}`}
              fromItem={(item) => ({
                title: item.title,
                organization: item.organization,
                period: item.period,
                location: item.location,
                summary: item.summary,
                responsibilities: item.responsibilities.join(", "),
                impact: item.impact,
                skills: item.skills.join(", ")
              })}
            />
          </div>
        </div>
      </main>
    </>
  );
}
