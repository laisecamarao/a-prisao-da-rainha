/*
  TV: componente que desenha a moldura e reserva a área da tela.
  Tudo que for passado dentro dele (children) aparece dentro da tela da TV.
  Assim, todas as telas (inicial, fases e fim) usam a mesma moldura.
*/
export default function TV({ children }) {
  return (
    <div className="tv">
      {/* a tela em si: é ela que tem a proporção 4:3 */}
      <div className="tela-tv">{children}</div>
    </div>
  );
}