import { useEffect, useState } from "react";
import {
  fetchDesks,
  fetchFreeDesks,
  addDesk,
  editDesk,
  removeDesk,
} from "../services/deskService";
import { readError } from "../api/api";

const emptyDraft = { deskNumber: "", name: "" };

function DeskPage() {
  const [rows, setRows] = useState([]);
  const [mode, setMode] = useState("all");
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState(null);
  const [draft, setDraft] = useState(emptyDraft);
  const [editingId, setEditingId] = useState(null);

  // mode is "all" or "free", it decides which endpoint we call
  async function loadRows(which) {
    try {
      const res = which === "free" ? await fetchFreeDesks() : await fetchDesks();
      setRows(res.data);
      setMode(which);
    } catch (err) {
      setNotice({ kind: "bad", text: readError(err) });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadRows("all");
  }, []);

  function handleChange(e) {
    setDraft({ ...draft, [e.target.name]: e.target.value });
  }

  function clearForm() {
    setDraft(emptyDraft);
    setEditingId(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    // an input always gives text, so the number is converted here
    const data = { deskNumber: Number(draft.deskNumber), name: draft.name };
    try {
      let res;
      if (editingId) {
        res = await editDesk(editingId, data);
      } else {
        res = await addDesk(data);
      }
      setNotice({ kind: "good", text: res.data });
      clearForm();
      loadRows(mode);
    } catch (err) {
      setNotice({ kind: "bad", text: readError(err) });
    }
  }

  function startEdit(desk) {
    setEditingId(desk.id);
    setDraft({ deskNumber: desk.deskNumber, name: desk.name });
  }

  async function handleDelete(desk) {
    if (!window.confirm("Delete desk " + desk.deskNumber + "?")) {
      return;
    }
    try {
      const res = await removeDesk(desk.id);
      setNotice({ kind: "good", text: res.data });
      loadRows(mode);
    } catch (err) {
      setNotice({ kind: "bad", text: readError(err) });
    }
  }

  return (
    <div>
      <h2>Desks</h2>

      {notice && <div className={"notice " + notice.kind}>{notice.text}</div>}

      <form className="panel" onSubmit={handleSubmit}>
        <label>
          Desk number
          <input
            type="number"
            name="deskNumber"
            value={draft.deskNumber}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Name
          <input name="name" value={draft.name} onChange={handleChange} required />
        </label>
        <button type="submit">{editingId ? "Update" : "Save"}</button>
        {editingId && (
          <button type="button" className="light" onClick={clearForm}>
            Cancel
          </button>
        )}
      </form>

      <div className="toolbar">
        <button
          className={mode === "all" ? "" : "light"}
          onClick={() => loadRows("all")}
        >
          All desks
        </button>
        <button
          className={mode === "free" ? "" : "light"}
          onClick={() => loadRows("free")}
        >
          Free desks
        </button>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Number</th>
              <th>Name</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((desk) => (
              <tr key={desk.id}>
                <td>{desk.deskNumber}</td>
                <td>{desk.name}</td>
                <td>
                  <button className="small" onClick={() => startEdit(desk)}>
                    Edit
                  </button>
                  <button className="small danger" onClick={() => handleDelete(desk)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default DeskPage;