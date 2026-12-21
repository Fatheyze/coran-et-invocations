/* Carrousel des modes (accueil) : une bande horizontale de cartes, une par mode.
   Chaque carte donne « C'est pour qui ? » et une « Bon à savoir ». Un glissement suffit pour parcourir.
   Les modes listés sont ceux déjà présents dans l'application. */
'use strict';

const Carrousel = {
  MODES: [
    { titre: 'Alphabet', lien: '#/step/1', emoji: '🔤', pourQui: 'Pour qui part de zéro et veut reconnaître chaque lettre.', astuce: 'Chaque lettre a une étape : écoute le son avant de regarder la forme.' },
    { titre: 'Vocabulaire', lien: '#/vocab', emoji: '🖼️', pourQui: 'Pour qui veut apprendre des mots par thème, avec l\'image.', astuce: 'Touche une carte pour entendre le mot. Un nouveau thème s\'ouvre dès que tu as commencé le précédent.' },
    { titre: 'Coran', lien: '#/coran', emoji: '📖', pourQui: 'Pour qui veut lire le Coran verset par verset, avec la traduction.', astuce: 'Active « Suivre mot à mot » pour lire la phrase en suivant chaque mot.' },
    { titre: 'Phrases', lien: '#/phrases', emoji: '💬', pourQui: 'Pour qui veut décoder une phrase entière, mot après mot.', astuce: 'Chaque mot est coloré : tu vois ce que tu as déjà compris.' },
    { titre: 'Traduction', lien: '#/traduction', emoji: '🔁', pourQui: 'Pour qui veut relier un mot arabe à son sens en français.', astuce: 'Essaie de deviner avant de regarder la réponse.' },
    { titre: 'Grammaire', lien: '#/gram', emoji: '✏️', pourQui: 'Pour qui veut comprendre comment les mots s\'assemblent.', astuce: 'Lis une règle, puis trouve un exemple dans un mot que tu connais.' },
  ],

  homeCarousel() {
    return h('section', { class: 'carrousel', 'aria-label': 'Les modes d\'apprentissage' },
      h('h2', { class: 'section-title' }, 'Les modes'),
      h('p', { class: 'section-sub' }, 'Glisse pour voir chaque mode : pour qui il est, et une astuce.'),
      h('div', { class: 'car-track' }, this.MODES.map(m => h('a', { class: 'car-card card', href: m.lien },
        h('span', { class: 'car-emoji', 'aria-hidden': 'true' }, m.emoji),
        h('b', null, m.titre),
        h('small', { class: 'car-label' }, 'C\'est pour qui ?'),
        h('span', { class: 'car-text' }, m.pourQui),
        h('small', { class: 'car-label' }, 'Bon à savoir'),
        h('span', { class: 'car-text' }, m.astuce)))));
  },
};
