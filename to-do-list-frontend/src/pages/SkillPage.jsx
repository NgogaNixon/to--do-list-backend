import { useEffect, useState } from "react";
import { fetchSkills, addSkill, editSkill, removeSkill } from "../services/skillService";
import { readError } from "../api/api";

function SkillPage() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState(null);
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);

  async function loadRows() {
    try {
      const res = await fetchSkills();
      setRows(res.data);
    } catch (err) {
      setNotice({ kind: "bad", text: readError(err) });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadRows();
  }, []);

  function clearForm() {
    setName("");
    setEditingId(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      let res;
      if (editingId) {
        res = await editSkill(editingId, { name: name });
      } else {
        res = await addSkill({ name: name });
      }
      setNotice({ kind: "good", text: res.data });
      clearForm();
      loadRows();
    } catch (err) {
      setNotice({ kind: "bad", text: readError(err) });
    }
  }

  function startEdit(skill) {
    setEditingId(skill.id);
    setName(skill.name);
  }

  async function handleDelete(skill) {
    if (!window.confirm("Delete the skill " + skill.name + "?")) {
      return;
    }
    try {
      const res = await removeSkill(skill.id);
      setNotice({ kind: "good", text: res.data });
      loadRows();
    } catch (err) {
      setNotice({ kind: "bad", text: readError(err) });
    }
  }

  return (
    <div>
      <h2>Skills</h2>

      {notice && <div className={"notice " + notice.kind}>{notice.text}</div>}

      <form className="panel" onSubmit={handleSubmit}>
        <label>
          Skill name
          <input value={name} onChange={(e) => setName(e.target.value)} required />
        </label>
        <button type="submit">{editingId ? "Update" : "Save"}</button>
        {editingId && (
          <button type="button" className="light" onClick={clearForm}>
            Cancel
          </button>
        )}
      </form>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((skill) => (
              <tr key={skill.id}>
                <td>{skill.name}</td>
                <td>
                  <button className="small" onClick={() => startEdit(skill)}>
                    Edit
                  </button>
                  <button className="small danger" onClick={() => handleDelete(skill)}>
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

export default SkillPage;