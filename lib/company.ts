/**
 * The company behind Ignova (DEC-396): one place for the details a UK company must show, used by the Company details
 * page, the footer and the search engine data. The number is the Founder's, as Companies House issued it.
 */
export const COMPANY = {
  name: "Ignova Limited",
  number: "17618398",
  registeredIn: "England and Wales",
  office: { street: "Suite A, 82 James Carter Road", locality: "Mildenhall", region: "Suffolk", country: "United Kingdom", postcode: "IP28 7DE" },
} as const;

/** The registered office on one line, in the usual UK order: postcode, then country. */
export const officeLine = () => {
  const o = COMPANY.office;
  return `${o.street}, ${o.locality}, ${o.region}, ${o.postcode}, ${o.country}`;
};

/** The footer's legal line: name, where registered, the number and the registered office. */
export const legalLine = (year: number) =>
  `© ${year} ${COMPANY.name}. Registered in ${COMPANY.registeredIn}, company number ${COMPANY.number}. Registered office: ${officeLine()}.`;
