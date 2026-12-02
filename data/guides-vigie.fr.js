/**
 * Guides Vigie Micro : une page par question précise (fr uniquement).
 * Chaque chiffre vient d'une page officielle citée dans `sources`, avec sa date.
 * `verified` : date de dernière vérification affichée sur la page.
 * Un seuil ou une date qui change = mettre à jour ce fichier ET `verified`.
 */
const VERIFIED = '19 octobre 2026';
// Pages ajoutées le 2 décembre 2026 : date de vérification (affichée) et de publication (balisage article).
const VERIFIED_DEC = '2 décembre 2026';
const PUBLISHED_DEC = '2026-12-02';
const SP_TVA = 'https://entreprendre.service-public.gouv.fr/vosdroits/F21746';

module.exports = [
  {
    slug: 'declaration-urssaf-31-octobre-2026',
    title: 'Déclaration Urssaf du 31 octobre 2026 : pas de report au lundi',
    desc: "Le 31 octobre 2026 tombe un samedi et l'échéance Urssaf n'est pas reportée au 2 novembre. Qui est concerné, quoi déclarer, comment ne pas l'oublier.",
    crumb: 'Échéance du 31 octobre',
    kicker: 'Micro-entrepreneurs · Urssaf · échéance',
    h1: 'Déclaration Urssaf du 31 octobre 2026 : pas de report au lundi',
    lead: "Le 31 octobre 2026 tombe un samedi. D'habitude, une échéance qui tombe un week-end passe au jour ouvré suivant. Cette fois, non : la déclaration est à faire au plus tard le samedi 31 octobre 2026 à 23 h 59, et non le 2 novembre.",
    verified: VERIFIED,
    sections: [
      {
        h2: 'Qui est concerné ?',
        html: `<p>Les micro-entrepreneurs (auto-entrepreneurs) qui déclarent leur chiffre d'affaires à l'Urssaf :</p>
<ul>
<li><b>chaque mois</b> : vous déclarez le chiffre d'affaires de septembre 2026 ;</li>
<li><b>chaque trimestre</b> : vous déclarez le chiffre d'affaires du 3<sup>e</sup> trimestre 2026, c'est-à-dire juillet, août et septembre.</li>
</ul>`,
      },
      {
        h2: "Les échéances trimestrielles de l'année",
        html: `<p>Les déclarations trimestrielles se font au plus tard le 30 avril, le 31 juillet, le 31 octobre et le 31 janvier de l'année suivante.</p>`,
      },
      {
        h2: "Et s'il n'y a rien à déclarer ?",
        html: `<p>Une déclaration reste obligatoire, avec un chiffre d'affaires à 0. Dans ce cas, il n'y a ni impôt ni cotisations sociales à payer. Attention : une micro-entreprise qui ne déclare aucun chiffre d'affaires pendant 24 mois (ou 8 trimestres) est radiée d'office.</p>`,
      },
    ],
    vigieHtml: `<p>Vigie calcule le montant à reporter pour chaque période, affiche la date limite et vous rappelle avant chaque échéance. L'écran « Déclaration à faire » vous donne la période, la date et le chiffre d'affaires total.</p>
<p>Vigie ne transmet rien à l'Urssaf à votre place : elle prépare le chiffre, et vous le reportez vous-même sur autoentrepreneur.urssaf.fr.</p>`,
    faq: [
      { q: "L'échéance est-elle reportée au lundi 2 novembre ?", a: "Non. Elle reste fixée au samedi 31 octobre 2026." },
      { q: 'Je déclare tous les trimestres, que dois-je déclarer ?', a: "Le chiffre d'affaires de juillet, août et septembre 2026." },
      { q: "Je n'ai eu aucun chiffre d'affaires, dois-je déclarer ?", a: 'Oui, une déclaration à 0 reste obligatoire.' },
    ],
    sources: [
      { label: 'Service-Public (Entreprendre), « Déclarations et cotisations sociales », publié le 10 octobre 2026', href: 'https://entreprendre.service-public.gouv.fr/actualites/A19087' },
      { label: 'Bpifrance Création, « Micro-entrepreneurs : une échéance exceptionnelle au 31 octobre », 15 octobre 2026', href: 'https://bpifrance-creation.fr/entrepreneur/actualites/micro-entrepreneurs-echeance-exceptionnelle-au-31-octobre' },
      { label: 'Service-Public, fiche « Micro-entrepreneur : régime fiscal », vérifiée le 13 mai 2026 (déclaration à zéro, échéances trimestrielles, radiation d\'office)', href: 'https://entreprendre.service-public.gouv.fr/vosdroits/F23267' },
    ],
    note: "Avant de déclarer, vérifiez la date sur autoentrepreneur.urssaf.fr.",
  },

  {
    slug: 'seuils-franchise-tva-2026',
    title: 'Seuils de franchise de TVA 2026 : base et majoré',
    desc: 'Franchise de TVA 2026 : 37 500 € et 41 250 € pour les services, 85 000 € et 93 500 € pour la vente. Seuil de base, seuil majoré, calcul.',
    crumb: 'Seuils de TVA 2026',
    kicker: 'Micro-entrepreneurs · TVA · seuils',
    h1: 'Seuils de franchise de TVA 2026 : seuil de base et seuil majoré',
    lead: "Tant que votre chiffre d'affaires reste sous certains seuils, vous êtes en franchise en base de TVA : vous ne facturez pas la TVA et vous ne la déclarez pas. Il y a deux seuils par activité, un seuil de base et un seuil majoré. En 2026, ils n'ont pas changé.",
    verified: VERIFIED,
    sections: [
      {
        h2: 'Les seuils 2026',
        html: `<table class="art-table">
<thead><tr><th>Activité</th><th>Seuil de base</th><th>Seuil majoré</th></tr></thead>
<tbody>
<tr><td>Vente de biens, activité commerciale et hébergement</td><td>85 000 €</td><td>93 500 €</td></tr>
<tr><td>Prestations de services</td><td>37 500 €</td><td>41 250 €</td></tr>
<tr><td>Professions libérales (hors avocats)</td><td>37 500 €</td><td>41 250 €</td></tr>
<tr><td>Avocats, activités réglementées</td><td>50 000 €</td><td>55 000 €</td></tr>
<tr><td>Avocats, activités non réglementées</td><td>35 000 €</td><td>38 500 €</td></tr>
<tr><td>Auteurs et artistes-interprètes : ventes d'œuvres et cessions de droits</td><td>50 000 €</td><td>55 000 €</td></tr>
<tr><td>Auteurs et artistes-interprètes : autres activités</td><td>35 000 €</td><td>38 500 €</td></tr>
</tbody>
</table>`,
      },
      {
        h2: 'Comment se lisent les deux seuils',
        html: `<ul>
<li>Le <b>seuil de base</b> se compare au chiffre d'affaires de <b>l'année précédente</b>.</li>
<li>Le <b>seuil majoré</b> se compare au chiffre d'affaires de <b>l'année en cours</b>.</li>
</ul>
<p>Pour rester en franchise, il faut respecter les deux conditions. Ce qui se passe quand l'un d'eux est dépassé est expliqué dans la page <a href="/vigie/depassement-seuil-tva/">Dépassement du seuil de TVA</a>.</p>`,
      },
      {
        h2: "La première année d'activité",
        html: `<p>Si vous avez démarré en cours d'année, votre chiffre d'affaires est ramené à une année complète : (chiffre d'affaires × nombre de jours d'une année) ÷ nombre de jours entre le démarrage de l'activité et le 31 décembre. Les seuils s'appliquent à ce chiffre annualisé.</p>`,
      },
      {
        h2: 'Ces seuils ne sont pas les plafonds du régime micro',
        html: `<p>Les seuils de franchise de TVA sont plus bas que les plafonds du régime micro : on peut être encore en micro-entreprise et devoir facturer la TVA.</p>`,
      },
    ],
    vigieHtml: `<p>Vigie affiche deux jauges, une pour le seuil de base et une pour le seuil majoré, avec une projection : à votre rythme actuel, elle estime quand vous franchirez le seuil. Vous êtes prévenu avant, pas après.</p>`,
    faq: [
      { q: "Quel seuil s'applique à mon activité ?", a: 'Celui de la ligne qui correspond à votre activité dans le tableau ci-dessus.' },
      { q: 'Quelle année compte pour le seuil de base ?', a: "L'année précédente. Pour le seuil majoré, c'est l'année en cours." },
      { q: 'Les seuils ont-ils changé en 2026 ?', a: 'Non, Service-Public indique qu\'ils restent inchangés.' },
    ],
    sources: [
      { label: 'Service-Public (Entreprendre), « Franchise en base de TVA », vérifiée le 1er janvier 2026', href: SP_TVA },
    ],
    note: "Les seuils peuvent être revus par une loi de finances : vérifiez-les sur Service-Public ou impots.gouv.fr avant toute décision.",
  },

  {
    slug: 'depassement-seuil-tva',
    title: 'Dépassement du seuil de TVA : quand facturer la TVA ?',
    desc: 'Que se passe-t-il quand on dépasse le seuil de base ou le seuil majoré de la franchise de TVA ? À partir de quand facturer la TVA, et quoi faire ensuite.',
    crumb: 'Dépassement du seuil de TVA',
    kicker: 'Micro-entrepreneurs · TVA · dépassement',
    h1: 'Dépassement du seuil de TVA : à partir de quand facturer la TVA ?',
    lead: "Dépasser un seuil de franchise de TVA ne se passe pas de la même façon selon le seuil. Avec le seuil de base, la TVA s'applique à partir du 1er janvier suivant. Avec le seuil majoré, elle s'applique dès le jour du dépassement.",
    verified: VERIFIED,
    sections: [
      {
        h2: 'Seuil de base dépassé',
        html: `<p>Si votre chiffre d'affaires de l'année dépasse le seuil de base, la franchise continue jusqu'à la fin de cette année. La TVA s'applique à partir du <b>1er janvier de l'année suivante</b>. Exemple de Service-Public : dépasser 85 000 € en 2026 met fin à la franchise à compter du 1er janvier 2027.</p>`,
      },
      {
        h2: 'Entre le seuil de base et le seuil majoré',
        html: `<p>Si votre chiffre d'affaires reste entre les deux seuils, la franchise est maintenue pour l'année en cours. Exemple de Service-Public : 90 500 € en 2026 (au-dessus de 85 000 €, en dessous de 93 500 €), la franchise dure jusqu'au 31 décembre 2026.</p>`,
      },
      {
        h2: 'Seuil majoré dépassé',
        html: `<p>Si vous dépassez le seuil majoré, la TVA s'applique <b>dès le premier jour du dépassement</b>. Cette règle remplace l'ancienne, qui retenait le premier jour du mois.</p>`,
      },
      {
        h2: "Ce qu'il faut faire quand on perd la franchise",
        html: `<p>Selon Service-Public :</p>
<ul>
<li><b>Facturer la TVA</b> à vos clients à partir de la date d'effet, et la faire figurer sur vos factures.</li>
<li><b>Déduire la TVA</b> sur vos achats professionnels : vous pouvez la demander sur la déclaration de TVA du premier mois du dépassement.</li>
<li><b>Demander un numéro de TVA intracommunautaire</b>, le faire figurer sur vos factures et en informer votre service des impôts des entreprises (SIE) depuis votre espace professionnel.</li>
<li><b>Déposer des déclarations de TVA</b> : en franchise, vous n'en déposez pas ; après la sortie, vous suivez le régime normal.</li>
</ul>`,
      },
      {
        h2: "Renoncer à la franchise : l'option pour la TVA",
        html: `<p>Même sous les seuils, vous pouvez choisir d'être soumis à la TVA, par exemple pour déduire la TVA d'un investissement. L'option se fait par écrit auprès du SIE, prend effet le 1er jour du mois où elle est déclarée, dure deux années civiles et se renouvelle tacitement.</p>`,
      },
    ],
    vigieHtml: `<p>Vigie vous prévient avant : une jauge pour chaque seuil et une projection de franchissement, par exemple « à ce rythme, franchissement vers le 24 novembre ». Vous pouvez aussi <b>simuler</b> : ajoutez un devis en attente ou un contrat espéré pour voir quels seuils vous franchiriez, sans que cela entre dans vos livres.</p>`,
    faq: [
      { q: 'Si je dépasse le seuil de base, dois-je facturer la TVA tout de suite ?', a: "Non, pas avec le seuil de base seul : la TVA s'applique à partir du 1er janvier suivant. Avec le seuil majoré, c'est dès le jour du dépassement." },
      { q: 'Puis-je déduire la TVA sur mes achats ?', a: 'Oui, une fois la franchise perdue, selon Service-Public.' },
      { q: "Puis-je choisir la TVA avant d'y être obligé ?", a: "Oui, par une option écrite auprès du SIE, valable deux ans." },
    ],
    sources: [
      { label: 'Service-Public (Entreprendre), « Franchise en base de TVA », vérifiée le 1er janvier 2026', href: SP_TVA },
    ],
    note: "Cette page ne traite pas les cas particuliers (opérations exclues de la franchise, échanges intracommunautaires, activités mixtes). Pour votre situation, vérifiez sur Service-Public ou auprès de votre SIE.",
  },

  {
    slug: 'plafonds-micro-entreprise-2026',
    title: 'Plafonds du régime micro-entreprise 2026 : 203 100 € et 83 600 €',
    desc: "Les plafonds du régime micro en 2026 : 203 100 € pour la vente, 83 600 € pour les services. Ce que devient votre régime en cas de dépassement, et comment se calcule la première année.",
    crumb: 'Plafonds du régime micro 2026',
    kicker: 'Micro-entrepreneurs · Régime micro · plafonds',
    h1: 'Plafonds du régime micro-entreprise 2026 : 203 100 € et 83 600 €',
    lead: "En 2026, le régime de la micro-entreprise s'applique tant que votre chiffre d'affaires encaissé reste sous 203 100 € pour la vente de marchandises et la fourniture de logement, et sous 83 600 € pour les prestations de services et les professions libérales. Ces montants valent pour les trois années 2026, 2027 et 2028.",
    verified: VERIFIED_DEC,
    published: PUBLISHED_DEC,
    sections: [
      {
        h2: 'Les plafonds 2026',
        html: `<table class="art-table">
<thead><tr><th>Activité</th><th>Plafond de chiffre d'affaires</th></tr></thead>
<tbody>
<tr><td>Vente de marchandises, fourniture de logement</td><td>203 100 €</td></tr>
<tr><td>Prestations de services commerciales ou artisanales (BIC)</td><td>83 600 €</td></tr>
<tr><td>Prestations de services et professions libérales (BNC)</td><td>83 600 €</td></tr>
</tbody>
</table>
<p>Ces plafonds ont été revalorisés pour le triennat 2026-2028. Ils ne bougeront donc pas avant 2029, sauf loi de finances contraire.</p>`,
      },
      {
        h2: "Ce qui compte, c'est ce que vous avez encaissé",
        html: `<p>Le plafond se compare à votre chiffre d'affaires <b>encaissé</b> sur l'année civile, pas à ce que vous avez facturé. Une facture émise le 20 décembre et réglée le 8 janvier compte sur l'année suivante.</p>
<p>C'est la différence qui fait basculer un dossier d'une année sur l'autre, et c'est aussi celle qui surprend le plus souvent en fin d'année.</p>`,
      },
      {
        h2: 'Un dépassement ne vous sort pas du régime tout de suite',
        html: `<p>Dépasser le plafond une année ne change rien à votre régime. Il faut <b>deux années civiles consécutives</b> de dépassement pour en sortir, et la sortie prend effet au <b>1er janvier de l'année qui suit</b> la deuxième. Vous passez alors au régime réel.</p>
<p>Conséquence pratique : si vous dépassez en 2026, vous restez au micro en 2026 et en 2027. Si vous dépassez aussi en 2027, vous basculez au réel au 1er janvier 2028.</p>
<h3>Le détail que presque personne ne traite</h3>
<p>Pour juger de ces deux années consécutives en 2026, l'année 2025 ne se mesure pas avec les plafonds de 2026. Elle se mesure avec ceux qui étaient en vigueur à l'époque, c'est-à-dire ceux du triennat précédent :</p>
<table class="art-table">
<thead><tr><th>Activité</th><th>Plafond 2023 à 2025</th></tr></thead>
<tbody>
<tr><td>Vente de marchandises, fourniture de logement</td><td>188 700 €</td></tr>
<tr><td>Prestations de services et professions libérales</td><td>77 700 €</td></tr>
</tbody>
</table>
<p>Un chiffre d'affaires de services de 80 000 € en 2025 était donc un dépassement, même s'il passerait sous le plafond de 2026. Ces montants ne servent qu'à ce test. Ils ne doivent jamais servir à un calcul portant sur l'année en cours.</p>`,
      },
      {
        h2: "La première année d'activité",
        html: `<p>Si vous avez démarré en cours d'année, le plafond est ramené à votre durée réelle d'activité, au prorata du nombre de jours.</p>
<p>Une activité de services lancée le 1er septembre 2026 dispose de 122 jours sur 365, soit un plafond ajusté d'environ 27 900 €. C'est le chiffre qui compte pour cette première année, pas 83 600 €.</p>`,
      },
      {
        h2: 'Activité mixte',
        html: `<p>Si vous vendez des marchandises et que vous facturez aussi des prestations, deux conditions s'appliquent en même temps :</p>
<ul>
<li>votre chiffre d'affaires total doit rester sous <b>203 100 €</b> ;</li>
<li>la part des prestations de services doit rester sous <b>83 600 €</b>.</li>
</ul>
<p>Les deux doivent être respectées. Un total de 150 000 € dont 90 000 € de prestations est un dépassement, malgré un total très en dessous du plafond global.</p>`,
      },
      {
        h2: 'À ne pas confondre avec les seuils de TVA',
        html: `<p>Les plafonds du régime micro ne sont pas les seuils de franchise de TVA, et ils sont bien plus hauts. Un prestataire de services sort de la franchise de TVA à <b>37 500 €</b> de chiffre d'affaires alors que son plafond de régime est à <b>83 600 €</b>.</p>
<p>Autrement dit : entre ces deux montants, vous êtes toujours micro-entrepreneur, mais vous facturez la TVA. C'est la situation la plus fréquente, et la plus mal anticipée.</p>
<p>Le détail des deux seuils de TVA, de base et majoré, est sur la page <a href="/vigie/seuils-franchise-tva-2026/">Seuils de franchise de TVA 2026</a>.</p>`,
      },
    ],
    vigieHtml: `<p>Connaître le plafond ne dit pas où vous en êtes. Vigie affiche une jauge de plafond de régime alimentée par vos encaissements réels, ajustée au prorata si vous avez démarré en cours d'année, et vous donne la <b>date estimée de franchissement</b> à votre rythme actuel. Vous êtes prévenu à 80 %, à 95 %, puis au franchissement.</p>
<p>Elle tient aussi la jauge de franchise de TVA en parallèle, puisque c'est celle que l'on atteint en premier.</p>
<p>Chaque seuil et chaque taux affiché porte sa référence officielle et sa date de vérification, consultables dans l'application.</p>`,
    faq: [
      { q: 'Le plafond porte-t-il sur le chiffre d\'affaires ou sur le bénéfice ?', a: "Sur le chiffre d'affaires encaissé, avant tout abattement et avant toute dépense. Le bénéfice n'intervient pas dans ce calcul." },
      { q: "Que se passe-t-il l'année du dépassement ?", a: "Rien pour le régime lui-même : vous restez micro-entrepreneur cette année-là et l'année suivante. En revanche, la TVA, elle, peut devenir exigible immédiatement, parce qu'elle obéit à des seuils différents et bien plus bas." },
      { q: 'Les plafonds changent-ils en 2027 ?', a: "Non. La revalorisation vaut pour le triennat 2026-2028, donc les mêmes montants s'appliquent en 2027 et 2028, sauf modification par une loi de finances." },
      { q: "J'ai dépassé en 2025 et je vais dépasser en 2026. Que se passe-t-il ?", a: "Vous basculez au régime réel au 1er janvier 2027. Attention au test de 2025, qui se fait avec les plafonds de 77 700 € et 188 700 € en vigueur à l'époque, et non avec ceux de 2026." },
      { q: 'Et si je démarre une deuxième activité en cours d\'année ?', a: "Le seuil global s'apprécie pour l'ensemble des activités de l'entreprise : c'est votre chiffre d'affaires total qui compte. Chaque activité a aussi son propre seuil, avec la double condition exposée plus haut en cas d'activité mixte." },
    ],
    sources: [
      { label: 'Service-Public (Entreprendre), « Quelles conséquences pour un micro-entrepreneur qui dépasse les seuils de chiffre d\'affaires ? », fiche F32353, vérifiée le 21 février 2026', href: 'https://entreprendre.service-public.gouv.fr/vosdroits/F32353' },
      { label: 'impots.gouv.fr, « Pour rester micro-entrepreneur, quel montant de chiffre d\'affaires ne pas dépasser », plafonds 2023 à 2025 et 2026 à 2028, modifiée le 14 octobre 2026', href: 'https://www.impots.gouv.fr/professionnel/questions/pour-rester-micro-entrepreneur-quel-montant-de-chiffre-daffaires-ou-de' },
    ],
    note: "Les plafonds peuvent être revus par une loi de finances : vérifiez-les sur Service-Public ou impots.gouv.fr avant toute décision.",
  },

  {
    slug: 'taux-cotisations-urssaf-2026',
    title: 'Taux de cotisations Urssaf 2026 du micro-entrepreneur : 12,3 %, 21,2 %, 25,6 %',
    desc: "Les taux de cotisations sociales du micro-entrepreneur au 1er janvier 2026, par activité, avec et sans versement libératoire, et l'ACRE après la bascule du 1er juillet 2026.",
    crumb: 'Taux Urssaf 2026',
    kicker: 'Micro-entrepreneurs · Urssaf · cotisations',
    h1: 'Taux de cotisations Urssaf 2026 du micro-entrepreneur',
    lead: "Au 1er janvier 2026, vos cotisations sociales de micro-entrepreneur représentent 12,3 % de votre chiffre d'affaires pour la vente de marchandises, 21,2 % pour les prestations de services commerciales ou artisanales, 25,6 % pour les activités libérales non réglementées et 23,2 % pour les professions libérales réglementées affiliées à la Cipav.",
    verified: VERIFIED_DEC,
    published: PUBLISHED_DEC,
    sections: [
      {
        h2: 'Les taux 2026',
        html: `<table class="art-table">
<thead><tr><th>Activité</th><th>Cotisations sociales</th><th>Avec versement libératoire</th></tr></thead>
<tbody>
<tr><td>Vente de marchandises, fourniture de logement</td><td>12,3 %</td><td>13,3 %</td></tr>
<tr><td>Prestations de services commerciales ou artisanales (BIC)</td><td>21,2 %</td><td>22,9 %</td></tr>
<tr><td>Prestations de services et professions libérales non réglementées (BNC)</td><td>25,6 %</td><td>27,8 %</td></tr>
<tr><td>Professions libérales réglementées (Cipav)</td><td>23,2 %</td><td>25,4 %</td></tr>
</tbody>
</table>
<p>La colonne de droite ajoute le versement forfaitaire libératoire de l'impôt sur le revenu, décrit plus bas. Ces taux sont des forfaits qui incluent l'ensemble des cotisations et contributions sociales, formation professionnelle comprise.</p>`,
      },
      {
        h2: 'Le taux s\'applique à ce que vous encaissez, pas à votre bénéfice',
        html: `<p>C'est le point qui change tout par rapport à un autre régime. Vos cotisations se calculent sur votre <b>chiffre d'affaires encaissé</b>, sans déduire la moindre dépense.</p>
<p>Un prestataire de services qui encaisse 10 000 € doit 2 120 € de cotisations, qu'il ait acheté pour 500 € ou pour 6 000 € de matériel dans le mois. C'est la contrepartie de la simplicité du régime : pas de comptabilité d'engagement, mais aucune charge déductible.</p>
<p>C'est aussi pourquoi un mois à fort chiffre d'affaires et à fortes dépenses peut laisser beaucoup moins qu'il n'y paraît.</p>`,
      },
      {
        h2: "25,6 % et non 26,1 % : le point que beaucoup de sites n'ont pas corrigé",
        html: `<p>La trajectoire de hausse prévue par la loi de financement de la sécurité sociale pour 2024 devait porter le taux des activités libérales non réglementées à <b>26,1 %</b> en 2026.</p>
<p>Ce palier n'a pas été appliqué. Le décret n° 2025-943 du 8 septembre 2025, qui modifie l'article D. 613-4 du code de la sécurité sociale, l'a plafonné à <b>25,6 %</b> pour les périodes courant à compter du 1er janvier 2026.</p>
<p>Le taux applicable est donc bien 25,6 %. Si vous lisez 26,1 % quelque part, la page n'a pas été mise à jour.</p>`,
      },
      {
        h2: 'Le versement libératoire',
        html: `<p>Le versement forfaitaire libératoire vous permet de régler votre impôt sur le revenu en même temps que vos cotisations, à un taux fixe appliqué au même chiffre d'affaires :</p>
<table class="art-table">
<thead><tr><th>Activité</th><th>Taux du versement libératoire</th></tr></thead>
<tbody>
<tr><td>Vente de marchandises, fourniture de logement</td><td>1 %</td></tr>
<tr><td>Prestations de services commerciales ou artisanales</td><td>1,7 %</td></tr>
<tr><td>Activités libérales (BNC et Cipav)</td><td>2,2 %</td></tr>
</tbody>
</table>
<p>Il est optionnel et soumis à une condition de revenu fiscal de référence. Il n'est pas toujours avantageux : si votre foyer n'est pas imposable, vous payez un impôt que vous ne devriez pas.</p>`,
      },
      {
        h2: "L'ACRE et la bascule du 1er juillet 2026",
        html: `<p>L'ACRE réduit vos cotisations en début d'activité. Son taux a changé en 2026, et c'est la <b>date de création de votre entreprise</b> qui détermine lequel s'applique :</p>
<table class="art-table">
<thead><tr><th>Date de création</th><th>Réduction</th></tr></thead>
<tbody>
<tr><td>Avant le 1er juillet 2026</td><td>50 %</td></tr>
<tr><td>À compter du 1er juillet 2026</td><td>25 %</td></tr>
</tbody>
</table>
<p>Le critère est bien la date de création, et non la période de cotisation : une micro-entreprise immatriculée en mai 2026 conserve 50 % jusqu'au terme de son exonération, y compris sur les trimestres de 2027.</p>
<p>La réduction court jusqu'à la fin du troisième trimestre civil qui suit votre début d'activité, soit le trimestre de création plus trois, quatre trimestres au maximum.</p>
<p>Exemple : une activité de services créée en mai 2026 bénéficie de 50 % sur le deuxième trimestre 2026 et les trois suivants, soit jusqu'au 31 mars 2027. Son taux effectif sur cette période est de 10,6 % au lieu de 21,2 %.</p>`,
      },
      {
        h2: 'Quand vous payez',
        html: `<p>Vous déclarez votre chiffre d'affaires sur autoentrepreneur.urssaf.fr et vous payez en même temps.</p>
<ul>
<li><b>Déclaration mensuelle</b> : à la fin du mois suivant la période. Le chiffre d'affaires de mars se déclare avant le 30 avril.</li>
<li><b>Déclaration trimestrielle</b> : au 30 avril, 31 juillet, 31 octobre et 31 janvier.</li>
</ul>
<p>Votre toute première déclaration suit un calendrier particulier, qui arrive plus tard que vous ne le croyez. En déclaration mensuelle, elle est due avant la fin du mois suivant vos 3 premiers mois d'activité : une activité commencée le 6 mars 2026 se déclare au plus tard le 31 juillet 2026. En déclaration trimestrielle, elle est due avant la fin du mois suivant le trimestre qui suit celui du démarrage : une activité commencée le 12 avril 2026 se déclare au plus tard le 31 octobre 2026.</p>
<p>Une déclaration à zéro reste obligatoire s'il n'y a rien eu à encaisser.</p>`,
      },
      {
        h2: 'Ce que ces taux vous laissent',
        html: `<p>C'est la vraie question derrière la recherche du taux. Sur 10 000 € encaissés :</p>
<table class="art-table">
<thead><tr><th>Activité</th><th>Cotisations</th><th>Reste avant impôt</th></tr></thead>
<tbody>
<tr><td>Vente de marchandises</td><td>1 230 €</td><td>8 770 €</td></tr>
<tr><td>Prestations de services (BIC)</td><td>2 120 €</td><td>7 880 €</td></tr>
<tr><td>Libéral non réglementé (BNC)</td><td>2 560 €</td><td>7 440 €</td></tr>
<tr><td>Libéral Cipav</td><td>2 320 €</td><td>7 680 €</td></tr>
</tbody>
</table>
<p>Ce « reste » est encore brut de TVA si vous y êtes assujetti, brut d'impôt sur le revenu, et brut de toutes vos dépenses professionnelles. C'est là que le pourcentage cesse d'être une réponse utile.</p>`,
      },
    ],
    vigieHtml: `<p>Le taux, vous l'avez maintenant. Ce qu'il ne vous dit pas, c'est combien vous devez mettre de côté ce mois-ci, et combien il vous reste réellement.</p>
<p>À chaque encaissement, Vigie provisionne l'Urssaf et la TVA, et affiche ce qui reste disponible. Elle applique votre taux réel, ACRE comprise avec sa bascule de juillet 2026, et vous donne le <b>chiffre exact à reporter</b> sur autoentrepreneur.urssaf.fr, période par période, avec la date limite et un rappel avant chaque échéance. L'impôt sur le revenu n'est pas estimé.</p>
<p>Chaque taux affiché porte sa référence officielle et sa date de vérification, consultables dans l'application. Aucune règle fiscale n'est générée par une IA : elles sont écrites à la main.</p>`,
    faq: [
      { q: 'Les cotisations se calculent-elles sur le bénéfice ?', a: "Non. Sur le chiffre d'affaires encaissé, sans aucune déduction de charges. C'est la règle du régime micro." },
      { q: 'Le taux BNC est-il de 25,6 % ou de 26,1 % en 2026 ?', a: "25,6 %. Le palier à 26,1 % prévu par la LFSS 2024 a été plafonné par le décret n° 2025-943 du 8 septembre 2025 pour les périodes courant à compter du 1er janvier 2026." },
      { q: 'Le versement libératoire est-il intéressant ?', a: "Il dépend de votre imposition. Si votre foyer n'est pas imposable, il vous fait payer un impôt que vous ne devriez pas. Il est soumis à une condition de revenu fiscal de référence." },
      { q: "J'ai créé mon activité en juin 2026, quel taux d'ACRE ?", a: "50 %, puisque le critère est la date de création et qu'elle est antérieure au 1er juillet 2026. Vous le conservez jusqu'au terme de votre exonération, même sur les trimestres de 2027." },
      { q: "Dois-je déclarer si je n'ai rien encaissé ?", a: "Oui. La déclaration à zéro est obligatoire, sous peine de pénalité." },
      { q: 'Ces taux incluent-ils la TVA ?', a: "Non, ce sont deux choses distinctes. La TVA dépend de seuils qui lui sont propres, bien plus bas que les plafonds du régime micro." },
    ],
    sources: [
      { label: 'Service-Public (Entreprendre), « Cotisations sociales d\'un micro-entrepreneur : ce qu\'il faut savoir », fiche F36232, vérifiée le 1er janvier 2026', href: 'https://entreprendre.service-public.gouv.fr/vosdroits/F36232' },
      { label: 'Légifrance, article D. 613-4 du code de la sécurité sociale, version en vigueur au 1er janvier 2026', href: 'https://www.legifrance.gouv.fr/codes/id/LEGIARTI000052218738/2026-01-01' },
      { label: 'Décret n° 2025-943 du 8 septembre 2025, modifiant l\'article D. 613-4 du code de la sécurité sociale, JORF du 9 septembre 2025', href: 'https://www.legifrance.gouv.fr/loda/id/JORFTEXT000052211971' },
      { label: 'impots.gouv.fr, « Le versement libératoire », modifiée le 7 janvier 2026', href: 'https://www.impots.gouv.fr/professionnel/le-versement-liberatoire' },
      { label: 'Service-Public (Entreprendre), ACRE, actualité publiée le 11 février 2026', href: 'https://entreprendre.service-public.gouv.fr/actualites/A18795' },
      { label: 'Décret n° 2026-69 du 6 février 2026, taux d\'exonération de l\'ACRE, JORF du 8 février 2026', href: 'https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000053449085' },
      { label: 'Service-Public, « Aide à la création ou à la reprise d\'une entreprise (Acre) », fiche F11677, vérifiée le 1er juillet 2026', href: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F11677' },
      { label: 'Service-Public (Entreprendre), « Micro-entrepreneur : quand déclarer son chiffre d\'affaires ? », fiche F23257, vérifiée le 1er janvier 2026', href: 'https://entreprendre.service-public.gouv.fr/vosdroits/F23257' },
    ],
    note: "Les taux peuvent être modifiés par décret ou par une loi de financement de la sécurité sociale : vérifiez-les sur urssaf.fr ou Service-Public avant toute décision.",
  },
];
