import type { Obra } from "@/services/obras";

// Cartazes das obras sem imagem cadastrada na API.
const cartazes = new Map<string, string>([
  ["capitao-america-o-primeiro-vingador", "https://upload.wikimedia.org/wikipedia/en/3/37/Captain_America_The_First_Avenger_poster.jpg"],
  ["homem-de-ferro", "https://upload.wikimedia.org/wikipedia/en/0/02/Iron_Man_%282008_film%29_poster.jpg"],
  ["thor", "https://upload.wikimedia.org/wikipedia/en/9/95/Thor_%28film%29_poster.jpg"],
  ["os-vingadores", "https://upload.wikimedia.org/wikipedia/en/8/8a/The_Avengers_%282012_film%29_poster.jpg"],
  ["capitao-america-2-o-soldado-invernal", "https://upload.wikimedia.org/wikipedia/en/9/9e/Captain_America_The_Winter_Soldier_poster.jpg"],
  ["guardioes-da-galaxia", "https://upload.wikimedia.org/wikipedia/en/3/33/Guardians_of_the_Galaxy_%28film%29_poster.jpg"],
  ["vingadores-era-de-ultron", "https://upload.wikimedia.org/wikipedia/en/f/ff/Avengers_Age_of_Ultron_poster.jpg"],
  ["homem-formiga", "https://upload.wikimedia.org/wikipedia/en/1/12/Ant-Man_%28film%29_poster.jpg"],
  ["capitao-america-guerra-civil", "https://upload.wikimedia.org/wikipedia/en/5/53/Captain_America_Civil_War_poster.jpg"],
  ["doutor-estranho", "https://upload.wikimedia.org/wikipedia/en/a/a1/Doctor_Strange_%282016_film%29_poster.jpg"],
  ["homem-aranha-de-volta-ao-lar", "https://upload.wikimedia.org/wikipedia/en/f/f9/Spider-Man_Homecoming_poster.jpg"],
  ["thor-ragnarok", "https://upload.wikimedia.org/wikipedia/en/7/7d/Thor_Ragnarok_poster.jpg"],
  ["pantera-negra", "https://upload.wikimedia.org/wikipedia/en/d/d6/Black_Panther_%28film%29_poster.jpg"],
  ["vingadores-guerra-infinita", "https://upload.wikimedia.org/wikipedia/en/4/4d/Avengers_Infinity_War_poster.jpg"],
  ["homem-formiga-e-a-vespa", "https://upload.wikimedia.org/wikipedia/en/2/2c/Ant-Man_and_the_Wasp_poster.jpg"],
  ["capita-marvel", "https://upload.wikimedia.org/wikipedia/en/4/4e/Captain_Marvel_%28film%29_poster.jpg"],
  ["vingadores-ultimato", "https://upload.wikimedia.org/wikipedia/en/0/0d/Avengers_Endgame_poster.jpg"],
  ["wandavision-temporada-1", "https://static.tvmaze.com/uploads/images/medium_portrait/295/738028.jpg"],
  ["falcao-e-o-soldado-invernal-temporada-1", "https://static.tvmaze.com/uploads/images/medium_portrait/295/739854.jpg"],
  ["loki-temporada-1", "https://upload.wikimedia.org/wikipedia/en/c/c9/Loki_season_1_poster.jpeg"],
  ["shang-chi-e-a-lenda-dos-dez-aneis", "https://upload.wikimedia.org/wikipedia/en/7/74/Shang-Chi_and_the_Legend_of_the_Ten_Rings_poster.jpeg"],
  ["homem-aranha-sem-volta-para-casa", "https://upload.wikimedia.org/wikipedia/en/0/00/Spider-Man_No_Way_Home_poster.jpg"],
  ["doutor-estranho-no-multiverso-da-loucura", "https://upload.wikimedia.org/wikipedia/en/1/17/Doctor_Strange_in_the_Multiverse_of_Madness_poster.jpg"],
  ["pantera-negra-wakanda-para-sempre", "https://upload.wikimedia.org/wikipedia/en/3/3b/Black_Panther_Wakanda_Forever_poster.jpg"],
  ["homem-formiga-e-a-vespa-quantumania", "https://upload.wikimedia.org/wikipedia/en/3/30/Ant-Man_and_the_Wasp_Quantumania_poster.jpg"],
  ["loki-temporada-2", "https://upload.wikimedia.org/wikipedia/en/4/4b/Loki_season_2_poster.jpg"],
  ["as-marvels", "https://upload.wikimedia.org/wikipedia/en/7/7a/The_Marvels_poster.jpg"],
  ["x-men", "https://upload.wikimedia.org/wikipedia/en/8/81/X-MenfilmPoster.jpg"],
  ["x-men-2", "https://upload.wikimedia.org/wikipedia/en/3/3e/X2_poster.jpg"],
  ["deadpool-e-wolverine", "https://upload.wikimedia.org/wikipedia/en/4/4c/Deadpool_%26_Wolverine_poster.jpg"],
  ["capitao-america-admiravel-mundo-novo", "https://upload.wikimedia.org/wikipedia/en/a/a4/Captain_America_Brave_New_World_poster.jpg"],
  ["thunderbolts", "https://upload.wikimedia.org/wikipedia/en/9/90/Thunderbolts%2A_poster.jpg"],
  ["quarteto-fantastico-primeiros-passos", "https://upload.wikimedia.org/wikipedia/en/1/13/The_Fantastic_Four_First_Steps_poster.jpg"],
  ["homem-aranha-um-novo-dia", "https://upload.wikimedia.org/wikipedia/en/9/9a/Spider-Man_Brand_New_Day_poster.jpg"],
]);

export function obterCartaz(slug: string, imagemUrl: string | null) {
  return imagemUrl?.trim() || cartazes.get(slug) || null;
}

export function comCartaz(obra: Obra): Obra {
  return { ...obra, imagemUrl: obterCartaz(obra.slug, obra.imagemUrl) };
}
