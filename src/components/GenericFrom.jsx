import React from 'react'

const GenericFrom = ({ data, fields, onChange, onBack, onSave, isEditing }) => {
  const handleSubmit = e => {
    e.preventDefault()
    onSave()
  }

  return (
    <div className="form-shell">
      <form onSubmit={handleSubmit} className="form-grid">
        {fields.map(field => {
          const { key, label, type, disabled } = field
          const lockField = !isEditing || disabled

          return (
            <div key={key} className="form-row">
              <label className="field-label">{label}</label>

              {type === 'select' ? (
                <select
                  className="select"
                  value={
                    data[key] && typeof data[key] === 'object'
                      ? data[key]._id || data[key].id
                      : data[key] || ''
                  }
                  onChange={e => onChange(key, e.target.value)}
                  disabled={lockField}
                  required
                >
                  <option value="">Selecciona una opción</option>
                  {field.options &&
                    field.options.map((opt, index) => (
                      <option
                        key={opt[field.optionValue] || index}
                        value={opt[field.optionValue]}
                      >
                        {opt[field.optionLabel]}
                      </option>
                    ))}
                </select>
              ) : type === 'textarea' ? (
                <textarea
                  className="textarea"
                  value={data[key] || ''}
                  onChange={e => onChange(key, e.target.value)}
                  required
                  readOnly={lockField}
                />
              ) : (
                <input
                  className="input"
                  type={type || 'text'}
                  value={data[key] || ''}
                  onChange={e => onChange(key, e.target.value)}
                  required
                  readOnly={lockField}
                />
              )}
            </div>
          )
        })}
        <div className="app-actions">
          {isEditing && (
            <button className="btn btn-primary" type="submit">
              <i className="fas fa-save" />
              Guardar Cambios
            </button>
          )}
          <button className="btn btn-ghost" type="button" onClick={onBack}>
            <i className="fas fa-arrow-left" />
            Volver
          </button>
        </div>
      </form>
    </div>
  )
}

export default GenericFrom
