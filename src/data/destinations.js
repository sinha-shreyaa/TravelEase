const img = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;
export const heroImage = img('1507525428034-b723cf961d3e', 1920);
export const categories = ['Beach', 'Mountains', 'Adventure', 'Historical'];
const make = (id, name, location, category, price, days, photo, description, highlights, featured = false) => ({
  id, name, location, category, price, days, image: img(photo), description, highlights, featured,
  facilities: ['Hotel stay', 'Daily breakfast', 'Airport transfers', category === 'Historical' ? 'Licensed guide' : 'Trip coordinator'],
});
export const destinations = [
  make('bali', 'Bali', 'Indonesia', 'Beach', 64999, 6, '1537996194471-e657df975ab4', 'Rice terraces, sea temples and warm surf, with a slow pace between Ubud and the southern coast.', ['Tegallalang rice terraces', 'Uluwatu temple at sunset', 'Nusa Penida day trip'], true),
  make('maldives', 'Maldives', 'South Asia', 'Beach', 109999, 5, '1514282401047-d79a71a590e8', 'Overwater villas and clear lagoons for travellers who want to do very little, very well.', ['House reef snorkelling', 'Sandbank picnic', 'Sunset cruise']),
  make('swiss-alps', 'Swiss Alps', 'Switzerland', 'Mountains', 189999, 8, '1530122037265-a5f1f91d3b99', 'Scenic railways, alpine villages and glacier viewpoints across the Bernese Oberland.', ['Jungfraujoch railway', 'Lauterbrunnen valley walk', 'Lake Brienz boat ride'], true),
  make('manali', 'Manali', 'Himachal Pradesh, India', 'Mountains', 18999, 5, '1626621341517-bbf3d9990a23', 'Pine forests, river valleys and high passes within easy reach of a friendly hill town.', ['Solang Valley', 'Atal Tunnel drive', 'Old Manali cafés']),
  make('queenstown', 'Queenstown', 'New Zealand', 'Adventure', 214999, 7, '1589871973318-9ca1258faa5d', 'Bungee jumps, jet boats and fjord day trips around Lake Wakatipu.', ['Kawarau bungee', 'Shotover jet boat', 'Milford Sound cruise']),
  make('machu-picchu', 'Machu Picchu', 'Peru', 'Adventure', 174999, 8, '1587595431973-160d0d94add1', 'Trek through the Sacred Valley to the Inca citadel above the clouds.', ['Sacred Valley tour', 'Guided citadel visit', 'Cusco old town'], true),
  make('agra', 'Taj Mahal', 'Agra, India', 'Historical', 12999, 3, '1564507592333-c60657eea523', 'Mughal architecture at its finest, from the Taj at sunrise to Agra Fort.', ['Sunrise at the Taj', 'Agra Fort', 'Fatehpur Sikri']),
  make('rome', 'Rome', 'Italy', 'Historical', 129999, 6, '1552832230-c0197dd311b5', 'Two thousand years of history on foot, broken up by very good food.', ['Colosseum and Forum', 'Vatican Museums', 'Trastevere food walk']),
];
export const findDestination = (id) => destinations.find((d) => d.id === id);
export const money = (n) => `₹${n.toLocaleString('en-IN')}`;
