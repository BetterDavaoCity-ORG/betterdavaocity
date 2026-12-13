# Data Sources

Where the facts shown to residents come from. Every factual claim on the site
should trace back to an entry here.

| Source                                                                                                                                                                                 | Publisher / author                                                   | Document date                                          | Type                                   | Supports                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Last checked                                 |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- | ------------------------------------------------------ | -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| [DAVAO: A BRIEF HISTORY (PDF)](https://davaocity.gov.ph/wp-content/uploads/2018/09/Davao-History.pdf)                                                                                  | Davao City Government; excerpts from Ernesto I. Corcino's manuscript | September 2018                                         | Official (city government website)     | Home page history timeline (`src/locales/en/common.json`, `history.*` keys)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | 2026-11-17                                   |
| [Standing Committees of the 21st City Council (PDF)](https://www.davaocity.gov.ph/wp-content/uploads/2025/07/21st-COUNCIL-STANDING-COMMITTEE-1.pdf)                                    | Office of the Sangguniang Panlungsod, Davao City                     | As of July 1, 2025                                     | Official (city government website)     | Councilor names in `content/government/officials/officials.json` (`councilDistricts`); committee chairs (`chairs` on each member) and `COMMITTEES_AS_OF`. The Vice Mayor's two chairs are left out: he held them as a councilor                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | 2026-12-05                                   |
| [21st City Council of Davao, member list (image on "Listing of SP Members")](https://sp.davaocity.gov.ph/?page_id=13095)                                                               | Office of the Sangguniang Panlungsod, Davao City                     | As of September 15, 2025                               | Official (city council website)        | `councilDistricts` in `officials.json` (which district each councilor represents, the 1st District vacancy and name spellings; both official lists print "Myrna G. L' Dalodo-Ortiz", and the stray "L'" is left out on purpose because it is unclear what it stands for), `exOfficioMembers` (names, roles, dates assumed) and the council composition sentence in `officials.md`                                                                                                                                                                                                                                                                                                                                                             | 2026-12-05                                   |
| [Updated Barangay Directory (PDF)](https://davaocity.gov.ph/wp-content/uploads/2025/02/Updated-Barangay-Directory.pdf)                                                                 | Davao City Government                                                | February 2025                                          | Official (city government website)     | `districtAreas` in `officials.json`: the 182 barangays grouped by congressional and administrative district (54 / 46 / 82). "Cat. Grande" and "Cat. Pequeno" written out as Catalunan Grande and Catalunan Pequeño                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | 2026-12-05                                   |
| [Directory of Davao City Government Department Heads](https://davaocity.gov.ph/know-davao-city/directory-of-davao-city-government-department-heads/)                                   | Davao City Government                                                | Undated (footer © 2026)                                | Official (city government website)     | `MAYOR`, `VICE_MAYOR`, `MAYOR_CONTACT` and `VICE_MAYOR_CONTACT` in `officials.json`, and `MAYOR_PHONES` and `VICE_MAYOR_PHONES`, which split the same numbers into dialable lines with the Davao area code (082) added ("222-0855 to 63" read as lines 222-0855 to 222-0863; the page links the first. The directory does not say which line "Local 228/428" belongs to, so the page shows the locals on both lines until the Office of the Vice Mayor confirms). The `*_CONTACT` keys keep the directory's original text on purpose, so the split can be checked against it: update both when the numbers change. Lists "Sebastian Z. Duterte, City Mayor" and "Rodrigo S. Duterte II, Vice Mayor", so the page says Mayor, not Acting Mayor | 2026-12-05                                   |
| [Rigo Duterte Official Portrait 2026 (Wikimedia Commons)](https://commons.wikimedia.org/wiki/File:Rigo_Duterte_Official_Portrait_2026.jpg)                                             | Office of the City Vice Mayor (via its Facebook page)                | February 27, 2026                                      | Image (government work, public domain) | `public/images/officials/rodrigo-duterte-ii.jpg` (resized to 300px wide for the page). Government works carry no copyright in the Philippines (RA 8293, Sec. 176)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | 2026-12-05                                   |
| [Sebastian "Baste" Z. Duterte (09-29-2026) (cropped) (Wikimedia Commons)](<https://commons.wikimedia.org/wiki/File:Sebastian_%22Baste%22_Z._Duterte_(09-29-2026)_(cropped).jpg>)       | Wendell D. Alinea, Senate Social Media Unit                          | September 29, 2026                                     | Image (government work, public domain) | `public/images/officials/sebastian-duterte.jpg` (resized to 300px wide for the page). Taken at the Vice President's impeachment trial; no official portrait of the Mayor was found, so this is used until one is                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | 2026-12-05                                   |
| [House member portraits, 20th Congress](https://congress.gov.ph/house-members)                                                                                                         | House of Representatives of the Philippines                          | Undated (20th Congress)                                | Image (government work)                | `paolo-duterte.jpg`, `omar-duterte.jpg` and `isidro-ungab.jpg` in `public/images/officials/` (re-compressed copies of `docs.congress.hrep.online/members/20th/duterte-p.jpg`, `duterte-o.jpg` and `ungab.jpg`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | 2026-12-05                                   |
| [House Members – 20th Congress](https://congress.gov.ph/house-members)                                                                                                                 | House of Representatives of the Philippines                          | Undated (20th Congress, 2025–2028)                     | Official (House of Representatives)    | `congressionalReps` in `officials.json`: Paolo Z. Duterte (1st District), Omar Vincent S. Duterte (listed as "Omar Vincent Sangkola", 2nd District), Isidro T. Ungab (3rd District). The site blocks scripts; open it in a browser                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | 2026-12-05                                   |
| [Baste, Rigo take oath as mayor, vice mayor of Davao City](https://www.gmanetwork.com/regionaltv/news/112564/baste-rigo-take-oath-as-mayor-vice-mayor-of-davao-city/story/)            | GMA Regional TV                                                      | January 2026                                           | News                                   | `MAYOR` and `VICE_MAYOR` in `officials.json`, and the 1st District council vacancy                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | 2026-11-17 (search listing only)             |
| [Acting Mayor Sebastian, Vice Mayor Rodrigo Duterte II formally assume posts](https://mb.com.ph/2026/01/23/acting-mayor-sebastian-vice-mayor-rodrigo-duterte-ii-formally-assume-posts) | Manila Bulletin                                                      | January 23, 2026                                       | News                                   | Same as above                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | 2026-11-17 (search listing only)             |
| [Highlights of the Davao Region population, 2024 Census of Population](https://rsso11.psa.gov.ph/content/highlights-davao-regions-population-based-2024-census-population-popcen)      | Philippine Statistics Authority, Region XI                           | 2025 (counts as of July 1, 2024; Proclamation No. 973) | Official (PSA)                         | Population `1,848,947` in `src/data/glance.yaml`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | 2026-11-25                                   |
| [Davao del Sur statistical tables, QS-2025-02PSO24-04 (PDF)](https://rsso11.psa.gov.ph/system/files/11RSSO-DEL-SUR/Attachments/QS-2025-02PSO24-04.pdf)                                 | Philippine Statistics Authority, Davao del Sur                       | 2025                                                   | Official (PSA)                         | 182 barangays, 11 administrative districts, 3 congressional districts in `src/data/glance.yaml`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | 2026-11-25                                   |
| [Davao City profile](https://www.philatlas.com/mindanao/r11/davao-city.html)                                                                                                           | PhilAtlas                                                            | Undated                                                | Secondary (directory)                  | Land area 2,443.61 km² in `src/data/glance.yaml` (`verified: false`, hidden on the site)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | 2026-11-25                                   |
| [“Davao's Golden Time of 2021”, Facebook post](https://www.facebook.com/photo/?fbid=1777249352458452&set=pcb.1777255865791134)                                                         | Rembert Vergara Jr. (first-place entry, per the post)                | 2021                                                   | Image (third-party artwork)            | `public/images/city-of-davao-artwork.jpeg` and `-900.jpg`, shown on the home page Melting Pot section and the History page; credited by link in `src/data/artwork.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | 2026-11-25 (link supplied by the maintainer) |
| [Directory of Davao City Government Department Heads](https://davaocity.gov.ph/know-davao-city/directory-of-davao-city-government-department-heads/)                                   | Davao City Government                                                | Undated (footer © 2026)                                | Official (city government website)     | `content/government/departments/index.yaml`: office names, `heads` and `contact` for 50 of the Directory's 51 rows (DILG Field Operations Office left out as a national office). `contact` keeps the Directory's text; `phones` splits it into dialable lines with the (082) area code. Its "City Mayor's Office" row (the Chief of Staff) is folded into Office of the City Mayor, and its three City Administrator rows into one office                                                                                                                                                                                                                                                                                                     | 2026-12-07                                   |
| [Davao City Departments](https://davaocity.gov.ph/departments/)                                                                                                                        | Davao City Government                                                | Undated (footer © 2026)                                | Official (city government website)     | `index.yaml`: offices missing from the Directory (Business Bureau, Davao City Central 911 Emergency, Peace 911, Office for Senior Citizens Affairs, Educational Benefit System Unit, Lingap, City Information Office, and City Archives and Records Office and Records and Correspondence Division as two offices), the other names in `aliases`, and `officePage` links. Its City Veterinarian's Office link is malformed ("https:https://") and is fixed in `index.yaml`                                                                                                                                                                                                                                                                    | 2026-12-07                                   |
| City office pages (listed below the table)                                                                                                                                             | Davao City Government                                                | Undated (footer © 2026)                                | Official (city government website)     | What each office does, which sets its `group` in `index.yaml`; the City Information Office line (082) 227-2500 in its `phones`; and the head and phone conflicts listed under "Needs verification"                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | 2026-12-07                                   |
| [Citizen's Charter, Revised, Volume I (PDF)](https://www.davaocity.gov.ph/wp-content/uploads/2024/05/CITY-GOVERNMENT-OF-DAVAO_REVISED-CC_VOLUME-I_20240426.pdf)                        | Davao City Government                                                | April 26, 2024                                         | Official (city government website)     | That Business Bureau and the Directory's Business Permits and Licenses Division are one office in `index.yaml`: the charter's "Business Bureau" section lists "Issuance of Business Permit" with "Office or Division: City Mayor's Office - Permits & Licenses Division". It names the City Information Office only as "Office of the City Mayor – City Information Office (CIO)", never the Public Information & Production Division                                                                                                                                                                                                                                                                                                         | 2026-12-08                                   |
| [Citizen's Charter, Revised, Volume II (PDF)](https://www.davaocity.gov.ph/wp-content/uploads/2024/05/CITY-GOVERNMENT-OF-DAVAO_REVISED-CC_VOLUME-II_20240426.pdf)                      | Davao City Government                                                | April 26, 2024                                         | Official (city government website)     | The "Services in the Citizen's Charter" list in `city-social-welfare-and-development-office.md` (its CSWDO section, items 1 to 15; items 14 and 15 have the same title and description, so they are listed once). Its closing directory gives the CSWDO's old address, the Old City Library Building (not used; see the CSWDO entry below the table)                                                                                                                                                                                                                                                                                                                                                                                          | 2026-12-10                                   |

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
  offices come from the 2024 Citizen's Charter (see the table). Its address
  ("A. Pichon Magallanes Street") and the Business Bureau's (San Pedro St.)
  name different streets for the same Sangguniang Panlungsod Building; each is
  kept as its own City page gives it, by choice. (On Google Maps the building
  sits between San Pedro St. and Magallanes Street, so both may be right.)
- [City Assessor's Office](https://davaocity.gov.ph/departments/fiscal-management/city-assessors-office/)
  (checked 2026-12-08). Source of its office page (`city-assessors-office.md`
  and `.json`) and its `description`: address (Ground Floor, SP Building, San
  Pedro St.), hours and email. The full list of services and the district
  offices (Bunawan, Talomo, Toril, Tugbok and Calinan, Volume I p.264) come
  from the 2024 Citizen's Charter (see the table). The page gives local 372
  where the Directory gives 370 (see "Needs verification"). Its Facebook link
  comes from the Davao City Departments page (checked 2026-12-10).
- [City Health Office](https://davaocity.gov.ph/departments/social-services/city-health-office/)
  (checked 2026-12-08). Source of its office page (`city-health-office.md` and
  `.json`) and its `description`: services, address (Magallanes Street), hours,
  both emails, and the two mobile numbers added to its `phones`. Further
  services (outpatient, admission, emergency, health cards, autopsy,
  insurance-claim certificates, temporary shelter for psychotic vagrants) come
  from the 2024 Citizen's Charter. Its Facebook link comes from the Davao City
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
  and citation ticket services come from the CENRO section of the 2024
  Citizen's Charter, Volume I (pp. 450 to 466). Its map link is covered in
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
  the City Agriculturist's Office section of the 2024 Citizen's Charter,
  Volume I (pp. 121 to 183, services 1 to 25). The page names Mr. Leo Brian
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
  section of the 2024 Citizen's Charter, Volume I (pp. 376 to 384, services 1
  to 5).
- [City Engineer's Office](https://davaocity.gov.ph/departments/infrastructure/city-engineers-office/)
- [Ancillary Services Unit](https://davaocity.gov.ph/departments/infrastructure/axillary-services-unit/)
- [Vices Regulation Unit](https://davaocity.gov.ph/departments/social-services/vices-regulation-unit/)
- [City Anti-Drug Abuse Council](https://davaocity.gov.ph/departments/social-services/cmo-sports-cadac/)
- [City Information Office](https://davaocity.gov.ph/city-information-office/)
  and its [Public Information & Production page](https://davaocity.gov.ph/departments/public-administration/cmo-public-information-production/)
- [Public Employment Service Office](https://davaocity.gov.ph/public-employment-and-service-office/)
- [City Library and Information Center](https://davaocity.gov.ph/davao-city-library-information-center/)

Office days ("Monday to Friday" in the Hours fact of
`city-assessors-office.json`, `city-health-office.json`,
`city-social-welfare-and-development-office.json`,
`city-environment-and-natural-resources-office.json`,
`city-agriculturists-office.json` and
`disaster-risk-reduction-and-management-office.json`; checked 2026-12-10, the
CENRO, City Agriculturist and CDRRMO ones on 2026-12-13). The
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
  the Arts. These four changes are shown to residents in the "As reported"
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
  gives (082) 227-2500, but no City page or the 2024 Citizen's Charter says
  they are one office. Confirm with the office. The entry carries a comment
  pointing here. Until then it shows only local 219 (from its own page), with
  a `phoneCaveat` naming the Directory's local 264; the division name stays as
  a search alias. (The Business Bureau merge was confirmed on 2026-12-08 by the
  Citizen's Charter; see the table.)
- City Health Office head: the Directory lists Dr. Margie R. Rubio
  (Officer-In-Charge) and Dr. Ma. Rosalita B. Domingo (Asst. City Health
  Officer for Administration); the office's City page names Dr. Tomas Miguel S.
  Ababon. `heads` is left out until the office confirms.
- City Assessor's Office local: the Directory gives 241-1000 Local 370, the
  office's City page local 372. The Directory's is shown, with a
  `phoneCaveat`.
- Phone numbers in `index.yaml` where the Directory and the office's own City
  page disagree; the Directory's number is shown. Public Employment Service
  Office: Directory 225-0198, office page "(028) 233-6890" (the (028) prefix
  may be a typo). City Library and Information Center: Directory 241-1000
  Local 390/391, office page 082-285-5599 and 0968 440 7981. Each shows a
  `phoneCaveat` to residents; remove it once the office confirms.
- Davao City Housing Office and City Planning and Development Office: the
  Directory gives both 241-1000 Local 241/242. One may be a copy error. Both
  show a `phoneCaveat`.
- City Accountant's Office: the Departments page links
  https://accounting.davaocity.gov.ph/, which did not respond on 2026-12-07,
  so `index.yaml` has no `officePage` for it. Add it back once the site loads.
- Peace 911: neither City list gives a phone number, and the site's hotlines
  page has no Peace 911 entry, so the office has no `link` or `phones`.
- Office heads in `index.yaml` where the Directory and the office's own City
  page disagree, so no head is shown: City Engineer's Office (Directory:
  Atty. Janis Louis H. Esparcia; office page: Atty. Joseph Dominic S.
  Felizarta), Vices Regulation Unit (Jacy Jay B. Francia; Hernando Q. Las) and
  City Anti-Drug Abuse Council (Jaffar U. Marohomsalic at 225-1216; Michael
  Denton P. Aportadera at 221-0031 on the office page). The City Anti-Drug
  Abuse Council shows the Directory's 225-1216, with a `phoneCaveat` naming
  221-0031.
- Davao City Muslim Affairs Office: the Directory gives "Mr. Gabriel F. Nakan,
  Chairman-Council of 11 Tribal Deputy Mayors", which does not read as this
  office's head, so no head is shown.
- City Administrator's Office: the Directory's "241-1000 Local 293/308-1153"
  is read as local 293 plus a direct line, (082) 308-1153.
- City Archives and Records Office and Records and Correspondence Division:
  one Directory row covers both ("Records and Correspondence Division/ City
  Archives and Records Office"), and the Departments page lists them as two
  offices with different emails. Both show the Directory's head and phone.
- No phone on either City list for Office for Senior Citizens Affairs,
  Educational Benefit System Unit and Lingap.
