// Town-hall contact details, shared by /mairie and the footer.

export const address = {
  label: '530 route du Bourg, 46150 Pontcirq',
  href: 'geo:44.5476,1.2628?q=530+route+du+Bourg%2C+46150+Pontcirq',
};

export const phone = {
  label: '05 65 36 24 78',
  href: 'tel:+33565362478',
};

export const email = {
  label: 'contact@mairie-de-pontcirq.fr',
  href: 'mailto:contact@mairie-de-pontcirq.fr',
};

// Contact for associations (listing on /vie-locale, events on /actualites).
export const assosEmail = {
  label: 'assos@mairie-de-pontcirq.fr',
  href: 'mailto:assos@mairie-de-pontcirq.fr',
};

export const CLOSED = 'Fermé';

export const hours = [
  { day: 'Lundi', label: CLOSED },
  { day: 'Mardi', label: '14h – 17h' },
  { day: 'Mercredi', label: CLOSED },
  { day: 'Jeudi', label: CLOSED },
  { day: 'Vendredi', label: '9h – 12h' },
];

export const openingHours = hours.filter((h) => h.label !== CLOSED);
