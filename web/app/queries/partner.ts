import { defineQuery } from 'groq'

/**
 * /partner: the "Partner-Seite" singleton plus every sponsor that may be shown.
 * Only published documents are ever returned (no token, perspective "published");
 * hidden sponsors (showOnWebsite != true) are never fetched.
 * The description is only returned for the Hauptsponsor (the only tier that shows it).
 * "weitere" (funding bodies, associations) may have no logo: the tile then shows the name.
 */
export const PARTNER_PAGE_QUERY = defineQuery(`{
  "page": *[_type == "partnerPage" && _id == "partnerPage"][0] {
    intro,
    becomePartnerText,
    benefits[] { _key, title, text },
    photo { asset, hotspot, crop, alt, credit },
    "dossierUrl": dossier.asset->url,
    contactEmail
  },
  "sponsors": *[_type == "sponsor" && showOnWebsite == true && defined(name) && tier in ["hauptsponsor", "gold", "silber", "bronze", "weitere"]]
    | order(coalesce(order, 9999) asc, name asc) {
      _id,
      name,
      tier,
      url,
      "description": select(tier == "hauptsponsor" => description, null),
      logo { asset }
    }
}`)
