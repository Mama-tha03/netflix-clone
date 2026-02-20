export const mockCategories = {
  originals: Array(15).fill().map((_, i) => ({
    id: i,
    title: "Original Movie " + i,
    image: "https://via.placeholder.com/300x450",
  })),
  trending: Array(15).fill().map((_, i) => ({
    id: i,
    title: "Trending Movie " + i,
    image: "https://via.placeholder.com/300x450",
  })),
};
