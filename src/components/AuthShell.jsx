export default function AuthShell({ title, lead, subtitle, children }) {
  return (
    <section className="auth">
      <aside className="auth__aside">
        <p className="auth__logo">❦ Книжная лавка</p>
        <h2>{lead}</h2>
        <ul>
          <li>История заказов в одном месте</li>
          <li>Избранные книги всегда под рукой</li>
          <li>Быстрое оформление: данные подставятся сами</li>
        </ul>
      </aside>
      <div className="auth__panel">
        <h1>{title}</h1>
        <p className="muted">{subtitle}</p>
        {children}
      </div>
    </section>
  );
}
