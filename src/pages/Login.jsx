import { useState } from 'react'
export default function Login() {
  const [form, setForm] = useState({ email: '', pass: '' })
  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value })
  const onSubmit = e => {
    e.preventDefault()
    if (!form.email || !form.pass) return alert('Completa email y contraseña.')
    alert('Login ok (demo)')
  }
  return (
    <>
      <h2 className="mb-3">Login</h2>
      <form className="row g-3" onSubmit={onSubmit} noValidate>
        <div className="col-12">
          <label className="form-label">Email</label>
          <input type="email" className="form-control" name="email" value={form.email} onChange={onChange} required />
        </div>
        <div className="col-12">
          <label className="form-label">Contraseña</label>
          <input type="password" className="form-control" name="pass" value={form.pass} onChange={onChange} required />
        </div>
        <div className="col-12">
          <button className="btn btn-success">Ingresar</button>
        </div>
      </form>
    </>
  )
}
