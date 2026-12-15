export const SITE_CONFIG = {
  siteName: 'PDFDaVinci',
  siteUrl: 'https://pdfdavinci.com',
  adsenseClientId: process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || 'ca-pub-8552016454740259',
  googleSiteVerification: '-eLm-jBtjOPY16PRycplu77TwSyIHujm1G5b1DNUUh0',
  operator: {
    legalName: 'PDFDaVinci Team',
    legalNameBg: 'PDFDaVinci Team',
    legalForm: 'Individual Operator',
    legalFormBg: 'Физическо лице',
    // Note: Personal EGN is intentionally omitted from public pages for GDPR/privacy protection.
    // If operating via a registered company (EOOD/OOD/ET), set the 9-digit EIK here.
    eik: '',
    address: 'zh.k. Bratya Miladinovi, bl. 117, ent. 7, Burgas, Bulgaria',
    addressBg: 'ж.к. Братя Миладинови, бл. 117, вх. 7, гр. Бургас, България',
    country: 'Republic of Bulgaria',
    contactEmail: 'office@pdfdavinci.com',
    supportEmail: 'support@pdfdavinci.com',
    governingLaw: 'Republic of Bulgaria and the European Union',
    governingLawBg: 'Република България и Европейския съюз',
    jurisdictionCourts: 'Competent courts of Burgas, Republic of Bulgaria',
    jurisdictionCourtsBg: 'Компетентните съдилища в гр. Бургас, Република България',
    dpaAuthority: 'Commission for Personal Data Protection (CPDP / КЗЛД), 2 Prof. Tsvetan Lazarov Blvd., 1592 Sofia, Bulgaria',
    dpaAuthorityUrl: 'https://www.cpdp.bg/',
  },
  sameAs: [] as string[],
} as const;

/** FormSubmit (https://formsubmit.co). The first message to this address must be confirmed from the owner's inbox. */
export const CONTACT_FORM = {
  provider: 'formsubmit',
  email: 'office@pdfdavinci.com',
  endpoint: 'https://formsubmit.co/ajax/office@pdfdavinci.com',
} as const;
