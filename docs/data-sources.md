# Data Sources

Where the facts shown to residents come from. Every factual claim on the site
should trace back to an entry here.

| Source                                                                                                                                                                                      | Publisher / author                                                   | Document date                                          | Type                                   | Supports                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Last checked                                 |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- | ------------------------------------------------------ | -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| [DAVAO: A BRIEF HISTORY (PDF)](https://davaocity.gov.ph/wp-content/uploads/2018/09/Davao-History.pdf)                                                                                       | Davao City Government; excerpts from Ernesto I. Corcino's manuscript | September 2018                                         | Official (city government website)     | Home page history timeline (`src/locales/en/common.json`, `history.*` keys)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | 2026-11-17                                   |
| [Standing Committees of the 21st City Council (PDF)](https://www.davaocity.gov.ph/wp-content/uploads/2025/07/21st-COUNCIL-STANDING-COMMITTEE-1.pdf)                                         | Office of the Sangguniang Panlungsod, Davao City                     | As of July 1, 2025                                     | Official (city government website)     | Councilor names in `content/government/officials/officials.json` (`councilDistricts`); committee chairs (`chairs` on each member) and `COMMITTEES_AS_OF`. The Vice Mayor's two chairs are left out: he held them as a councilor                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | 2026-12-05                                   |
| [21st City Council of Davao, member list (image on "Listing of SP Members")](https://sp.davaocity.gov.ph/?page_id=13095)                                                                    | Office of the Sangguniang Panlungsod, Davao City                     | As of September 15, 2025                               | Official (city council website)        | `councilDistricts` in `officials.json` (which district each councilor represents, the 1st District vacancy and name spellings; both official lists print "Myrna G. L' Dalodo-Ortiz", and the stray "L'" is left out on purpose because it is unclear what it stands for), `exOfficioMembers` (names, roles, dates assumed) and the council composition sentence in `officials.md`                                                                                                                                                                                                                                                                                                                                                             | 2026-12-05                                   |
| [Updated Barangay Directory (PDF)](https://davaocity.gov.ph/wp-content/uploads/2025/02/Updated-Barangay-Directory.pdf)                                                                      | Davao City Government                                                | February 2025                                          | Official (city government website)     | `districtAreas` in `officials.json`: the 182 barangays grouped by congressional and administrative district (54 / 46 / 82). "Cat. Grande" and "Cat. Pequeno" written out as Catalunan Grande and Catalunan Pequeño                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | 2026-12-05                                   |
| [Directory of Davao City Government Department Heads](https://davaocity.gov.ph/know-davao-city/directory-of-davao-city-government-department-heads/)                                        | Davao City Government                                                | Undated (footer © 2026)                                | Official (city government website)     | `MAYOR`, `VICE_MAYOR`, `MAYOR_CONTACT` and `VICE_MAYOR_CONTACT` in `officials.json`, and `MAYOR_PHONES` and `VICE_MAYOR_PHONES`, which split the same numbers into dialable lines with the Davao area code (082) added ("222-0855 to 63" read as lines 222-0855 to 222-0863; the page links the first. The directory does not say which line "Local 228/428" belongs to, so the page shows the locals on both lines until the Office of the Vice Mayor confirms). The `*_CONTACT` keys keep the directory's original text on purpose, so the split can be checked against it: update both when the numbers change. Lists "Sebastian Z. Duterte, City Mayor" and "Rodrigo S. Duterte II, Vice Mayor", so the page says Mayor, not Acting Mayor | 2026-12-05                                   |
| [Rigo Duterte Official Portrait 2026 (Wikimedia Commons)](https://commons.wikimedia.org/wiki/File:Rigo_Duterte_Official_Portrait_2026.jpg)                                                  | Office of the City Vice Mayor (via its Facebook page)                | February 27, 2026                                      | Image (government work, public domain) | `public/images/officials/rodrigo-duterte-ii.jpg` (resized to 300px wide for the page). Government works carry no copyright in the Philippines (RA 8293, Sec. 176)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | 2026-12-05                                   |
| [Sebastian "Baste" Z. Duterte (09-29-2026) (cropped) (Wikimedia Commons)](<https://commons.wikimedia.org/wiki/File:Sebastian_%22Baste%22_Z._Duterte_(09-29-2026)_(cropped).jpg>)            | Wendell D. Alinea, Senate Social Media Unit                          | September 29, 2026                                     | Image (government work, public domain) | `public/images/officials/sebastian-duterte.jpg` (resized to 300px wide for the page). Taken at the Vice President's impeachment trial; no official portrait of the Mayor was found, so this is used until one is                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | 2026-12-05                                   |
| [House member portraits, 20th Congress](https://congress.gov.ph/house-members)                                                                                                              | House of Representatives of the Philippines                          | Undated (20th Congress)                                | Image (government work)                | `paolo-duterte.jpg`, `omar-duterte.jpg` and `isidro-ungab.jpg` in `public/images/officials/` (re-compressed copies of `docs.congress.hrep.online/members/20th/duterte-p.jpg`, `duterte-o.jpg` and `ungab.jpg`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | 2026-12-05                                   |
| [House Members – 20th Congress](https://congress.gov.ph/house-members)                                                                                                                      | House of Representatives of the Philippines                          | Undated (20th Congress, 2025–2028)                     | Official (House of Representatives)    | `congressionalReps` in `officials.json`: Paolo Z. Duterte (1st District), Omar Vincent S. Duterte (listed as "Omar Vincent Sangkola", 2nd District), Isidro T. Ungab (3rd District). The site blocks scripts; open it in a browser                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | 2026-12-05                                   |
| [Baste, Rigo take oath as mayor, vice mayor of Davao City](https://www.gmanetwork.com/regionaltv/news/112564/baste-rigo-take-oath-as-mayor-vice-mayor-of-davao-city/story/)                 | GMA Regional TV                                                      | January 2026                                           | News                                   | `MAYOR` and `VICE_MAYOR` in `officials.json`, and the 1st District council vacancy                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | 2026-11-17 (search listing only)             |
| [Acting Mayor Sebastian, Vice Mayor Rodrigo Duterte II formally assume posts](https://mb.com.ph/2026/01/23/acting-mayor-sebastian-vice-mayor-rodrigo-duterte-ii-formally-assume-posts)      | Manila Bulletin                                                      | January 23, 2026                                       | News                                   | Same as above                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | 2026-11-17 (search listing only)             |
| [Highlights of the Davao Region population, 2024 Census of Population](https://rsso11.psa.gov.ph/content/highlights-davao-regions-population-based-2024-census-population-popcen)           | Philippine Statistics Authority, Region XI                           | 2025 (counts as of July 1, 2024; Proclamation No. 973) | Official (PSA)                         | Population `1,848,947` in `src/data/glance.yaml`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | 2026-11-25                                   |
| [Davao del Sur statistical tables, QS-2025-02PSO24-04 (PDF)](https://rsso11.psa.gov.ph/system/files/11RSSO-DEL-SUR/Attachments/QS-2025-02PSO24-04.pdf)                                      | Philippine Statistics Authority, Davao del Sur                       | 2025                                                   | Official (PSA)                         | 182 barangays, 11 administrative districts, 3 congressional districts in `src/data/glance.yaml`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | 2026-11-25                                   |
| [Davao City profile](https://www.philatlas.com/mindanao/r11/davao-city.html)                                                                                                                | PhilAtlas                                                            | Undated                                                | Secondary (directory)                  | Land area 2,443.61 km² in `src/data/glance.yaml` (`verified: false`, hidden on the site)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | 2026-11-25                                   |
| [“Davao's Golden Time of 2021”, Facebook post](https://www.facebook.com/photo/?fbid=1777249352458452&set=pcb.1777255865791134)                                                              | Rembert Vergara Jr. (first-place entry, per the post)                | 2021                                                   | Image (third-party artwork)            | `public/images/city-of-davao-artwork.jpeg` and `-900.jpg`, shown on the home page Melting Pot section and the History page; credited by link in `src/data/artwork.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | 2026-11-25 (link supplied by the maintainer) |
| [Directory of Davao City Government Department Heads](https://davaocity.gov.ph/know-davao-city/directory-of-davao-city-government-department-heads/)                                        | Davao City Government                                                | Undated (footer © 2026)                                | Official (city government website)     | `content/government/departments/index.yaml`: office names, `heads` and `contact` for 50 of the Directory's 51 rows (DILG Field Operations Office left out as a national office). `contact` keeps the Directory's text; `phones` splits it into dialable lines with the (082) area code. Its "City Mayor's Office" row (the Chief of Staff) is folded into Office of the City Mayor, and its three City Administrator rows into one office                                                                                                                                                                                                                                                                                                     | 2026-12-07                                   |
| [Davao City Departments](https://davaocity.gov.ph/departments/)                                                                                                                             | Davao City Government                                                | Undated (footer © 2026)                                | Official (city government website)     | `index.yaml`: offices missing from the Directory (Business Bureau, Davao City Central 911 Emergency, Peace 911, Office for Senior Citizens Affairs, Educational Benefit System Unit, Lingap, City Information Office, and City Archives and Records Office and Records and Correspondence Division as two offices), the other names in `aliases`, and `officePage` links. Its City Veterinarian's Office link is malformed ("https:https://") and is fixed in `index.yaml`                                                                                                                                                                                                                                                                    | 2026-12-07                                   |
| City office pages (listed below the table)                                                                                                                                                  | Davao City Government                                                | Undated (footer © 2026)                                | Official (city government website)     | What each office does, which sets its `group` in `index.yaml`; the City Information Office line (082) 227-2500 in its `phones`; and the head and phone conflicts listed under "Needs verification"                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | 2026-12-07                                   |
| [Citizen's Charter, Revised, Volume I (PDF)](https://www.davaocity.gov.ph/wp-content/uploads/2024/05/CITY-GOVERNMENT-OF-DAVAO_REVISED-CC_VOLUME-I_20240426.pdf)                             | Davao City Government                                                | April 26, 2024                                         | Official (city government website)     | That Business Bureau and the Directory's Business Permits and Licenses Division are one office in `index.yaml`: the charter's "Business Bureau" section lists "Issuance of Business Permit" with "Office or Division: City Mayor's Office - Permits & Licenses Division". It names the City Information Office only as "Office of the City Mayor – City Information Office (CIO)", never the Public Information & Production Division                                                                                                                                                                                                                                                                                                         | 2026-12-08                                   |
| [Citizen's Charter, Revised, Volume II (PDF)](https://www.davaocity.gov.ph/wp-content/uploads/2024/05/CITY-GOVERNMENT-OF-DAVAO_REVISED-CC_VOLUME-II_20240426.pdf)                           | Davao City Government                                                | April 26, 2024                                         | Official (city government website)     | The "Services in the Citizen's Charter" list in `city-social-welfare-and-development-office.md` (its CSWDO section, items 1 to 15; items 14 and 15 have the same title and description, so they are listed once). Its closing directory gives the CSWDO's old address, the Old City Library Building (not used; see the CSWDO entry below the table)                                                                                                                                                                                                                                                                                                                                                                                          | 2026-12-10                                   |
| [Citizen's Charter 2026, Volume I](https://davaocity.gov.ph/transparency/citizens-charter-handbook/) (linked from the City's Citizen's Charter page as "Open Volume 1", a Google Drive PDF) | Davao City Government                                                | August 25, 2026 (PDF creation date)                    | Official (city government website)     | Replaces the 2024 Volume I for every guide and office page that cites the Charter: business permits, CEE market stalls, cemeteries and the Recreation Center, CAgrO, CHO, CENRO, CEE, CGSO, CPDO zoning and locational clearances, CDRRMO and other Volume I offices. See "Citizen's Charter 2026 check" below the table                                                                                                                                                                                                                                                                                                                                                                                                                      | 2026-12-29                                   |
| [Citizen's Charter 2026, Volume II](https://davaocity.gov.ph/transparency/citizens-charter-handbook/) (linked from the same page as "Open Volume 2", a Google Drive PDF)                    | Davao City Government                                                | August 25, 2026 (PDF creation date)                    | Official (city government website)     | Replaces the 2024 Volume II: CSWDO, PESO, CVO, Housing Office, City Library, EBSU, Lingap, OCBO, OSCA, CTTMO, City Treasurer's market and cemetery charges, and the list of offices (pp. 705-709). See "Citizen's Charter 2026 check" below the table                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | 2026-12-29                                   |

City office pages used for `index.yaml` (all Davao City Government, undated,
footer © 2026; last checked 2026-12-07):

- [Business Bureau](https://davaocity.gov.ph/business-bureau/). Also the
  source of its office page (`business-bureau.md` and `.json`): description,
  services, hours, email, Facebook. The street (San Pedro St.) and the Online
  BPLS link come from
  [Processing of Business Permits](https://davaocity.gov.ph/services/social-services/processing-of-business-permits/).
  That page and the 2026 renewal notice give other locals for questions
  (380/381; 377, 378, 379, 381). `phones` keeps the Directory's 377/378 and
  adds the Processing page's 380/381 for business permit questions.
- [City Treasurer's Office](https://davaocity.gov.ph/departments/fiscal-management/city-treasurers-office/)
  (checked 2026-12-08). Source of its office page (`city-treasurers-office.md`
  and `.json`) and its `description`: services, address (Room 1, City Hall),
  hours and email, and the "225-02-00 (hotline)" line added to its `phones`.
  (An older copy at https://davaocity.gov.ph/city-treasurers-office/ is
  titled "TEST PAGE"; it is not used.)
- [City Civil Registrar's Office](https://davaocity.gov.ph/city-civil-registrars-office/)
  (checked 2026-12-08). Source of its office page
  (`city-civil-registrars-office.md` and `.json`) and its `description`:
  address, hours, email, Facebook, the service groups and the ₱50.00 BREQS
  fee (described there as an "NSO service outlet"; the page is undated, so the
  office page asks residents to confirm it still runs). The full list of services and the district registration extension
  offices come from the 2026 Citizen's Charter (Volume I, pp. 365 to 429;
  see the table). Its address
  ("A. Pichon Magallanes Street") and the Business Bureau's (San Pedro St.)
  name different streets for the same Sangguniang Panlungsod Building; each is
  kept as its own City page gives it, by choice. (On Google Maps the building
  sits between San Pedro St. and Magallanes Street, so both may be right.)
- [City Assessor's Office](https://davaocity.gov.ph/departments/fiscal-management/city-assessors-office/)
  (checked 2026-12-08). Source of its office page (`city-assessors-office.md`
  and `.json`) and its `description`: address (Ground Floor, SP Building, San
  Pedro St.), hours and email. The full list of services and the district
  offices (Bunawan, Talomo, Toril, Tugbok and Calinan, Volume I p. 347) come
  from the 2026 Citizen's Charter (Volume I, pp. 217 to 352; see the table). The page gives local 372
  where the Directory gives 370 (see "Needs verification"). Its Facebook link
  comes from the Davao City Departments page (checked 2026-12-10).
- [City Health Office](https://davaocity.gov.ph/departments/social-services/city-health-office/)
  (checked 2026-12-08). Source of its office page (`city-health-office.md` and
  `.json`) and its `description`: services, address (Magallanes Street), hours,
  both emails, and the two mobile numbers added to its `phones`. Further
  services (hospital admission at the Marilog and Paquibato District
  Hospitals, health cards, home death certification, exhumation permits, the
  Mental Wellness Center for the Homeless) come from the 2026 Citizen's
  Charter, Volume I (pp. 562 to 593). The outpatient, accident and emergency,
  autopsy and insurance-claim certificate services the 2024 edition listed
  are not in the 2026 edition and were removed on 2026-12-29. Its Facebook link comes from the Davao City
  Departments page (checked 2026-12-10). The page names a different head from
  the Directory (see "Needs verification").
- [City Social Welfare and Development Office](https://davaocity.gov.ph/departments/social-services/city-social-services-development-office/)
  (checked 2026-12-08; the same page is at https://www.davaocity.gov.ph/?p=1360).
  Source of its office page
  (`city-social-welfare-and-development-office.md` and `.json`) and its
  `description`: services, hours, email, the A. Pichon St. address and the
  "(Telefax)" note on 225-0417. The same page also says the office is at the
  "Old City Library Bldg., Bolton Street", and the directory at the end of
  Charter Volume II says the same. Both are out of date: the City's news
  article
  [New Davao social welfare office ready to provide better service to Dabawenyos](https://davaocity.gov.ph/social-services/new-davao-social-welfare-office-ready-to-provide-better-service-to-dabawenyos/)
  (August 30, 2020) says the CSWDO, at the old City Library building since
  1992, moved to its new five-storey building at the back of the City Hall
  Annex. SunStar's
  [Davao City launches Project Pagpaambit](https://www.sunstar.com.ph/davao/davao-city-launches-project-pagpaambit)
  (October 28, 2026, credited to the City Information Office) gives the office
  as "at the back of the City Hall Annex in A. Pichon Street". So only A.
  Pichon St. is shown, here and in the four social-welfare guides (resolved
  2026-12-10). Its map link uses coordinates (see the map note below). Its Facebook link comes from the Davao City Departments
  page. The list of services in the Citizen's Charter comes from its CSWDO
  section in Volume II (see the table); Volume I has no CSWDO section. The
  Certificate of Low Income and indigency certification named as CSWDO papers
  come from other offices' requirements in Volume I.
- [City Environment and Natural Resources Office](https://davaocity.gov.ph/city-environment-and-natural-resources-office/)
  (checked 2026-12-13). Source of its office page
  (`city-environment-and-natural-resources-office.md` and `.json`) and its
  `description`: services, address (CENRO Motorpool, Brgy. Maa, Talomo
  District), hours, email, Facebook, and the (082) 244-0094 line added to its
  `phones`. The page names the same head as the Directory. Its services list
  gives figures (112 barangays, 21 parks, 7 monuments, 8 nurseries) that the
  undated page may not keep current, so the office page leaves them out. The
  certificate, quarry permit, special collection, Emission Discharge Ticket
  and citation ticket services come from the CENRO section of the 2026
  Citizen's Charter, Volume I (pp. 532 to 550). Its map link is covered in
  the map note below.
- [City Agriculturist Office](https://davaocity.gov.ph/departments/economic-development/city-agriculturist-office/)
  (checked 2026-12-13). Source of its office page (`city-agriculturists-office.md`
  and `.json`) and its `description`: address (City Hall Annex Bldg.; the
  page's "4th Floor" is left out, see below), hours, the agri@davaocity.gov.ph email, and the
  (082) 228-6582 line added to its `phones`. The page also gives
  agriculture.davaocity@gmail.com; it is left out in favour of the official
  address, which the Departments page gives too, here and in the three
  agriculture guides (removed there 2026-12-13). The Davao City Departments
  page links this office to "#", not to this page, so the page was found
  through the agriculture guides' sources. Its Facebook link comes from the
  Departments page (checked 2026-12-13). The full list of services comes from
  the City Agriculturist's Office section of the 2026 Citizen's Charter,
  Volume I (pp. 140 to 202, services 1 to 25). The page names Mr. Leo Brian
  D. Leuterio as head; the Directory names Mr. Antonio R. Obsioma (Acting
  Department Head), and `heads` follows the Directory (resolved 2026-12-13), a
  deliberate exception to the `heads` rule in `index.yaml` because dated City
  news settles it.
  Mr. Leuterio took office as OIC in 2016 and is named in City and PNA news up
  to 2022 (PNA,
  [Davao City food terminal complex set to open this month](https://www.pna.gov.ph/articles/1171719),
  April 2022). City Government news names him as CAgrO Officer-in-Charge
  ("Antonio Obsioma" on February 20, 2025; "Dr. Antonio Obsioma" on April 22, 2026) from
  [City govt completes 2nd solar-powered irrigation system in Paquibato](https://davaocity.gov.ph/agriculture/city-govt-completes-2nd-solar-powered-irrigation-system-in-paquibato/)
  (February 20, 2025) to
  [CAGRO boosts seedling distribution](https://davaocity.gov.ph/agriculture/cagro-boosts-seedling-distribution/)
  (April 22, 2026), and Mindanao Times calls him "Dr. Antonio Obsioma, CAgrO
  acting department head" in
  [Davao City eyes high-yield varieties, mega facility to store up food supply](https://www.mindanaotimes.com.ph/davao-city-eyes-high-yield-varieties-mega-facility-to-store-up-food-supply/)
  (November 20, 2026). The office's main office moved to the Davao Food
  Terminal Complex in Toril for a building repair in April 2025
  ([Davao City Agri Office transfers to temporary office](https://davaocity.gov.ph/agriculture/davao-city-agri-office-transfers-to-temporary-office/),
  April 21, 2025); the April 22, 2026 article places it at the City Hall Annex
  again. That article puts the Annex "along Magallanes Street, fronting the
  Sangguniang Panlungsod Building", where the City page says A. Pichon St., so
  the office page's "Where" names no street. Neither article gives a floor,
  so the office page also leaves out the undated City page's "4th Floor", and
  the three agriculture guides that gave "4th Floor ... A. Pichon St." now
  give only the building (changed 2026-12-13).
- [Disaster Risk Reduction and Management Office](https://www.davaocity.gov.ph/departments/social-services/cmo-disaster-council/)
  (checked 2026-12-13). Source of its office page
  (`disaster-risk-reduction-and-management-office.md` and `.json`) and its
  `description`: services, address (Central 911 Compound, Daang Patnubay,
  Sandawa, Matina), hours, the cdrrmo@davaocity.gov.ph email and Facebook. Its
  three phone numbers match the Directory's, and it names the same head (as
  "Mr. Alfredo D. Baloran", with no position). The page also gives
  drrmodvocity@ymail.com; it is left out in favour of the official address,
  which the Davao City Departments page gives too. The Departments page links
  this office to "#", not to this page, so the page was found through the
  disaster guides' sources. The full list of services, and Central 911 as its
  Local Emergency Communications and Response Division, come from the CDRRMO
  section of the 2026 Citizen's Charter, Volume I (pp. 451 to 465, services 1
  to 5).
- [City Veterinarian's Office](https://davaocity.gov.ph/city-veterinarians-office/)
  (checked 2026-12-14). Source of its office page (`city-veterinarians-office.md`
  and `.json`) and its `description`: services, address (2nd Floor, City Hall
  Annex Bldg., Pichon St.), hours, the cvo@davaocity.gov.ph email, and the
  head, Dr. Gay Z. Pallar (Acting Head), the same as the Directory. Its locals
  (351 to 353) differ from the Directory's (351/349) and the 2024 Citizen's
  Charter's (352), so none is shown. `phones` is (082) 225-3050, which every
  dated City news item that gives a CVO number uses, from
  [February 28, 2025](https://davaocity.gov.ph/health/city-vet-all-set-for-rabies-awareness-month/)
  to [December 3, 2026](https://davaocity.gov.ph/health/city-vet-rolling-out-services-in-barangays-december-schedule-bared/)
  ("their telephone number at 225-3050 or visit their main office located in
  the City Hall Annex Building"; resolved 2026-12-14). The older page's
  direct lines appear in no recent source and are not shown; the livestock
  guide uses 225-3050 too (updated 2026-12-14).
  The Davao City Departments page links this office to a malformed
  "https:https://" URL. Its Facebook link comes from the Departments page
  (checked 2026-12-14). An older City page
  (https://davaocity.gov.ph/departments/economic-development/city-verterinarians-office/)
  lists the same services but names Dr. Maria Corazon B. Sepulveda and gives
  (082) 225-0511 and 225-0530. City news names Dr. Sepulveda as "CVO Head" on
  [April 14, 2025](https://davaocity.gov.ph/local-government/cvo-continues-to-offer-free-services-for-animals-in-april/)
  and Dr. Pallar as "Acting Officer-in-Charge of the CVO" on
  [January 29, 2026](https://davaocity.gov.ph/health/over-160k-pets-vaccinated-as-cvo-boosts-animal-welfare-program/),
  so `heads` follows the Directory. The dog and cat services and the City
  Pound address come from the CVO section of the 2026 Citizen's Charter,
  Volume II (pp. 221 to 234, services 1 to 6).
- [Medical Assistance](https://davaocity.gov.ph/services/social-services/medical-assistance/)
  (checked 2026-12-14). Source of the Lingap office page (`lingap.md` and
  `.json`) and its `description`: the program belongs to the City Mayor's
  Office, serves residents "especially ... indigent families", and the
  lingap@davaocity.gov.ph email. The Davao City Departments page links Lingap
  to "#", so this page was found by searching davaocity.gov.ph. Its Facebook
  link comes from the Departments page (checked 2026-12-14; the
  `?mibextid=ZbWKwL` tracking parameter is left out). The kinds of
  assistance, the steps, the Guarantee Letter and certificates, and "no fee"
  come from the Lingap Para sa Mahirap Program section of the 2026 Citizen's
  Charter, Volume II (pp. 479 to 482). The satellite offices come from
  [City disburses over 1.7 Billion on Lingap Assistance from 2022-2024](https://davaocity.gov.ph/local-government/city-disburses-over-1-7-billion-on-lingap-assistance-from-2022-2024/)
  (March 20, 2025). The three main-office mobile numbers in `phones`
  (0966-860-1552, 0945-399-3775, 0962-335-6853) appear in City news five
  times from
  [February 13, 2025](https://davaocity.gov.ph/social-services/city-govt-allots-p600m-for-lingap-program-2025/)
  ("send a direct message through the numbers ... for the main office") to
  May 8, 2025 (checked 2026-12-14), so each `note` says "text message" and a
  `phoneCaveat` dates them to 2025; the newest Lingap article,
  [Lingap Para sa Mahirap serves 150K clients in 2025](https://davaocity.gov.ph/social-services/lingap-para-sa-mahirap-serves-150k-clients-in-2025/)
  (January 8, 2026), gives no number. Address, head and hours: see "Needs
  verification".
- [Office for Senior Citizens Affairs](https://davaocity.gov.ph/departments/social-services/office-for-senior-citizens-affairs/)
  (checked 2026-12-14). Source of its office page
  (`office-for-senior-citizens-affairs.md` and `.json`) and its
  `description`: services, address (Legislative Bldg. SP G/F, Magallanes St.),
  hours, the osca@davaocity.gov.ph email, and the two lines in its `phones`
  ("(082) 222-8061, (082) 241-1000 Loc 394"); the office is on neither the
  Directory nor a phone list otherwise. The page names no head; `heads`
  comes from City news, which names "OSCA Head Lorenzo Borja" from
  [September 24, 2025](https://davaocity.gov.ph/local-government/first-senior-citizen-community-care-center-in-davao-city-opens/)
  to [June 24, 2026](https://davaocity.gov.ph/social-services/1-6k-seniors-in-davao-receive-annual-subsidy/),
  so `heads` gives "Lorenzo Borja" as the City writes it. SunStar gives
  "Lorenzo C. Borja" on August 1, 2025
  ([More jobs eyed for Davao seniors](https://www.sunstar.com.ph/davao/more-jobs-eyed-for-davao-seniors));
  the middle initial is left out because no City source gives it. Its Facebook
  link comes from the Davao City Departments page (checked 2026-12-14). The
  ID, complaint, veterans' burial assistance and certification services come
  from the OSCA section of the 2026 Citizen's Charter, Volume II (pp. 608 to
  620). Its map uses the Sangguniang Panlungsod pin checked for the Business
  Bureau.
- [City Transport and Traffic Management Office](https://davaocity.gov.ph/departments/infrastructure/city-transport-and-traffic-management-office/)
  (checked 2026-12-14). Source of its office page
  (`city-transport-and-traffic-management-office.md` and `.json`) and its
  `description`: address (CTTMO Compound, Elias B. Lopez Street corner
  Patnubay Street, SIR Matina), hours and the cttmo@davaocity.gov.ph email.
  Its phones match the Directory's. It also gives cttmodavao@outlook.com and
  tmc_davaocity@yahoo.com, left out in favour of the official address. Its
  Facebook link comes from the Departments page. The full list of services
  comes from the CTTMO section of the 2026 Citizen's Charter, Volume II (pp.
  46 to 155, services 1 to 37). The page names PCol. Dionisio C. Abude (Ret)
  as head; `heads` follows the Directory's Atty. Tristan Dwight P. Domingo
  (Acting Department Head). City news names Mr. Abude as CTTMO head as late as
  [June 30, 2026](https://davaocity.gov.ph/transportation-planning-traffic-management/cttmo-issues-fare-matrix-for-tricycles/),
  and Atty. Domingo as "Acting Department Head of the CTTMO" on
  [September 18, 2026](https://davaocity.gov.ph/transportation-planning-traffic-management/road-discipline-key-to-safer-davao-streets-cttmo/)
  (SunStar says the same that day:
  [CTTMO urges road discipline as Davao upgrades traffic system](https://www.sunstar.com.ph/davao/cttmo-urges-road-discipline-as-davao-upgrades-traffic-system)).
- [Office of the Building Official](https://davaocity.gov.ph/departments/infrastructure/office-of-the-building-official/)
  (checked 2026-12-14). Source of the office page
  (`office-of-the-city-building-official.md` and `.json`) and its
  `description`: hours and the ocbo@davaocity.gov.ph email. It names the
  same head as the Directory and gives two of the Directory's three phones.
  Its body also gives ocbo.davao@gmail.com, left out. The Davao City
  Departments page links this office to "#"; the page was found by searching
  davaocity.gov.ph. The full list of permits comes from the OCBO section of
  the 2026 Citizen's Charter, Volume II (pp. 496 to 601, services 1 to 17).
  Its address, "CEO and OCBO Building, A. Pichon St.", is marked unverified
  (see "Needs verification").
- Offices added 2026-12-31 (all checked that day). Each is the source of the
  office's page and its `description`. Emails and Facebook links not credited
  otherwise come from the Davao City Departments page:
  - Davao City Treatment and Rehabilitation Center: [City page](https://davaocity.gov.ph/departments/social-services/davao-city-treatment-and-rehabilitation-center-for-drug-dependents/): address, hours, services and programs. City news of [November 6, 2026](https://davaocity.gov.ph/peace-and-order/dctrcdd-marks-23-years-of-transforming-lives-through-sustainable-recovery/): program length, monthly fees, email, and the Directory's phone and head (the City page and the Charter list give an older number, 293-0252). The 2026 Citizen's Charter, Volume II (pp. 387-388): certificate of rehabilitation. The Charter's office list says "Purok 5"; the City page and City news of November 7, 2025 say Purok 7, which is shown.
  - Integrated Gender and Development Division: [City page](https://davaocity.gov.ph/departments/social-services/integrated-gender-and-development-division/): address, hours, email, role and services. The 2026 Citizen's Charter, Volume II (pp. 472-478): services. City news of [October 3, 2025](https://davaocity.gov.ph/peace-and-order/igdd-urges-public-to-recognize-report-domestic-violence/) and [March 7, 2025](https://davaocity.gov.ph/local-government/igdd-fight-vs-vaw-starts-with-awareness-report-cases-to-authority/): other places to seek help, economic abuse. The mobile number and igdd.davao@gmail.com come from City news of [March 10, 2025](https://davaocity.gov.ph/womens-month/igdd-various-women-concerns-addressed-through-annual-womens-summit/) and the office's Facebook page (read by the maintainer on 2026-12-31), which lists them with local 205. The City page and City news of March 7, 2025 also give 226-8011, but the Charter's office list (p. 707) marks it as a fax line and the Facebook page does not list it, so it is not shown.
  - City Anti-Drug Abuse Council: [City page](https://davaocity.gov.ph/departments/social-services/cmo-sports-cadac/): role, address and hours. It carries the Sports Development Division's head and phone, but the council's own Google Maps pin (given by the maintainer on 2026-12-31) is in the same Recreation Center compound and gives the same 8 AM to 5 PM hours. Activities come from City news of [March 21, 2025](https://davaocity.gov.ph/peace-and-order/city-anti-drug-abuse-council-heightens-youth-education-vs-illegal-drugs/), [October 12](https://davaocity.gov.ph/peace-and-order/cadac-empowers-barangays-boosts-drug-free-community/), [October 27](https://davaocity.gov.ph/peace-and-order/cadac-firms-up-community-based-drug-abuse-prevention-programs/) and [November 24, 2026](https://davaocity.gov.ph/peace-and-order/davao-city-youth-leaders-tapped-for-drug-free-communities/); the last names Jaffar Marohomsalic "Action Officer", matching the Directory's name. Not in the 2026 Charter.
  - Peace 911: [City page](https://davaocity.gov.ph/peace-911/): address, hours, email, phone (local 279) and head. The 2026 Citizen's Charter, Volume II (p. 622): barangay requests. [2025 Annual Report](https://davaocity.gov.ph/wp-content/uploads/2026/04/2025-P911-HIGHLIGHTS-OF-ACCOMPLISHMENTS.pdf): focus programs and 2025 activities. City news of [December 12, 2024](https://davaocity.gov.ph/peace-and-order/peace-911-leads-in-facilitating-frs-amnesty-applications/): amnesty and E-CLIP. City news of March 25, 2026 calls the same head "Acting Head". The line saying it is not an emergency hotline is ours.
  - Public Safety and Security Office: [City page](https://davaocity.gov.ph/public-safety-and-security-office/): address, hours, email, flight permits, inspections and patrols. The 2026 Citizen's Charter, Volume II (pp. 644-662): CCTV, event security and drone services.
  - Vices Regulation Unit: [City page](https://davaocity.gov.ph/departments/social-services/vices-regulation-unit/) (last changed in 2022): email and services. The unit's [own website](https://vrucms.davaocity.gov.ph/) (shows news up to November 2026): Door 7, office days, and the same phone and email. Rules and penalties come from the ordinances it links, [No. 0472-24](https://lissp2.davaocity.gov.ph/uploads/items/18168/Ordinance%20No.%200472-24.pdf) (sections 4, 9 and 11) and [No. 0489-24](https://lissp2.davaocity.gov.ph/uploads/items/17055/Ordinance%20No.%200489-24%20Comprehensive%20Liquor%20Code%20of%20DC.pdf) (sections 6 to 11, 15 and 17). The penalty tables were read as page images, because text extraction loses the merged cells. The 2026 Citizen's Charter, Volume II (pp. 673-676): the two permits. The unit's [own charter](https://vrucms.davaocity.gov.ph/citizens-charter/pdf): the ₱100 certification fee and ₱3,000 as the first-offense fine for smoking and liquor; the ordinances set no second-offense level for individuals, only for establishments, and the page says so. Head: City news of [November 27, 2026](https://davaocity.gov.ph/health/davao-city-firms-up-fight-vs-smoking-vaping/), matching the Directory.
  - Ancillary Services Unit: [City page](https://davaocity.gov.ph/departments/infrastructure/axillary-services-unit/): address, hours and email. The 2026 Citizen's Charter, Volume I (pp. 19-20): drainage and sidewalk clearing. City news of [April 14, 2026](https://davaocity.gov.ph/local-government/asu-prioritizes-flood-hit-areas-for-clearing-operations/): barangay requests. The page's Roxas Night Market role is left out, since City news of May 2022 has the City Economic Enterprise taking vendor applications.
  - City Cooperative Development Office: [City page](https://davaocity.gov.ph/departments/economic-development/city-cooperative-development-office/): address, hours, email and programs. The 2026 Citizen's Charter, Volume I (pp. 430-450): services and district offices. City news of [August 27, 2026](https://davaocity.gov.ph/local-government/davao-city-lgu-expands-livelihood-opportunities-for-dabawenyos/): loan amounts and terms. City news of [September 14, 2026](https://davaocity.gov.ph/local-government/ccdo-unveils-comprehensive-month-long-celebration-for-cooperatives/) gives start-up capital as ₱5,000 to ₱10,000 instead of ₱10,000 to ₱20,000; both are shown with dates. City news of [December 11, 2025](https://davaocity.gov.ph/local-government/davao-city-coop-turns-25/): accreditation requirement. City news of [October 15, 2026](https://davaocity.gov.ph/local-government/16th-cooperative-leaders-conversation-held/) names Prialyn Carpio Officer-in-Charge, as does news of December 11, 2025, so the Directory's Ms. Donna P. España (last named July 8, 2025) is not shown.
  - Davao City Investment Promotion Center: [City page](https://davaocity.gov.ph/departments/economic-development/davao-city-investment-promotion-center/): address, hours, email, services and (082) 285-5750. The 2026 Citizen's Charter, Volume II (pp. 291-295): incentives and filing fee. City news of [July 11, 2025](https://davaocity.gov.ph/local-government/dcipc-boosts-promotions-initiatives-refines-investment-perks/) (help for investors) and [December 15, 2025](https://davaocity.gov.ph/local-government/expanded-tax-holidays-for-msmes-under-new-incentive-code-okd/) (amended code; its text was not opened, so no exemption terms are shown). The Charter's office list (p. 706) still gives "Room 7, Magsaysay Complex", which is not shown.
  - City Economic Enterprise Office: [City page](https://davaocity.gov.ph/departments/fiscal-management/city-admin-economic-enterprise/): address, hours, email, services and (082) 225-3240 (also in the Charter's office list, Volume II p. 705). The 2026 Citizen's Charter, Volume I (p. 184 and pp. 466-491): services. City news of [November 19, 2026](https://davaocity.gov.ph/economy/cee-market-operation-revenue-up-10-12/) (the eight markets) and [July 6, 2026](https://davaocity.gov.ph/local-government/davao-city-reconstitutes-slaughterhouse-management-board/) (slaughterhouses).
  - City Tourism Operations Office: [City page](https://davaocity.gov.ph/departments/economic-development/city-tourism-operations-office/): address, hours, email and services. The 2026 Citizen's Charter, Volume II (pp. 311-385): certificate types. City news of [October 15, 2026](https://davaocity.gov.ph/tourism/ctoo-tells-tourism-biz-owners-renew-register/): yearly renewal. City news of [November 18, 2026](https://davaocity.gov.ph/tourism/ctoo-unveils-pasko-fiesta-sayawan-guidelines/): (082) 285-5755. City news of October 19, 2026 confirms the 4th-floor address, so the trade fairs guide no longer gives the Pasalubong Center (the Charter's office list and the tourism site's undated contact page still do).
  - City College of Davao: [City page](https://davaocity.gov.ph/city-college-of-davao/): address, hours and email. The 2026 Citizen's Charter, Volume II (pp. 678-699): services. City news of [August 6, 2025](https://davaocity.gov.ph/education/city-college-of-davao-enrollees-near-1000/) (programs, free tuition) and [August 9, 2023](https://davaocity.gov.ph/education/city-college-of-davao-classes-start/) (campus). The Departments page's ccd.edu.gov.ph email domain does not exist, so it is not shown.
  - Museo Dabawenyo: City news of [May 13, 2025](https://davaocity.gov.ph/local-government/museo-dabawenyo-event-center-opens-exhibit-a-history-of-davao-city-in-50-objects/): location, opening hours and free admission. [City page](https://davaocity.gov.ph/departments/economic-development/museo-dabawenyo/): role and email; its Pichon St. address predates the 2025 move. The 2026 Citizen's Charter, Volume II (pp. 493-494): tours; its office list still gives the University Ave. address the museum has left.
  - Davao City Culture and the Arts Office: No City page, Departments page entry or 2026 Charter section. Everything on its page comes from the City news items cited there (October 2, 2024 to September 15, 2026). The City uses several names for it; they are search aliases.
  - Sports Development Division: the 2026 Citizen's Charter, Volume II (pp. 663-672): services; p. 708: address, matching the City Anti-Drug Abuse Council page. City news of [December 9, 2025](https://davaocity.gov.ph/sports/sports-organizers-told-to-submit-requests-3-months-before-events/) (road closures), [June 23, 2025](https://davaocity.gov.ph/local-government/city-govt-offers-free-school-for-sports-program-to-young-dabawenyo-athletes/) (free training) and [August 27, 2026](https://davaocity.gov.ph/education/ato-na-scholarship-for-student-athletes-opens-september-2026/) (ATO NA scholarship; [May 7, 2026](https://davaocity.gov.ph/education/davao-city-empowers-athletes-via-scholarship-program/) news adds that applicants must have represented the city; amounts left out because two City articles word them differently). ATO NA eligibility: [Executive Order No. 15, s. 2026](https://drive.google.com/file/d/1WRJRChKuTpQ%5F3MQY1x2Tlqi9FUIK1xDN/view), sections 2 and 3.
  - Davao City Muslim Affairs Office: [Executive Order No. 19, s. 2024](https://davaocity.gov.ph/wp-content/uploads/2024/06/Signed%5FRCD-2024-107415%5FASD060624-35.QR%5F.pdf) (a scan, read by OCR): functions. City news of [November 24, 2025](https://davaocity.gov.ph/local-government/davao-city-muslim-affairs-office-gets-two-new-vehicles/): location and vehicles. City news of [July 2, 2026](https://davaocity.gov.ph/local-government/iranun-deputy-mayor-new-dcmao-chair/): Pamikeren Latip P. Arumpac Jr. became chairman on June 30, replacing Gabriel Nakan. That article credits EO 14; the City's list of executive orders says EO 19. Not in the 2026 Charter.
  - Barangay and Cultural Communities Affairs Division: [City page](https://davaocity.gov.ph/departments/public-administration/barangay-and-cultural-commission-affairs-development/): role, address and community work. The page showed a site error in place of its text, which was read through the site's WordPress feed, so `index.yaml` has no `officePage` and the office page does not link to it. The 2026 Citizen's Charter, Volume I (pp. 27-39): services.
  - Madrasah Comprehensive Development and Promotion Unit: [City page](https://davaocity.gov.ph/madrasah-comprehensive-development-and-promotion-unit/): role, address, hours, email and Facebook. The 2026 Citizen's Charter, Volume II (pp. 484-492): services. City news of [April 10, 2025](https://davaocity.gov.ph/local-government/citys-madrasah-centers-produce-3000-graduates-for-sy-2024-2025/): number of centers, free education.
- Davao City Housing Office: no City page (the Departments page links it to
  "#"). Its office page (`davao-city-housing-office.md` and `.json`) and
  `description` come from the DCHO section of the 2026 Citizen's Charter,
  Volume II (pp. 235 to 290, services 1 to 20), and its email,
  dcho@davaocity.gov.ph, from the Departments page (checked 2026-12-14). The
  Directory's head, Ms. Estela D. Malate, matches City news of
  [August 12, 2026](https://davaocity.gov.ph/local-government/city-govt-partner-agencies-launch-balai-calinan-housing-project/)
  ("Acting Head of the Davao City Housing Office"), except that the news
  spells her first name "Estella"; `heads` keeps the Directory's spelling
  until the office confirms. Its address comes from
  the Housing Office's public advisory on the BALAI Calinan project, posted
  on the City Government of Davao Facebook page on September 24, 2026
  ([post](https://www.facebook.com/photo/?fbid=1115314047677167); link,
  page name, date and caption supplied by the maintainer on 2026-12-14,
  because Facebook refuses automated access): "2nd Floor, Dakudao & Sons
  Bldg. No 3, San Pedro St., corner Anda St., Brgy. 2-A, Poblacion, Davao
  City". SunStar reports the same advisory and address
  ([DCHO warns vs paying fees outside office](https://www.sunstar.com.ph/davao/dcho-warns-vs-paying-fees-outside-office),
  September 27, 2026), and Mindanao Times did on September 25, 2026 (no link
  found on 2026-12-14). The advisory is the office page's summary source, and
  the two housing guides now give the address and email (updated
  2026-12-14). No hours are shown (see "Needs verification").
- [City Engineer's Office](https://davaocity.gov.ph/departments/infrastructure/city-engineers-office/)
  (checked 2026-12-14). Source of its office page (`city-engineers-office.md`
  and `.json`) and its `description`: its role, hours, the
  ceo@davaocity.gov.ph email, and the (082) 227-2960 line added to its
  `phones`. The full list of services comes from the City Engineer's Office
  section of the 2026 Citizen's Charter, Volume I (pp. 492 to 531). The page
  names Atty. Joseph Dominic S. Felizarta as head; `heads` follows the
  Directory's Atty. Janis Louis H. Esparcia (Officer-In-Charge). SunStar names
  Mr. Felizarta "CEO head" on
  [March 5, 2025](https://www.sunstar.com.ph/davao/davao-city-completes-740-infra-projects-over-4-yr-period);
  GMA Regional TV quotes Atty. Esparcia as OIC on
  [August 28, 2025](https://www.gmanetwork.com/regionaltv/news/109929/dpwh-clogged-drainage-lack-of-drains-cause-davao-flooding/story/),
  and the City Council's
  [28th Regular Session calendar](https://sp.davaocity.gov.ph/wp-content/uploads/2026/07/28th-Regular-Session-July-14-2026.pdf)
  (July 14, 2026) lists an indorsement "from Atty. Janis Louis H. Esparcia,
  OIC, Office of the City Engineer". The Directory now lists Mr. Felizarta as
  Acting Assistant City Administrator. Its address, "CEO and OCBO Building,
  A. Pichon St.", comes from the 2024 and 2026 Citizen's Charter, Volume II lists of
  offices (2024 p. 626, 2026 p. 706: "CEO and OCBO Building, Pichon St. Davao City") and the
  City's Bids and Awards Committee bid proposal form
  [B15-2026-06](https://davaocityportal.com/baxia/interface/serve.php?id=21988)
  (November 4, 2026), which gives the office as "4TH FLOOR, CITY ENGINEERS
  OFFICE, A. PICHON ST., DAVAO CITY". The office's City page gives "City Hall
  Drive, San Pedro St.", the general City Hall address that City pages and
  our guides also use for offices inside City Hall (Rooms 2 and 15), so it is
  not used. The bid form is on davaocityportal.com, which is not a \*.gov.ph
  domain and refuses automated access, so the address is marked unverified,
  like the OCBO's (see "Needs verification"), and the road-damage guide asks
  residents to call ahead.
- [Ancillary Services Unit](https://davaocity.gov.ph/departments/infrastructure/axillary-services-unit/)
- [Vices Regulation Unit](https://davaocity.gov.ph/departments/social-services/vices-regulation-unit/)
- [City Anti-Drug Abuse Council](https://davaocity.gov.ph/departments/social-services/cmo-sports-cadac/)
- [City Information Office](https://davaocity.gov.ph/city-information-office/)
  and its [Public Information & Production page](https://davaocity.gov.ph/departments/public-administration/cmo-public-information-production/)
- [Public Employment Service Office](https://davaocity.gov.ph/public-employment-and-service-office/)
  (checked 2026-12-14). Its `phones` come from DOLE XI's
  [job fair schedules](https://ro11.dole.gov.ph/job-fair-schedules/) (page
  saved by the maintainer and read on 2026-12-14; DOLE refuses automated
  access): all seven PESO Davao City rows from October 21 to November 18,
  2026 (for example JFCDCFO-1118-2026-053) give "9093445775 , 2336890".
  Earlier 2026 rows give variants (9093445776, 9093445777, 2236890, 2236891) that look like spreadsheet auto-fill slips and are not used. The
  two numbers match the office's City pages ("(028) 233-6890"; the 2024
  Citizen's Charter, Vol. II p. 628, gives "233-6890", so (028) is a typo
  for (082)) and City news of
  [January 9, 2024](https://davaocity.gov.ph/good-news/overseas-job-hiring-starts-at-january-10/)
  ("0909 344 5775"). The Directory's 225-0198 appears in no recent source and
  is not shown (resolved 2026-12-14). Source of its office page
  (`public-employment-service-office.md` and `.json`) and its `description`:
  services, address (Ground Floor, City Sports Building, Davao City Recreation
  Center, formerly Almendras Gym, Quimpo Boulevard), hours, the
  peso@davaocity.gov.ph email and Facebook. It names the same head as the
  Directory, as does City news of January 27, 2026
  ([Davao City to boost employment drive via 2026 job fairs](https://davaocity.gov.ph/employment/davao-city-to-boost-employment-drive-via-2026-job-fairs/)).
  The page titles the office "Public Employment and Service Office". The
  Charter and a second City page give davao_peso@yahoo.com, ewc_peso@yahoo.com
  and ewc_peso@gmail.com; they are left out in favour of the official address,
  which the Davao City Departments page gives too. The full list of services
  (PESLA, job fair permits, SPES, TUPAD, job referral, employer registration
  and PhilJobNet, jobseeker registration on PhilJobNet, PEIS, and No Objection
  Certificates for local and special recruitment activities) comes from the
  PESO section of the 2026 Citizen's Charter, Volume II (pp. 623 to 642).
  Jobstart, listed in 2024, is not in the 2026 edition, but the office's City
  page still lists it (checked 2026-12-30), so the page keeps it with a note.
- [Educational Benefit System Unit](https://davaocity.gov.ph/departments/economic-development/education-benefit-system-unit/)
  (checked 2026-12-14). Source of its office page
  (`educational-benefit-system-unit.md` and `.json`) and its `description`:
  that it is a unit under the Office of the City Mayor, its role, address
  (Rm 28, Rooftop, Davao City Hall, San Pedro St.), the
  ebsustep@davaocity.gov.ph email, and the (082) 241-1000 local 247 line in
  its `phones` (the directory at the end of Charter Volume II gives the same
  number). The page lists no hours and no head, and the office is not in the
  Directory, so the office page has no Hours fact and `index.yaml` has no
  `heads`. The Davao City Departments page links this office to "#", so the
  page was found through a site search. Its Facebook link comes from the
  Departments page (checked 2026-12-14). The full list of programs, the
  April/June application period, the no-fee rule and the eScholar portal link
  come from the EBSU section of the 2026 Citizen's Charter, Volume II (pp. 389
  to 402, programs 1 to 6); the office page says the amounts are 2026
  Charter figures. The two education guides now use
  the davaocity.gov.ph address and the Departments page's Facebook link
  (updated 2026-12-14; they gave ebsustep@gmail.com before).
- [City Library and Information Center](https://davaocity.gov.ph/davao-city-library-information-center/)
  (checked 2026-12-14). Source of its office page
  (`city-library-and-information-center.md` and `.json`) and its
  `description`: street (C. Bangoy Street, Poblacion District; the street
  number and barangay, "203 C. Bangoy Street, Barangay 34-D", come from the
  City news of May 16, 2025 below), the
  dcl@davaocity.gov.ph email, Facebook, services, and the (082) 285-5599 and
  0968 440 7981 lines in its `phones`. City news gives "(082) 285-5599" on
  [May 16, 2025](https://davaocity.gov.ph/local-government/city-library-serves-over-120k-clients/),
  and the National Library of the Philippines'
  [official directory as of June 2025](https://web.nlp.gov.ph/wp-content/uploads/2025/06/Official-Directory-as-of-June-2025-Rhodora-Valdez.pdf)
  gives "(082) 2855599" for it. The Directory's 241-1000 Local 390/391 predate
  the library's 2022 move out of the SP Building, appear in no recent source,
  and are not shown (resolved 2026-12-14). The page gives hours without
  days; "Monday to Friday, 7:00 AM to 7:00 PM" comes from the Departments
  page's [City Library and Information Center](https://davaocity.gov.ph/departments/public-administration/cmo-library/)
  page (which, like the Charter, still gives the old SP Building address and
  222-7845/227-3137; those are not used) and the library's
  [brochure](https://davaocity.gov.ph/wp-content/uploads/2025/07/Brochure.pdf)
  (uploaded July 2025), which also gives the district libraries (Calinan,
  Toril, Tugbok), the reading centers (Baguio, Buda, Daliao, Marahan) and
  their 8:00 AM to 5:00 PM hours. The page names the same head as the
  Directory (as "Librarian IV"); City news calls her "Officer-in-Charge of
  DCLIC" on July 14, 2026
  ([Davao City launches Local Governance Resource Center](https://davaocity.gov.ph/local-government/davao-city-launches-local-governance-resource-center/)).
  The card, borrowing and mobile library services and their fees come
  from the Davao City Library and Information Center section of the 2026
  Citizen's Charter, Volume II (pp. 297 to 310). Its district library card
  shows ₱30.00 in one step but "TOTAL: None" (p. 307), so the page gives no
  fee for it. Researched 2026-12-30: the library brochure (July 2025) and page
  give no card fees; SunStar (January 19, 2025) quotes the Calinan librarian
  that a library ID is needed only to borrow. The 2026 Charter's closing directory (p. 707) still gives the old address (3rd
  Floor, SP Building) and 225-3137 (fax)/222-7845; the office page says the
  library moved to C. Bangoy Street in 2022, so those are not used.

Office days ("Monday to Friday" in the Hours fact of
`city-assessors-office.json`, `city-health-office.json`,
`city-social-welfare-and-development-office.json`,
`city-environment-and-natural-resources-office.json`,
`city-agriculturists-office.json`,
`disaster-risk-reduction-and-management-office.json`,
`city-engineers-office.json`,
`city-transport-and-traffic-management-office.json`,
`city-veterinarians-office.json`, `office-for-senior-citizens-affairs.json`,
`office-of-the-city-building-official.json` and
`public-employment-service-office.json`; checked 2026-12-10, the CENRO, City
Agriculturist and CDRRMO ones on 2026-12-13, the rest on 2026-12-14). The
8:00 AM to 5:00 PM hours come from each office's City page, which does not
list days. The days come from City-wide sources:
[Gov't services continue on Fridays despite flexible work arrangements](https://davaocity.gov.ph/local-government/govt-services-continue-on-fridays-despite-flexible-work-arrangements/)
(City Government of Davao, April 17, 2026: "The government will continue
delivering services from Monday to Friday, nothing will change", said when
Executive Order No. 08, s. 2026 began Friday work-from-home for offices with
remote functions) and EO No. 33, s. 2026 on the City's
[Executive Orders 2026](https://davaocity.gov.ph/transparency/executive-orders/executive-orders-2026/)
page, which lifts that arrangement and directs all City officials and
employees back to regular on-site work (SunStar,
[Davao City lifts Friday WFH, keeps energy-saving measures](https://www.sunstar.com.ph/davao/davao-city-lifts-friday-wfh-keeps-energy-saving-measures),
October 5, 2026, gives October 2 as the start). For the CSWDO, SunStar's
[Davao City launches Project Pagpaambit](https://www.sunstar.com.ph/davao/davao-city-launches-project-pagpaambit)
(October 28, 2026, credited to the City Information Office) also says "open
Monday to Friday from 8 am to 5 pm". No single official page gives each
office's full schedule. The EO 33 file is a scanned PDF, so only its title
was read. The Business Bureau, City Civil Registrar's Office and City
Treasurer's Office pages still say "(the City's page does not list the
days)".

Map links (`map` on an office's "Where" fact) were checked by hand on Google
Maps on 2026-12-08, each landing on a single pin: "Sangguniang Panlungsod ng
Dabaw, Davao City" (Business Bureau, City Civil Registrar's Office; also used
for the City Assessor's Office) and "Davao City Hall" (City Treasurer's
Office). "Davao City Health Office" (City Health Office) was checked by the
maintainer on 2026-12-10 and lands on a single pin on Magallanes Street. A full
street address can return a list of results instead, so use a place name and
check it before adding one. For the City Social Welfare and Development
Office, the name "Davao City Social Welfare and Development Office" returns a
list of results, so its `map` is the full link to the Google Maps place "City
Social Welfare and Development Office" (7.0632679, 125.6085288) that the
maintainer confirmed on 2026-12-10, without its tracking and language
parameters. A place link opens that place as is. The City Environment and
Natural Resources Office's `map` is likewise the Google Maps place
"CENRO-Davao" (pin 7.0963482, 125.5786093, in Brgy. Maa), given by the
maintainer on 2026-12-13, without its tracking parameters. "Davao City Hall
Annex Building" (City Agriculturist's Office) was checked on 2026-12-13 and
lands on a single pin, which Google gives as A. Pichon St. A search for the
office itself returns only its district offices and unrelated agriculture
offices, so the pin marks the building, not the office. "Davao City Disaster
Risk Reduction and Management Office" (CDRRMO) was checked on 2026-12-13 and
lands on a single pin, which Google gives as "Central 911, Bldg Daang
Patnubay, Talomo".

The map names for the offices added 2026-12-31 were checked that day with an
automated browser, using the same search link the site builds. Each lands on a
single pin whose address matches the page: "Davao City Hall" (Gender and
Development, Peace 911, Economic Enterprise, Barangay and Cultural
Communities), "Davao City Hall Annex Building" (Cooperative Development),
"Ramon Magsaysay Park, Davao City" (Ancillary Services, Muslim Affairs,
Madrasah unit; the pin marks the park, not the office), "Vices Regulation
Unit, Davao City" (the office's own pin in the park, given by the maintainer),
"Davao City Investment Promotion Center" (that office and Tourism, which share
what Google calls the "DCIPC & CTOO Building"), "City College of Davao",
"Museo Dabawenyo Event Center", "Public Safety and Security Command Center,
Davao City", "Davao City Treatment and Rehabilitation Center for Drug
Dependents" and "Davao City Recreation Center" (Sports Development; the pin
marks the center). The Culture and the Arts Office uses the "Davao City
Investment Promotion Center" pin, since it is in that building. The City
Anti-Drug Abuse Council links its own pin, "Davao City Anti Drug Abuse Council (CADAC Davao)", given by
the maintainer. The maintainer checked these pins by hand
on 2026-12-31.

### Citizen's Charter 2026 check (December 2026)

On 2026-12-29 every guide and office page that cited the 2024 Citizen's
Charter was checked against the August 2026 edition (both volumes, linked from
the [Citizen's Charter page](https://davaocity.gov.ph/transparency/citizens-charter-handbook/)).
The March 2026 Volumes I-E and II-E were not used, since the August files are
newer. Each changed fact was read in the 2026 text before it was applied, and
each page now cites the 2026 edition with its page numbers. No peso amount on
the business, market, cemetery or facilities pages changed. The main changes:

- Business permits (Vol I pp. 41-69): the Unified Application Form is no
  longer notarized; pre-assessment is now a separate 20-minute service that
  asks for an FSIC for the Occupancy Permit from the last 9 months and a
  notarized Affidavit of Undertaking; processing is 1 hour 9 minutes online
  and 2 hours 19 minutes onsite.
- Market stall raffle (Vol I pp. 471-472): the bank certificate is dropped,
  the letter needs 3 notarized originals, the total is 4 hours, and the
  Notice of Vacancy may also go on the City's Facebook page.
- Cemeteries (Vol I pp. 475-479): the separate notarization step is gone and
  the total is 55 minutes. Step 3 of the niche lease lists a "5TH Level –
  5,280.00" fee, but the TOTAL cell and the Treasurer's Cemetery Charges
  (Vol II pp. 218-220) list four levels, so it is not shown (see "Needs
  verification").
- City Health Office (Vol I pp. 562-594): only Hospital Admission remains at
  the Marilog and Paquibato District Hospitals (outpatient and accident and
  emergency services are gone); Nutrition Services is gone; the PMC
  schedule (Thursdays, Mondays in Marilog) is gone, and a ₱1,550 fee for
  foreign nationals is added; medical certificates now need lab and imaging
  results; "ERIG" is now "RIG infiltration", without "optional". Annex A
  (p. 594) is still a jumbled table; its values and order match 2024, so the
  existing reading of the certificate and dental fees is kept.
- CSWDO (Vol II pp. 11-45): AICS now also needs a photocopy of a valid
  government ID; the PWD ID no longer needs a medical certificate and takes
  2 pictures (no total time is printed; the steps add up to about 1 day and
  8 hours); the livelihood loan drops the BBMT certificate and feasibility
  study, adds the Livelihood Availment Form and a valid ID, and takes 36 days,
  7 hours and 30 minutes; educational assistance takes 11 days and 4 hours;
  the death benefit lists new documents and excludes holders of life
  insurance; Admission to a Residential Care Facility is gone.
- OSCA (Vol II p. 609): the barangay certification must show the voter's
  precinct number, and applicants must be registered voters of Davao City.
- Housing Office (Vol II pp. 235-290): the New Matina Sites and Services
  lots, the monthly amortization and both ₱500 fees are gone. New services:
  online census tagging through the HMIS, Certificate of Awardee (₱50), Deed
  of Sale (S.I.R. and other sites), Deed of Donation (Panacan), site
  inspections, notices of violation and certificates of no objection. Census
  tagging takes 15 days and 2 hours (TFRR: 19 days and 1 hour); validation 15
  days.
- CAgrO (Vol I pp. 141-200): soil ameliorants added to the seeding materials
  service; boat registration adds a Color Coding Compliance Certification and,
  for renewals, the previous certificate; machinery assistance adds the
  organization's agricultural profile.
- CPDO and OCBO (Vol I pp. 640-683; Vol II p. 496): zoning certification
  takes 3 days, 6 hours and 50 minutes and the 2-storey locational clearance
  4 days, 2 hours and 25 minutes; the floodway and landslide items are gone
  from the 2-storey checklist; the building permit adds architectural and
  civil/structural permit forms.
- City Library (Vol II pp. 297-310), CVO (Vol II pp. 221-234; the City Pound
  address no longer says "Baguio District") and the office pages: see each
  page's Sources line.

- Animal bite treatment and shelter assistance (researched 2026-12-30): the
  ABTC requirements in the check-ups guide come from City news, ["Davao City
  Animal Bite Treatment Center reminds public to take rabies seriously"](https://davaocity.gov.ph/animal-welfare/davao-city-animal-bite-treatment-center-reminds-public-to-take-rabies-seriously/)
  (April 13, 2023): "patients need to present an ID or a birth certificate for
  registration", and PhilHealth ID or MDR holders get a zero balance. The
  relief guide's shelter assistance amounts (₱20,000 totally damaged, ₱15,000
  partially damaged; ₱10,000 sharers and renters, ₱5,000 boarders) come from
  City news of [October 3, 2025](https://davaocity.gov.ph/social-services/cswdo-extends-cash-aid-to-barangay-23-c-fire-victims/)
  and [June 11, 2026](https://davaocity.gov.ph/social-services/cswdo-consolidates-quake-hit-families-for-shelter-aid/),
  which also show the program still runs although neither the 2024 nor the
  2026 Charter lists it. Neither article lists documents, so the guide keeps
  the 2022 Charter's requirements and says to ask.

### Needs verification

Confirm these with the office concerned, or find an official page that lists
them. Remove each item once it has a source, and delete this section when it is
empty.

- Committee chairs (`chairs` in `officials.json`): the only official list is
  from July 1, 2025. SunStar ("21st Davao City Council revamps committee
  chairmanships", March 26, 2026,
  https://www.sunstar.com.ph/davao/21st-davao-city-council-revamps-committee-chairmanships)
  reports a reshuffle: PD 957 housing to Councilor J. Melchor Quitain Jr.,
  Future Generation merged into Information Technology under Councilor Bonz
  Andre Militar, and new committees including Migrant Workers and Culture and
  the Arts. Checked 2026-12-30: the SP's Standing Committees page
  (https://sp.davaocity.gov.ph/?page_id=13776) lists 42 committees, including
  Migrant Workers and "Arts and Culture", with hearings to December 2026 but no
  chairs; one committee page gives a term "December 10, 2025 ~ June 30, 2028". These four changes are shown to residents in the "As reported"
  callout under `# Committee changes` in `officials.md`. The council's
  Standing Committees page (https://sp.davaocity.gov.ph/?page_id=13776) lists
  committee names but no chairs or date. Get the current list from the Office
  of the Sangguniang Panlungsod, then update `chairs` and `COMMITTEES_AS_OF`
  and remove the callout. Checked 2026-12-05: the council's session highlights for January to March 2026 (for example https://sp.davaocity.gov.ph/?p=13904, March 24, 2026) do not list the new chairs.
- City Civil Registrar's Office email: its own City page
  (https://davaocity.gov.ph/city-civil-registrars-office/) gives
  ccrodavaocity@gmail.com; the Departments page
  (https://davaocity.gov.ph/departments/social-services/civil-registrars-office/)
  gives lcr@davaocity.gov.ph. Neither is dated (checked 2026-12-08). Both are
  shown in `city-civil-registrars-office.json`; the davaocity.gov.ph address
  is taken as verified (official domain), the Gmail one is marked
  `verified: false`. Ask the office (241-1000 local 364/365) whether the Gmail
  address is still used, then keep or remove it and remove this item.
- City Agriculturist's Office head's honorific: the Directory gives
  "Mr. Antonio R. Obsioma" (copied into `heads` in `index.yaml`), while City
  news (April 22, 2026) and Mindanao Times (November 20, 2026) give
  "Dr. Antonio Obsioma". Ask the office (241-1000 local 359 or 360) which is
  correct, then update `heads` if needed and remove this item.
- Land area in `src/data/glance.yaml`: only PhilAtlas gives 2,443.61 km².
  Find a PSA or City Government figure, then set `verified: true`.
- Davao artwork ("Davao's Golden Time of 2021" by Rembert Vergara Jr.):
  credited by title and artist, but permission to reuse it on this site is
  not recorded. Confirm with the artist or the contest organizer.
- Merged office in `content/government/departments/index.yaml`: City
  Information Office is taken to be the Directory's Public Information &
  Production Division. Both list Mr. Harvey James C. Lanticse as head, the
  office's City page sits at the slug `cmo-public-information-production` and
  gives (082) 227-2500, but no City page or the 2024 or 2026 Citizen's Charter says
  they are one office. Confirm with the office. The entry carries a comment
  pointing here. Until then it shows only local 219 (from its own page), with
  a `phoneCaveat` naming the Directory's local 264; the division name stays as
  a search alias. (The Business Bureau merge was confirmed on 2026-12-08 by the
  Citizen's Charter; see the table.)
- City Health Office head: the Directory lists Dr. Margie R. Rubio
  (Officer-In-Charge) and Dr. Ma. Rosalita B. Domingo (Asst. City Health
  Officer for Administration); the office's City page names Dr. Tomas Miguel S.
  Ababon. `heads` is left out until the office confirms.
- Lingap main office address, head and hours. The office page shows the SPMC
  address with the "Needs verification" stamp: City news puts the main office
  at the "Malasakit Center Building at the SPMC Compound" on
  [September 2, 2022](https://davaocity.gov.ph/social-services/dabawenyos-urged-to-avail-of-lingap-services-online/)
  and at the "Southern Philippines Medical Center in Bajada" on
  [September 26, 2024](https://davaocity.gov.ph/health/lingap-opens-another-satellite-office/),
  and the 2024 and 2026 Citizen's Charters (Vol. II directory; 2026 p. 707) give "DMC Compound, J.P.
  Laurel Ave." (SPMC's former name), but no 2025 or 2026 source gives the
  address. The undated Medical Assistance page instead gives "ground floor,
  City Hall Bldg, San Pedro St." and (082) 227-2577, and the Charter and 2022
  news give 233-4961; neither number appears in 2025 or 2026 sources, so
  neither is shown. The latest named head is "Ytalia Bohol, Officer-In-Charge
  of the Lingap Program" (City news,
  [February 13, 2025](https://davaocity.gov.ph/social-services/city-govt-allots-p600m-for-lingap-program-2025/));
  no 2026 source names one, so `heads` is left out. Hours: only City news of
  [September 2, 2022](https://davaocity.gov.ph/social-services/dabawenyos-urged-to-avail-of-lingap-services-online/)
  gives them ("the Lingap SPMC main office, open 24/7"; private-hospital
  patients 8 a.m. to 11 p.m.; satellite offices 8 a.m. to 5 p.m.), too old to
  show without confirmation (researched 2026-12-30; lingap.davaocity.gov.ph
  shows only a maintenance notice).
  The guide `go-to-the-local-hospital-for-treatment-or-confinement.md` gives
  the same SPMC address and the 2025 main-office numbers, with a note to
  confirm before going (updated 2026-12-14). The office page cites the 2022
  and 2024 news for the address and says the Medical Assistance page gives
  City Hall instead. The three main-office numbers are also only from 2025:
  confirm they still take text messages.
- Office of the City Building Official address: the 2024 and 2026 Citizen's
  Charter, Volume II lists of offices (2024 p. 626, 2026 p. 706) put it with the City Engineer's Office
  in the "CEO and OCBO Building, Pichon St." (the CEO's address there is
  confirmed by a November 2026 City bid form; see the City Engineer's Office
  entry). The OCBO's City page (undated) and the Online BPLS contact page
  (https://appbts.davaocity.gov.ph/contact) give "City Hall Drive, San Pedro
  St.", the general City Hall address. No 2025 or 2026 source places the OCBO
  itself. Checked again on 2026-12-14: the 2026 Citizen's Charter, Volume
  II-E, repeats the 2024 list ("CEO and OCBO Building, Pichon St.", p. 647)
  and its OCBO services give no location; Executive Order No. 39, s. 2022
  makes the OCBO "an attached office of the Office of the City Engineer" but
  names no location; City news on the OCBO (February 2023, November 2025),
  SunStar (December 2025) and ocbo.davaocity.gov.ph (which shows only the City
  Information Office's address) give none; the City Investment Center's
  building permit guide did not load. The office page shows the Pichon St.
  address with the "Needs verification" stamp; ask the office (225-0932) and
  remove the stamp once confirmed. The City Engineer's Office page carries the
  same stamp on the same address (added 2026-12-14), because its newest
  support is a bid form on davaocityportal.com, not a \*.gov.ph page; ask the
  CEO (224-4144) and remove it once confirmed.
- Educational Benefit System Unit head: no City list names one. City news
  calls Emilio Domingo Jr. "EBSU's Head" on April 8, 2025
  ([EBSU to accept scholarship applications starting April 21](https://davaocity.gov.ph/education/ebsu-to-accept-scholarship-applications-starting-april-21/))
  but "EBSU Technical Assistant" on June 23, 2025
  ([Davao City accepts 424 scholars for school year 2025-2026](https://davaocity.gov.ph/education/davao-city-accepts-424-scholars-for-school-year-2025-2026/));
  SunStar quotes him on EBSU without a title on May 13, 2026. Checked again
  on 2026-12-14: of eight dated mentions from June 2024 to January 2026, only
  three (City news of February 7, 2025 and two of April 8, 2025) say "Head";
  the rest say "Technical Assistant" (SunStar, June 9, 2024; City news of
  April 11, April 30 and June 23, 2025) or "Technical Staff" (City news,
  [January 9, 2026](https://davaocity.gov.ph/education/nine-davao-city-law-school-scholars-pass-2025-bar-examinations/),
  the latest with a title). EBSU runs under an executive order (SunStar,
  [Davao City councilor pushes Ebsu upgrade](https://www.sunstar.com.ph/davao/davao-city-councilor-pushes-ebsu-upgrade),
  February 11, 2026), and no executive order or City list naming its head was
  found. `heads` is left out until EBSU (ebsustep@davaocity.gov.ph) confirms
  who heads it.
- Davao City Housing Office hours: no City page, the 2024 Citizen's Charter,
  the City's September 24, 2026 advisory (which settled the address) or the
  news reports of it give them. Also checked on 2026-12-14: the 2026
  [Citizen's Charter, Volume II-E](https://davaocity.gov.ph/wp-content/uploads/2026/03/CGD_CC2026_VOLUMEIIE.pdf)
  (uploaded March 2026) has a DCHO section (p. 223 on) with no hours, and
  its list of offices (pp. 646 to 650) has no DCHO row; that list repeats
  the 2024 edition (it still puts the City Library in the SP Building). The August 2026
  edition (Vol II pp. 235-290 and 705-709) also has no hours and no DCHO
  row (checked 2026-12-29). The CPDO's 8:00 AM to 5:00 PM is not used,
  since the office is now in a separate building. Ask the office
  (dcho@davaocity.gov.ph).
- Fifth-level niche fee at the Wireless Public Cemetery: the 2026 Citizen's
  Charter (Vol I p. 478) lists "5TH Level – 5,280.00" in one step, but its
  TOTAL cell (p. 479) and the Cemetery Charges (Vol II pp. 218-220) list only
  four levels. Researched 2026-12-30: no ordinance or City news mentions a
  fifth level; City news on Tagakpan Cemetery (May 31, 2024) gives niche fees
  "from P6,160 to P8,800"; the 2017 Revenue Code PDF on busbureau.davaocity.gov.ph
  returns 404. Not shown until CEE Cemetery Operations confirms it.
- Housing Office HMIS portal: the 2026 Citizen's Charter (Vol II pp. 263-266)
  describes online census tagging through the Housing Management Information
  System but gives no web address and no total time. Ask the office.
  Researched 2026-12-30: a web app at https://hmis.davaocity.gov.ph/ is titled
  "Housing Management Information System" and has applicant registration
  pages, but no City page, news item or Charter names it (it was found by
  checking subdomains), so it is not shown. City news of May 27, 2024 said
  CITC was still developing the HMIS. Ask DCHO whether it is the public portal.
- 2-storey locational clearance filing fee: a 2026 step (Vol I p. 671) shows
  "Filing Fee PHP 300.00", while the fee table keeps ₱150 (residential) and
  ₱300 (commercial). The guide keeps the fee table.
  The CPDO's own site (https://cpdo.davaocity.gov.ph/faqs and /charter,
  undated, checked 2026-12-30) gives a third figure: "₱750.00 per hectare"
  for a zoning certificate and locational clearance. Ask the CPDO Zoning
  Division.
- City Assessor's Office local: the Directory gives 241-1000 Local 370, the
  office's City page local 372. The Directory's is shown, with a
  `phoneCaveat`.
- Davao City Housing Office and City Planning and Development Office: the
  Directory gives both 241-1000 Local 241/242. One may be a copy error. Both
  show a `phoneCaveat`. Checked again on 2026-12-14: the Directory (last
  modified September 15, 2025) still gives both offices the same locals, the
  2024 and 2026 Citizen's Charters have no Housing Office phone, and the September 2026
  news reports give only the City hotline, 241-1000. The City's September 24,
  2026 advisory puts the office in the Dakudao & Sons Building, outside City
  Hall, so the City Hall locals may not reach it.
- City Accountant's Office: the Departments page links
  https://accounting.davaocity.gov.ph/, which did not respond on 2026-12-07,
  so `index.yaml` has no `officePage` for it. Add it back once the site loads.
- City Anti-Drug Abuse Council phone: the Directory gives 225-1216, the
  office's City page 221-0031 (the Sports Development Division's line), and its
  Google Maps listing, which no one has claimed, 225-0102. The Directory's is
  shown, with a `phoneCaveat`. No dated source gives a phone (all 19 City news
  items since June 2024 checked 2026-12-31). Ask at adac@davaocity.gov.ph.
- Davao City Muslim Affairs Office chairman's first name: the City writes
  "Pamikeren" in July 2024, July 2026 and August 27, 2026 news (shown),
  "Pamikiren" twice in July 2024 and "Pamikirin" once in October 2026. Confirm
  when next in touch with the office (293-6065).
- Davao City Treatment and Rehabilitation Center email: the City page's text and
  City news of November 2025 and November 2026 all print dctrcdd@gmail.com, which
  is shown. The Departments page gives dcdr@davaocity.gov.ph; the City uses
  "DCDR" for its Davao City Disaster Radio, so that is probably a mix-up. Ask
  the center (226-3664).
- City Tourism Operations Office phone: 285-5755 is shown first because City
  news of September to November 2026 uses it. The Directory (222-1956 to 59),
  the 2026 Charter (222-1956 to 58) and the tourism website still give the
  older lines, but no City news since June 2024 does.
- City Cooperative Development Office phone: City news of May 21 and October 2,
  2025 gives 225-0393, shown with the Directory's 241-1000 local 354/357. Its
  City page gives 225-0305 and 225-1346, and the 2026 Charter (Vol II p. 706)
  locals 356 and 354.
- City Cooperative Development Office start-up loans: City news of November and
  December 2024, March 25 and August 27, 2026 gives ₱10,000 to ₱20,000; only
  September 14, 2026 gives ₱5,000 to ₱10,000. Both are shown.
- Museo Dabawenyo opening hours: City news of May 13, 2025 gives Monday to
  Saturday, 8:30 AM to 5:30 PM (shown, with its date). The museum's Facebook page
  gives Monday to Friday, 8:30 AM to 5:00 PM, closed on weekends, but was "updated
  about 2 years ago" (read by the maintainer on 2026-12-31), before the Mabini
  Street location opened. The page asks residents to call before a Saturday
  visit. Ask the museum (222-6011) if it opens on Saturdays.
- Davao City Culture and the Arts Office: no City source gives an address, hours
  or email, and its mobile number appears only in the Directory. The address
  shown (2nd Floor, Davao City Tourism, Investment and Promotions Building) was
  given by the maintainer on 2026-12-31 and carries the "Needs verification"
  stamp. Edge Davao (May 2025) puts the office "temporarily" in the same
  building, but no source found gives the floor. Record where the address was
  published, then remove the stamp.
- ATO NA scholarship: when the next applications open. SunStar Davao,
  [Athletes scholarship applications open](https://www.sunstar.com.ph/davao/sports/athletes-scholarship-applications-open)
  (September 2026; text supplied by the maintainer on 2026-12-31, because the
  site refuses automated access), says they ran from September 7 to 30, 2026,
  shown as reported. No City source gives the dates or says if they were
  extended. Eligibility comes from Executive Order No. 15, s. 2026.
- Vices Regulation Unit fine for drinking in public: Ordinance No. 0489-24 (sec.
  15, item 3) sets ₱1,000, but City news of [April 8, 2026](https://davaocity.gov.ph/peace-and-order/over-700-public-drinking-liquor-ban-violators-apprehended/) and the
  unit's own charter give ₱3,000 for liquor ban violations. Both are shown. Also
  ask if the Permit to Sell has a ₱100 fee: the unit's charter lists it, the 2026
  Citizen's Charter does not (224-0079).
- Davao City Indigenous People's Affairs Office: City news of
  [April 28, 2026](https://davaocity.gov.ph/local-government/davao-city-forms-ip-affairs-office/)
  says Executive Order No. 14 created it. It is on neither City list, so it is
  not in the directory.
- City Administrator's Office: the Directory's "241-1000 Local 293/308-1153"
  is read as local 293 plus a direct line, (082) 308-1153.
- City Archives and Records Office and Records and Correspondence Division:
  one Directory row covers both ("Records and Correspondence Division/ City
  Archives and Records Office"), and the Departments page lists them as two
  offices with different emails. Both show the Directory's head and phone.
- No phone on either City list for Office for Senior Citizens Affairs,
  Educational Benefit System Unit and Lingap.
