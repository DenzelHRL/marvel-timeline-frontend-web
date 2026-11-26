import { MarcadorObra } from "../../../components/mapa/MarcadorObra";

export default function MapaPage() {
  return (
    <main>
      <h1>Mapa do Multiverso</h1>
      <MarcadorObra titulo="Homem de Ferro" />
      <MarcadorObra titulo="Vingadores: Guerra Infinita" />
    </main>
  );
}