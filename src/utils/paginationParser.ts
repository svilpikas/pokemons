export const paginationParser = (next: string | null, previous: string | null, defaultLimit: number = 10) => {
  const urlString = next || previous;

  if (!urlString) {
    return { limit: defaultLimit, page: 1 };
  }

  try {
    const url = new URL(urlString);
    const limit = parseInt(url.searchParams.get('limit') || `${defaultLimit}`, 10);
    const offset = parseInt(url.searchParams.get('offset') || `${defaultLimit}`, 10);

    return {
      limit,
      page: offset / limit,
    };
  } catch (e) {
    console.error('Error parsing pagination url', e);
    return { limit: 20, page: 1 };
  }
};
