/**
 * Domain types for the Algeria administrative divisions dataset.
 */
export interface Wilaya {
  id: number;
  nom_francais: string;
  nom_arabe: string;
  name_en: string;
  mother_code: number | null;
  created: number;
  law: string | null;
}

export interface Daira {
  id: number;
  wilaya_id: number;
  nom_francais: string;
  nom_arabe: string;
  nombre_communes: number;
}

export interface Commune {
  id: number;
  nom_francais: string;
  nom_arabe: string;
  wilaya_id: number;
  daira: string | null;
  daira_ar: string | null;
  post_code: string;
  daira_id: number | null;
}

export interface Reform {
  year: number;
  law: string;
  description: string;
  journal_officiel?: string;
  [key: string]: unknown;
}

export interface SearchHit {
  type: 'wilaya' | 'daira' | 'commune';
  score: number;
  data: Wilaya | Daira | Commune;
  wilaya_name?: string;
}
