type MarcadorObraProps = {
  titulo: string;
};

export function MarcadorObra({ titulo }: MarcadorObraProps) {
  return <button type="button">{titulo}</button>;
}