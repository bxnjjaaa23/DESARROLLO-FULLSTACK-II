export default function LegacyView({ file }) {
  return (
    <div className="container-fluid px-0">
      <iframe
        title={file}
        src={`/legacy/${file}`}
        style={{ border: 0, width: '100%', height: 'calc(100vh - 56px)' }}
      />
    </div>
  )
}
