/**
 * The company behind Ignova (DEC-396): one place for the details a UK company must show, used by the Company details
 * page, the footer and the search engine data. The company number is not issued yet, so it says so; never a made-up
 * number.
 */
export const COMPANY = {
  name: "Ignova Limited",
  number: "", // Empty until Companies House issues it.
  office: { street: "Suite A, 82 James Carter Road", locality: "Mildenhall", region: "Suffolk", country: "United Kingdom", postcode: "IP28 7DE" },
} as const;

export const NUMBER_PENDING = "Pending registration";

/** The registered office on one line, in the usual UK order: postcode, then country. */
export const officeLine = () => {
  const o = COMPANY.office;
  return `${o.street}, ${o.locality}, ${o.region}, ${o.postcode}, ${o.country}`;
};

export const companyNumber = () => COMPANY.number || NUMBER_PENDING;
