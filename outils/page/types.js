// Description des données, pour l'éditeur (JSDoc). Ce fichier n'est pas mis dans la page.

/** @typedef {[string, number]} Quantite Nom anglais d'une ressource, puis quantité */
/** @typedef {[number, number]} Prix Prix actuel, puis moyenne du mois */

/**
 * @typedef {Object} Mine Un type de mine (donnees.json)
 * @property {string} en Nom anglais de la ressource, sert d'identifiant
 * @property {number} lv Niveau de joueur requis
 * @property {number} max Production par heure à 100 %, sans bonus
 * @property {number} prix Prix de base de la mine
 */

/**
 * @typedef {Object} Usine Un type d'usine (donnees.json)
 * @property {string} en Nom anglais, sert d'identifiant
 * @property {string} fr Nom français
 * @property {number} lv Niveau de joueur requis
 * @property {number} cr Crédits de base pour construire
 * @property {Quantite[]} mats Matériaux de base pour construire
 * @property {string} prod Ressource produite (nom anglais)
 * @property {number} lot Quantité produite par lot
 * @property {number} cost Crédits dépensés par lot
 * @property {Quantite[]} ing Ressources consommées par lot
 * @property {number} rate Production par heure et par niveau
 */

/**
 * @typedef {Object} MesMines Ma saisie pour un type de mine
 * @property {number} [n] Nombre de mines
 * @property {number|null} [p] Production totale par heure ; vide = estimée
 */

/**
 * @typedef {Object} Groupe Des mines qui se ressemblent (facultatif)
 * @property {number} n Nombre de mines
 * @property {string} t Type (nom anglais)
 * @property {number} q Qualité moyenne en %
 * @property {number} b Bonus d'amélioration, 0 si aucun
 * @property {number} qg Niveau du QG si elles sont dans son rayon, sinon 0
 */

/**
 * @typedef {Object} RelevePrix Un prix d'expert collé dans « Coller mes mines »
 * @property {string} i Numéro interne unique
 * @property {string} d Date AAAA-MM-JJ, vide si inconnue
 * @property {string} t Type (nom anglais)
 * @property {number} q Qualité en %
 * @property {number} b Bonus, 1 si aucun
 * @property {number} e État en %
 * @property {number} h Niveau du QG si elle est dans son rayon, sinon 0
 * @property {number} p Prix relevé
 */

/**
 * @typedef {Object} Releve Un jour de « Ma progression »
 * @property {string} d Date AAAA-MM-JJ
 * @property {number} g Gain par heure
 * @property {number} m Nombre de mines
 * @property {number} u Total des niveaux d'usines
 */

/**
 * @typedef {Object} Sauvegarde Tout ce qui est enregistré (clé resources-compte-v1)
 * @property {Object<string, number>} f Niveau de chaque usine
 * @property {Object<string, MesMines>} m Mines de chaque type
 * @property {number|null} [budget] Budget du simulateur, en milliards
 * @property {{d:string,p:Object<string,number>}[]} hprix Historique des prix : date, prix de chaque ressource
 * @property {string} res Ressource choisie pour la courbe des prix
 * @property {Groupe[]} groupes Groupes de mines
 * @property {RelevePrix[]} releves Base des prix collés : on ajoute, on ne remplace jamais
 * @property {number} nqg Niveau de mon QG, 4 au départ
 * @property {number|null} plv Niveau de joueur
 * @property {number} tax Taxe de transport sur les achats, en %
 * @property {Object<string, Prix>} prix Prix du marché
 * @property {string} dprix Date des prix, AAAA-MM-JJ
 * @property {Releve[]} h Progression
 * @property {Object} r Réglages de « Faut-il construire ? »
 * @property {Object} c Réglages de « Calcul pour une mine »
 * @property {Object} p Réglages de « Ce que rapporte chaque type »
 * @property {Object<string, [number, number]|null>} t Tri de chaque tableau : colonne, sens
 * @property {Object<string, number>} ferme Titres des sections fermées
 * @property {boolean} [saisie] Ancien réglage, plus utilisé
 * @property {number} [txok] Taxe par défaut déjà appliquée
 */
