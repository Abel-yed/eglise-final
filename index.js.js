export default function Accueil() {
  return (
    <div style={{ padding: '50px', fontFamily: 'Arial', textAlign: 'center' }}>
      <h1>⛪ Gestion de l&apos;Église</h1>
      <p>L&apos;application fonctionne !</p>
      <a href="/caisse" style={{ color: 'blue', fontSize: '20px' }}>💰 Aller au journal de caisse</a>
      <br />
      <a href="/predications" style={{ color: 'green', fontSize: '20px' }}>📖 Aller aux prédications</a>
    </div>
  );
}