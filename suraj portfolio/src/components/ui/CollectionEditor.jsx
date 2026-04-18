import { useState } from "react";
import { FaPenToSquare, FaPlus, FaTrashCan } from "react-icons/fa6";

const parseFieldValue = (field, value) => {
  if (field.kind === "list") {
    return value
      .split(",")
      .map((entry) => entry.trim())
      .filter(Boolean);
  }

  if (field.kind === "number") {
    return Number(value);
  }

  return value.trim();
};

const createInitialState = (fields) =>
  fields.reduce((accumulator, field) => ({ ...accumulator, [field.name]: field.defaultValue || "" }), {});

export default function CollectionEditor({
  title,
  description,
  items,
  fields,
  onCreate,
  onUpdate,
  onDelete,
  cardPreview,
  fromItem = null,
  toItem = null
}) {
  const [formState, setFormState] = useState(createInitialState(fields));
  const [editingId, setEditingId] = useState("");

  const resetForm = () => {
    setFormState(createInitialState(fields));
    setEditingId("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const parsed = fields.reduce(
      (accumulator, field) => ({
        ...accumulator,
        [field.name]: parseFieldValue(field, formState[field.name] || "")
      }),
      {}
    );

    const payload = toItem ? toItem(parsed) : parsed;

    if (editingId) {
      onUpdate(editingId, payload);
    } else {
      onCreate(payload);
    }

    resetForm();
  };

  const handleEdit = (item) => {
    const nextState = fromItem
      ? fromItem(item)
      : fields.reduce(
          (accumulator, field) => ({
            ...accumulator,
            [field.name]: Array.isArray(item[field.name]) ? item[field.name].join(", ") : item[field.name] || ""
          }),
          {}
        );

    setFormState(nextState);
    setEditingId(item.id);
  };

  return (
    <section className="glass-card p-6 sm:p-8">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold">{title}</h2>
          <p className="mt-2 muted-copy">{description}</p>
        </div>
        {editingId ? (
          <button type="button" className="btn-secondary" onClick={resetForm}>
            Cancel edit
          </button>
        ) : null}
      </div>

      <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
        {fields.map((field) => (
          <label key={field.name} className={field.fullWidth ? "md:col-span-2" : ""}>
            <span className="mb-2 block text-sm font-medium muted-copy">{field.label}</span>
            {field.kind === "textarea" ? (
              <textarea
                rows={field.rows || 4}
                className="input-shell"
                value={formState[field.name]}
                onChange={(event) => setFormState((current) => ({ ...current, [field.name]: event.target.value }))}
                placeholder={field.placeholder}
                required={field.required}
              />
            ) : (
              <input
                type={field.kind === "number" ? "number" : "text"}
                step={field.step}
                className="input-shell"
                value={formState[field.name]}
                onChange={(event) => setFormState((current) => ({ ...current, [field.name]: event.target.value }))}
                placeholder={field.placeholder}
                required={field.required}
              />
            )}
          </label>
        ))}

        <div className="md:col-span-2">
          <button type="submit" className="btn-primary">
            <FaPlus />
            {editingId ? "Update entry" : "Add entry"}
          </button>
        </div>
      </form>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        {items.map((item) => (
          <article key={item.id} className="rounded-3xl border border-white/10 bg-white/5 p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm soft-copy">{cardPreview(item)}</p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => handleEdit(item)}
                  className="rounded-full border border-white/10 bg-white/5 p-3 transition hover:bg-white/10"
                  aria-label={`Edit ${item.title}`}
                >
                  <FaPenToSquare />
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(item.id)}
                  className="rounded-full border border-rose-400/20 bg-rose-400/10 p-3 text-rose-200 transition hover:bg-rose-400/20"
                  aria-label={`Delete ${item.title}`}
                >
                  <FaTrashCan />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
