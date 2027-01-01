import { getCollection } from 'astro:content';

export async function getPortfolioCases() {
  return (await getCollection('portfolio')).sort(
    (a, b) => a.data.order - b.data.order || b.data.date.valueOf() - a.data.date.valueOf(),
  );
}
