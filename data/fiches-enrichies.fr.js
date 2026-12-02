/**
 * Fiches de motifs de rejet enrichies (français) — lot 1, relu et validé par Alex
 * le 02/12/2026 (partie C de l'audit des pages minces). Affiché sous le contenu
 * existant de la fiche, avec la liste des sources.
 *
 * Source de rédaction : ~/Documents/Apps/EDI Insight/fiches-enrichies-lot1-a-relire.md
 * Règle : sources officielles (CFONB, EPC, EUR-Lex) paraphrasées, jamais copiées.
 */
module.exports = {
 "AC04": {
  "title": "Compte clôturé",
  "sections": [
   {
    "h": "Où vous le rencontrez",
    "html": "<ul><li><strong>Virement SEPA :</strong> AC04 arrive en <strong>retour</strong> (Return). Votre virement a été réglé, puis la banque du bénéficiaire vous renvoie les fonds.</li><li><strong>Virement SEPA instantané :</strong> c'est un <strong>rejet</strong> immédiat, avant tout règlement. AC04 sert aussi à refuser une demande de retour de fonds (Recall ou RFRO).</li><li><strong>Prélèvement SEPA, Core et B2B :</strong> AC04 peut être un <strong>rejet</strong> avant la date de règlement, ou un <strong>retour</strong> après.</li><li><strong>Dans le relevé d'opérations camt.054 :</strong> le motif se lit dans <code>RtrInf/Rsn/Cd</code>. Un prélèvement impayé est reconnaissable à son code opération <code>PMNT/IDDT/UPDD</code>.</li></ul>"
   },
   {
    "h": "Ce que dit le code",
    "html": "<p>Code CFONB 14, « CPTE SOLDE CLOTURE VIRE ». Le titulaire a soldé son compte, ou le compte a été clôturé ou transféré dans une autre agence de la même banque ou du même groupe.</p>"
   },
   {
    "h": "La cause habituelle",
    "html": "<p>Le titulaire a fermé ce compte depuis la dernière opération que vous lui avez adressée. Il ne s'agit donc pas d'une erreur de saisie : l'IBAN était bon, mais il n'est plus utilisé.</p>"
   },
   {
    "h": "Ce que vous pouvez faire",
    "html": "<ul><li>Demandez ses nouvelles coordonnées au bénéficiaire (virement) ou au débiteur (prélèvement).</li><li>Ne réémettez pas sur le même IBAN : le résultat sera identique.</li><li>Pour un prélèvement, le nouvel IBAN se reporte dans le mandat par une modification de mandat, que prévoient les règles SEPA.</li></ul>"
   },
   {
    "h": "Délai à connaître",
    "html": "<p>En prélèvement Core, la banque du débiteur peut faire un retour de sa propre initiative jusqu'à 5 jours ouvrés bancaires après la date de règlement. Un AC04 peut donc arriver quelques jours après l'échéance.</p>"
   },
   {
    "h": "Point d'attention",
    "html": "<p>Dans certains pays SEPA, la protection des données interdit à la banque d'utiliser AC04. Elle envoie alors MS03 (« raison non communiquée ») à la place. Un MS03 peut donc cacher un compte clos.</p>"
   }
  ],
  "sources": [
   "CFONB, Guide d'utilisation ISO 20022, relevés d'opérations camt.054, v1.4, novembre 2022",
   "CFONB, Liste interbancaire des codes motifs de rejet/retour et autres exceptions, brochure clientèle, version 9, décembre 2019",
   "CFONB, Brochure Prélèvement SEPA Core, V8.0, juin 2021"
  ]
 },
 "AM04": {
  "title": "Provision insuffisante",
  "sections": [
   {
    "h": "Où vous le rencontrez",
    "html": "<ul><li><strong>Prélèvement SEPA, Core et B2B :</strong> c'est le cas principal. La banque du débiteur rejette avant règlement, ou retourne après règlement.</li><li><strong>Virement SEPA et virement instantané :</strong> AM04 n'apparaît qu'en <strong>réponse négative</strong> à une demande de retour de fonds (Recall ou RFRO). Le compte du bénéficiaire n'a pas assez de fonds pour restituer le montant.</li></ul>"
   },
   {
    "h": "Ce que dit le code",
    "html": "<p>Code CFONB 20, « PROVISION INSUFFISANTE ». La provision est absente en totalité ou en partie, et <strong>le rejet porte sur la totalité du montant</strong>. Il n'y a jamais de paiement partiel.</p>"
   },
   {
    "h": "Les causes habituelles",
    "html": "<ul><li>Le débiteur n'avait pas les fonds sur son compte à l'échéance.</li><li>Côté créancier, la pré-notification annonçant la date et le montant du prélèvement était absente ou tardive. Le débiteur n'a pas pu anticiper.</li></ul>"
   },
   {
    "h": "Ce que vous pouvez faire",
    "html": "<ul><li>Contactez le débiteur pour qu'il approvisionne son compte.</li><li>Vérifiez que vos pré-notifications partent à temps, avec la bonne date et le bon montant.</li><li>En virement, si le bénéficiaire refuse ou ne peut pas restituer les fonds, voyez directement avec lui, hors de la procédure de retour de fonds.</li></ul>"
   },
   {
    "h": "Représenter un prélèvement impayé (SDD Core, débiteur particulier)",
    "html": "<p>Le CFONB a défini un cadre précis pour représenter un prélèvement rejeté <strong>uniquement</strong> pour AM04 :</p><ul><li><strong>Mêmes données :</strong> même montant, même identifiant créancier (ICS), même référence unique de mandat (RUM), même compte débiteur.</li><li><strong>Délai :</strong> 30 jours calendaires à compter de la date d'échéance (Requested Collection Date) de la toute première opération rejetée.</li><li><strong>Marquage :</strong> le créancier renseigne le Category Purpose avec le code ISO <code>RPRE</code>. Il fait aussi commencer le libellé non structuré (Remittance Information) par <code>+REPRESENTATION+</code>.</li><li><strong>Hors de ce cadre</strong>, l'opération est échangée comme un nouveau prélèvement.</li></ul><p>Ce marquage sert au débiteur. Sa banque affiche « Frais de rejet de prélèvement pour défaut de provision – prélèvement représenté », et le débiteur peut demander le remboursement des frais facturés au-delà du premier rejet d'une même opération. Ces frais sont plafonnés par le Code monétaire et financier (article D133-6) : ils ne peuvent dépasser ni le montant de l'ordre rejeté, ni 20 €.</p>"
   },
   {
    "h": "Point d'attention",
    "html": "<p>Comme AC04, AM04 est interdit dans certains pays SEPA pour des raisons de protection des données. En prélèvement, la banque utilise alors MS03. En virement instantané, elle utilise CUST.</p>"
   }
  ],
  "sources": [
   "CFONB, Liste interbancaire des codes motifs de rejet/retour et autres exceptions, brochure clientèle, version 9, décembre 2019",
   "CFONB, Guide de mise en place de l'identification des représentations d'impayés de prélèvement SEPA, V2.0, juin 2021",
   "EPC, Guidance on Reason Codes for SCT Inst R-transactions (EPC059-18), version 7.1",
   "EPC, Guidance on Reason Codes for SDD R-transactions (EPC173-14), version 8.0, novembre 2024"
  ]
 },
 "MS03": {
  "title": "Raison non communiquée",
  "sections": [
   {
    "h": "Où vous le rencontrez",
    "html": "<ul><li><strong>Virement SEPA :</strong> en rejet ou en retour.</li><li><strong>Virement SEPA instantané :</strong> en rejet.</li><li><strong>Prélèvement SEPA :</strong> en rejet, en retour ou en reversement (Reversal).</li></ul>"
   },
   {
    "h": "Ce que dit le code",
    "html": "<p>Code CFONB 59, « RAISON NON COMMUNIQUEE ». La banque destinataire ne donne pas de motif précis.</p>"
   },
   {
    "h": "Pourquoi ce code existe",
    "html": "<p>L'EPC encadre strictement MS03. Il n'est prévu que lorsque la loi du pays, notamment sur la protection des données, interdit d'utiliser le code précis :</p><ul><li>en prélèvement : AC04, AM04, MD07, RR01, RR02, RR03 ou RR04 ;</li><li>en virement instantané : AC04, RR01, RR02, RR03 ou RR04.</li></ul><p>L'EPC demande aux banques d'en limiter l'usage et de choisir le code adapté dès que possible. Il constate aussi que certaines banques n'appliquent pas les bons codes.</p>"
   },
   {
    "h": "Ce que ça veut dire pour vous",
    "html": "<p>Un MS03 n'est pas une absence de cause. C'est le plus souvent l'un des codes listés ci-dessus, masqué : compte clos, provision insuffisante, titulaire décédé ou motif réglementaire. Votre fichier n'est pas forcément en cause.</p>"
   },
   {
    "h": "Ce que vous pouvez faire",
    "html": "<ul><li>Contactez directement le débiteur ou le bénéficiaire : c'est la seule façon de connaître la cause réelle.</li><li>Si une même banque vous renvoie systématiquement MS03 pour des clients d'un pays où le code précis n'est pas interdit, signalez-le à votre propre banque. Les règles de l'EPC demandent d'utiliser le code le plus précis possible.</li></ul>"
   }
  ],
  "sources": [
   "CFONB, Liste interbancaire des codes motifs de rejet/retour et autres exceptions, brochure clientèle, version 9, décembre 2019",
   "EPC, Guidance on Reason Codes for SDD R-transactions (EPC173-14), version 8.0, novembre 2024"
  ]
 },
 "AC01": {
  "title": "Coordonnées bancaires incorrectes",
  "sections": [
   {
    "h": "Où vous le rencontrez",
    "html": "<ul><li><strong>Virement SEPA et prélèvement SEPA :</strong> en rejet ou en retour.</li><li><strong>Virement SEPA instantané :</strong> en rejet immédiat.</li></ul>"
   },
   {
    "h": "Ce que dit le code",
    "html": "<p>Code CFONB 12, « COORD. BANC. INEXPLOIT. ». La banque teneur du compte ne reconnaît pas les coordonnées : l'IBAN, ou l'ancien triplet code établissement, code guichet et numéro de compte.</p>"
   },
   {
    "h": "Rejet ou retour : deux situations",
    "html": "<ul><li><strong>En rejet</strong>, l'IBAN est au mauvais format, ou il n'existe pas dans la banque destinataire.</li><li><strong>En retour</strong>, l'IBAN avait un format valide, mais il n'existe pas dans la banque destinataire.</li></ul>"
   },
   {
    "h": "Les causes habituelles",
    "html": "<ul><li>Le bénéficiaire ou le débiteur a donné un IBAN erroné.</li><li>Votre fichier de tiers contient un mauvais IBAN.</li><li>Un incident technique s'est produit à la création de l'ordre ou du prélèvement.</li></ul>"
   },
   {
    "h": "Ce que vous pouvez faire",
    "html": "<ul><li>Obtenez l'IBAN exact auprès du bénéficiaire ou du débiteur.</li><li>Pour un prélèvement qui suit une modification de mandat, revérifiez les coordonnées transmises par le débiteur.</li><li>Contrôlez la clé IBAN avant envoi : un IBAN au format invalide se détecte avant même d'arriver à la banque.</li></ul>"
   },
   {
    "h": "À ne pas confondre avec AC03",
    "html": "<p>Si <strong>vous</strong> avez saisi un mauvais IBAN et que le virement a été crédité sur un autre compte, ce n'est pas AC01. Pour récupérer les fonds, la demande de retour à l'initiative du donneur d'ordre (RFRO) utilise le code AC03, « IBAN d'origine erroné ». Le retour des fonds n'est alors pas garanti : il dépend de l'accord du bénéficiaire.</p>"
   }
  ],
  "sources": [
   "CFONB, Liste interbancaire des codes motifs de rejet/retour et autres exceptions, brochure clientèle, version 9, décembre 2019",
   "EPC, Guidance on Reason Codes for SDD R-transactions (EPC173-14), version 8.0, novembre 2024"
  ]
 },
 "AC06": {
  "title": "Compte bloqué ou frappé d'opposition",
  "sections": [
   {
    "h": "Où vous le rencontrez",
    "html": "<ul><li><strong>Virement SEPA :</strong> en retour.</li><li><strong>Virement SEPA instantané :</strong> en rejet.</li><li><strong>Prélèvement SEPA, Core et B2B :</strong> en rejet ou en retour.</li><li><strong>Dans le camt.054 :</strong> le guide CFONB donne l'exemple de trois virements retournés pour AC01, AC04 et AC06, comptabilisés un par un sur le compte du donneur d'ordre.</li></ul>"
   },
   {
    "h": "Ce que dit le code",
    "html": "<p>Code CFONB 34, « OPPOSITION SUR COMPTE ». Le compte est frappé d'opposition ou bloqué, et l'opposition doit être antérieure à la date de règlement interbancaire de l'opération. En prélèvement, le code couvre aussi le cas d'un compte sur lequel le prélèvement SEPA est interdit.</p>"
   },
   {
    "h": "Les causes habituelles",
    "html": "<ul><li>La banque a bloqué le compte, ou le prélèvement, sur <strong>décision de justice</strong>.</li><li>La banque a bloqué le compte elle-même, par exemple sur <strong>soupçon d'utilisation frauduleuse</strong> ou <strong>à la demande du titulaire</strong>.</li></ul>"
   },
   {
    "h": "Ce que vous pouvez faire",
    "html": "<p>Contactez le bénéficiaire ou le débiteur pour obtenir un autre compte, ou convenir d'un autre moyen de paiement. Inutile de représenter sur le même compte tant que le blocage dure.</p>"
   },
   {
    "h": "À ne pas confondre avec AG01",
    "html": "<p>AG01 (« opération non admise ») vise un compte qui, <strong>par nature</strong>, n'accepte pas l'opération : par exemple un compte d'épargne qui ne peut pas être prélevé. AC06 vise un compte qui accepte normalement l'opération, mais qui est <strong>bloqué</strong>.</p>"
   }
  ],
  "sources": [
   "CFONB, Guide d'utilisation ISO 20022, relevés d'opérations camt.054, v1.4, novembre 2022",
   "CFONB, Liste interbancaire des codes motifs de rejet/retour et autres exceptions, brochure clientèle, version 9, décembre 2019",
   "EPC, Guidance on Reason Codes for SDD R-transactions (EPC173-14), version 8.0, novembre 2024"
  ]
 },
 "MD07": {
  "title": "Titulaire du compte décédé",
  "sections": [
   {
    "h": "Où vous le rencontrez",
    "html": "<ul><li><strong>Virement SEPA :</strong> en retour, quand le bénéficiaire est décédé.</li><li><strong>Virement SEPA instantané :</strong> en rejet.</li><li><strong>Prélèvement SEPA :</strong> en rejet ou en retour, quand le débiteur est décédé.</li></ul>"
   },
   {
    "h": "Ce que dit le code",
    "html": "<p>Code CFONB 35, « TITULAIRE DECEDE ». En prélèvement, la date du décès doit être antérieure à la date d'échéance ou à la date de règlement interbancaire de l'opération.</p>"
   },
   {
    "h": "Ce que vous pouvez faire",
    "html": "<ul><li><strong>En prélèvement,</strong> mettez fin à la relation contractuelle avec le débiteur décédé, et arrêtez les prélèvements sur ce mandat.</li><li><strong>En virement instantané,</strong> l'EPC ne prévoit aucune action de la part de la banque. Le règlement de la situation se fait hors du circuit bancaire.</li></ul>"
   },
   {
    "h": "Point d'attention",
    "html": "<p>MD07 fait partie des codes que la protection des données interdit dans certains pays SEPA. La banque envoie alors MS03 à la place. Un décès peut donc se cacher derrière un MS03.</p>"
   }
  ],
  "sources": [
   "CFONB, Liste interbancaire des codes motifs de rejet/retour et autres exceptions, brochure clientèle, version 9, décembre 2019",
   "EPC, Guidance on Reason Codes for SCT Inst R-transactions (EPC059-18), version 7.1",
   "EPC, Guidance on Reason Codes for SDD R-transactions (EPC173-14), version 8.0, novembre 2024"
  ]
 },
 "AC03": {
  "title": "Coordonnées du bénéficiaire invalides",
  "sections": [
   {
    "h": "Ce que dit le code",
    "html": "<p>AC03 signale que les coordonnées du compte du bénéficiaire sont invalides. On le rencontre en virement SEPA, en prélèvement SEPA et dans les demandes de retour de fonds. Son nom ISO est « InvalidCreditorAccountNumber ». Le CFONB l'associe au code 12, « COORD. BANC. INEXPLOIT. », et le décrit comme un IBAN du bénéficiaire incorrect dans le virement SEPA.</p>"
   },
   {
    "h": "Le cas décrit en détail par le CFONB et l'EPC : la demande de retour de fonds",
    "html": "<ul><li>Vous avez émis un virement SEPA ou un virement instantané <strong>sous un mauvais IBAN</strong> : c'est vous qui l'avez sélectionné ou saisi. Votre banque demande alors le retour des fonds à la banque qui les a reçus, par une demande de retour à l'initiative du donneur d'ordre (RFRO), avec le motif AC03, « IBAN d'origine erroné ».</li><li><strong>Le retour n'est pas garanti :</strong> il dépend de l'accord du bénéficiaire. Votre banque doit vous en informer.</li><li><strong>Délai :</strong> la banque du bénéficiaire doit répondre à un RFRO dans les 15 jours ouvrés bancaires qui suivent sa réception.</li><li><strong>Réponses négatives possibles :</strong> AC04 si le compte est clôturé, AM04 si le compte n'a plus les fonds.</li></ul>"
   },
   {
    "h": "AC03 ou AC01 ?",
    "html": "<ul><li><strong>AC01 :</strong> la banque destinataire ne reconnaît pas les coordonnées. Le virement n'a pas abouti.</li><li><strong>AC03 :</strong> le compte existe, mais ce n'est pas le bon. Dans le cas du RFRO, le virement a abouti sur un autre compte que celui prévu.</li></ul>"
   },
   {
    "h": "Ce que vous pouvez faire",
    "html": "<ul><li><strong>Corrigez la cause chez vous :</strong> l'EPC recommande d'adapter vos processus de saisie pour éviter de sélectionner un mauvais IBAN, et d'être plus attentif au moment de choisir ou de saisir l'IBAN. Contrôlez vos tiers avant envoi : clé IBAN, cohérence entre le nom et le compte.</li><li><strong>En rejet ou en retour</strong>, demandez au bénéficiaire ou au débiteur ses coordonnées exactes avant de réémettre.</li></ul>"
   }
  ],
  "sources": [
   "CFONB, Liste interbancaire des délais et des codes de motifs de rejet, retour et autres exceptions, version 8.0, juin 2026",
   "CFONB, Liste interbancaire des codes motifs de rejet/retour et autres exceptions, brochure clientèle, version 9, décembre 2019",
   "EPC, Guidance on Reason Codes for SCT Inst R-transactions (EPC059-18), version 7.1"
  ]
 },
 "BE01": {
  "title": "Destinataire non reconnu (nom et compte incohérents)",
  "sections": [
   {
    "h": "Ce que dit le code",
    "html": "<ul><li><strong>Définition ISO :</strong> BE01 porte le nom « InconsistentWithEndCustomer ». L'identification du client final ne correspond pas au numéro de compte associé. Il s'appelait autrefois « CreditorConsistency ».</li><li><strong>Code CFONB :</strong> 16, « DESTINATAIRE NON RECONNU ». Le nom du destinataire n'est pas précisé, ou ne correspond pas aux coordonnées bancaires.</li><li><strong>Où il s'applique :</strong> le CFONB le classe dans les motifs des <strong>virements internationaux (non SEPA)</strong>. Il n'apparaît ni dans les tableaux du virement SEPA, ni dans ceux du prélèvement, ni dans les guides de l'EPC.</li></ul>"
   },
   {
    "h": "Le lien avec la vérification du bénéficiaire (VoP)",
    "html": "<p>Le règlement (UE) n° 260/2012, modifié par le règlement (UE) 2024/886, impose une vérification du bénéficiaire avant chaque virement (article 5 quater) :</p><ul><li><strong>Qui et quand :</strong> la banque du payeur la propose quel que soit le canal. Elle la fait juste après la saisie des informations sur le bénéficiaire, avant que le payeur autorise le virement.</li><li><strong>Comment :</strong> la banque du bénéficiaire vérifie que l'IBAN et le nom concordent. Pour une personne morale, elle peut aussi vérifier un numéro fiscal, un identifiant unique européen ou un LEI.<ul><li>Si les deux concordent presque, le payeur voit le nom réellement associé au compte.</li><li>S'ils ne concordent pas, il est averti que les fonds pourraient partir vers un compte qui n'appartient pas au bénéficiaire prévu.</li></ul></li><li><strong>Ce qui reste possible :</strong> le payeur peut tout de même autoriser le virement.</li><li><strong>Dates :</strong> au plus tard le 9 octobre 2025 pour les banques de la zone euro, et le 9 juillet 2027 pour celles des autres États membres.</li></ul><p><strong>Ce que ça change :</strong> la vérification détecte <strong>avant l'envoi</strong> l'incohérence entre le nom et le compte que BE01 signale <strong>après coup</strong>. Pour les virements en euros soumis à cette vérification, ce type de rejet devrait donc se raréfier. Le CFONB range aujourd'hui BE01 parmi les motifs des virements internationaux : c'est là que le code reste le plus utile.</p>"
   },
   {
    "h": "Le piège des remises de fichiers",
    "html": "<p>Une entreprise, c'est-à-dire un client qui n'est pas consommateur, peut <strong>renoncer</strong> à la vérification pour ses ordres groupés, par exemple un fichier pain.001. Elle peut revenir sur ce choix à tout moment, et sa banque doit l'informer des conséquences sur sa responsabilité (article 5 quater, paragraphes 6 et 7). Sans vérification, seule la qualité du référentiel de tiers protège l'entreprise.</p>"
   },
   {
    "h": "Ce que vous pouvez faire en cas de BE01",
    "html": "<ul><li>Vérifiez auprès du bénéficiaire le nom exact du titulaire du compte, c'est-à-dire sa raison sociale telle que sa banque la connaît.</li><li>Corrigez votre référentiel de tiers avant de réémettre.</li><li>Pour un virement international, vérifiez aussi les données attendues par le pays de destination. Le guide « Virements internationaux » de l'app les détaille, pays par pays.</li></ul>"
   }
  ],
  "sources": [
   "CFONB, Liste interbancaire des délais et des codes de motifs de rejet, retour et autres exceptions, version 8.0, juin 2026",
   "Règlement (UE) n° 260/2012 modifié par le règlement (UE) 2024/886, article 5 quater (vérification du bénéficiaire)"
  ]
 }
};
