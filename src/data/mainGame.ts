const playgamaCatalogId = "p_eb5ee739-3023-44bb-875d-81fe60b91666";

export const mainGame = {
  title: "Going Balls",
  siteName: "Going Balls Online",
  slug: "rolling-balls-sea-race",
  playgamaTitle: "Rolling Balls Sea Race",
  category: "Rolling arcade",
  rating: "4.2",
  source: "Playgama",
  playgamaUrl: "https://playgama.com/game/rolling-balls-sea-race",
  exportUrl: `https://playgama.com/export/game/rolling-balls-sea-race?clid=${playgamaCatalogId}`,
  previewImage: "/going-balls-og.webp",
  iconImage: "/favicon.png",
  description:
    "Roll across narrow sky tracks, manage momentum, collect coins, and stay clear of the water in a Playgama rolling-ball course selected for Going Balls fans.",
  sourceNote:
    "The exact Playgama Going Balls export was country-restricted during validation, so the playable iframe uses Rolling Balls Sea Race as the closest unrestricted Playgama rolling-ball match.",
};

export const makePlaygamaExportUrl = (slug: string) => `https://playgama.com/export/game/${slug}?clid=${playgamaCatalogId}`;
