import React, { useState } from 'react';

export default function InlineEditor({ value, onSave, onCancel }) {
  const [draft, setDraft] = useState(value);

  return (
    <form
      className="flex gap-2"
      onSubmit={e => {
        e.preventDefault();
        if (draft.trim()) onSave(draft.trim());
      }}
    >
      <input
        autoFocus
        className="field min-w-0"
        value={draft}
        onChange={e => setDraft(e.target.value)}
        aria-label="Edit day name"
      />

      <button className="btn btn-primary" type="submit">Save</button>
      <button className="btn btn-secondary" type="button" onClick={onCancel}>
        Cancel
      </button>
    </form>
  );
}
