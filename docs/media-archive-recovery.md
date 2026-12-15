# Media archive recovery audit — 14 December 2026

## Scope and verified state

- Baseline `_pages/media.md`: 86 op-ed records, including 66 O Globo columns, 7 Folha records, 3 No Se Mancha records, 2 Valor records, 2 Veja records and 6 other entries. All 66 O Globo records already have local archive links.
- This branch adds one missing Folha article, bringing the catalog to 87 entries, and corrects the publisher-confirmed date for the Folha pension-reform article.
- The local O Globo archive consists of linked bibliographic records; five sampled files explicitly have no article text. The other bodies were not individually certified. O Globo denied direct access to automated web retrieval, so original URLs inherited from the website are not newly certified.
- The external Mercado Popular author index reports 75 records. It is separate from the op-ed catalog: do not add counts mechanically. The archive may include duplicates, variants, coauthors and metadata-only or misattributed items. Selected records were opened, but the whole corpus has not been individually audited.
- The Veja print citation is unresolved: the cited issue number 2504 corresponds to 16 November 2016, not February 2017. Preserve both clues and verify pages 76–77 against the physical/digital issue. A cover/issue reference is not an article link.

## Recovery sources

Four O Globo clipping leads were located. The 15 June 2024 printed newspaper page was visually verified; the other three were found in indexed clipping results but direct PDF retrieval was unsuccessful. A clipping link is not a license to reproduce the PDF or article.

The canonical article pages for The Conversation, VoxEU, the World Bank blog and three No Se Mancha entries were opened. The Conversation provides a CC BY-ND republication workflow with attribution, a backlink and a page-specific counter: https://theconversation.com/us/republishing-guidelines. Use its official republication export and verify the article's license. Do not import third-party images without clearance.

## Ledger

`media-archive-recovery.csv` contains 87 rows (one per catalogued op-ed) and original URL, local record URL, identified external source, source validation, local-body status and reuse status. It excludes third-party press coverage and the 75-record supplemental author index. URLs inherited from the existing site are not automatically verified links. Dates with month precision are retained rather than fabricated.

## Completing the full-text archive

1. Collect the author's submitted/final manuscripts from the original files or sent email attachments, and request a complete publication index and authorized copies from publishers as needed. Obtain explicit permission or identify retained rights, particularly where publisher contracts may limit republication.
2. Match by title, byline, date, canonical URL and edition; compare text with the published version where available. Preserve Portuguese accents, links, tables, figure captions and corrections; distinguish the author's manuscript from the version of record.
3. Store only authorized reusable text and independently cleared figures in the website. For every record capture source, version, date precision, rights basis, coauthors, provenance, and validation status. Use existing local permalinks; do not create duplicate pages for renamed headlines.
4. Render a full-text archive link only after an actual body has been deposited and verified. Otherwise render a clearly labeled bibliographic record and, if known, an external reading/clipping link. No generated reconstruction should be represented as verbatim text.
5. Validate unique titles/URLs/permalinks, links, dates, attribution, status/body consistency and the Jekyll build before deploying. Keep interviews and research coverage separate unless author-written. The existing coverage section has some duplicated/misdirected links needing a separate audit.

This is a source-discovery and bibliography update, not a complete full-text restoration. No publisher text has been copied into the public repository and no production deployment is intended by this draft.

## Published-version recovery update (2026-12-14)

The dedicated [O Globo source ledger](oglobo-published-sources.csv) supersedes the O Globo source-status fields of the initial bibliography ledger. It matches all 66 website records: 31 apparently complete HTML reproductions, one verified print newspaper page, one verified four-page PDF reproduction, seven additional leads (five excerpt/index, one indexed body not directly accessible, one bibliographic lead), and 26 without an alternative source located. See the public-facing index in `_pages/oglobo-source-index.md` and links added to `_pages/media.md`. The blog reproductions were inspected for article body and ending; no character-by-character certification against O Globo is possible. No article text or scans have been republished in the repository, and original dates have not been silently changed. Publisher retrieval and the Internet Archive CDX index were inaccessible through the browser. The remaining 33 records lacking confirmed complete text are the priority for further source recovery, including author-supplied manuscripts or email attachments; preserve published-version and manuscript provenance separately.

## Further source-recovery pass (14 December 2026)

The current O Globo ledger supersedes all earlier counts. One omitted column, *O velho Mercosul no ano novo* (30 December 2023), was identified with a complete-looking HTML reproduction. Two previously unresolved bodies were directly opened: *Os pobres são estratégicos* (mobile page) and *Lula e o xadrez geoeconômico* (desktop query variant reached through a daily archive). The current 67 records comprise 36 apparently complete published versions, six additional newspaper-source leads, four related author-written thread/author-index leads only, and 21 not located. One of the six newspaper leads (*Risco fiscal*) also has an explicit author-written summary. The canonical publisher URL for the newly discovered column remains unverified. The separate HTML copy of *Bolsa Família é o Brasil que deu certo* provides a second source. Author-written social-media variants are not the newspaper text. All local full-text deposits remain separate from external availability: these updates record provenance and accessible sources, not verbatim republication. The Jekyll build and publication-rights checks remain outstanding.

## Authenticated O Globo web-edition audit

[The publisher audit](oglobo-authenticated-web-audit.csv) records all 66 original URLs from the recovery ledger. The signed-in browser displayed a headline, publication date and body for 60 entries, including 24 observed redirects. The media page uses the observed destinations and publisher citations. The audit retains the original URL for each entry. Paragraph counts are DOM observations and do not certify textual equivalence with print, manuscripts or third-party copies. Captioned article figures were counted separately from recommendation images. The two legacy layouts still need a figure and caption review.

Six entries still need a publisher URL or usable publisher copy. Public searches by title and checks of publisher navigation did not produce a verified replacement.

- A loteria do nascimento determina o tamanho de nossos sonhos. The prior ledger records a reproduction under the headline “O direito de sonhar.”
- Ciência e política pública. The prior ledger records an external reproduction.
- Olimpíada e Copa no Brasil valeram a pena? No alternate text is recorded.
- Falta de bom Censo. The [CNJ clipping index](https://www.cnj.jus.br/wp-content/uploads/2021/05/Clipping-CNJ-08052021.pdf#page=59) identifies the column. The prior ledger also records an external reproduction.
- Rejeitar ‘lockdown’ não vai reacender a economia. The prior ledger records an external reproduction.
- A nova economia do salário mínimo. The prior ledger records an external reproduction.

For each authorized archive addition, record the edition (publisher web, publisher print or author manuscript), source URL or supplied filename, publication date when applicable, and scope of republication permission. Record figure and caption permissions alongside the individual assets. A subscription establishes access to the web edition. The current draft contains citation and provenance updates pending receipt of reusable copies or confirmation of the scope of permission.

## Follow-up republication

All six previously unresolved O Globo references opened on a later pass. Four redirected to current web editions and two opened legacy web editions. All six were republished with their original links and credits. The lockdown column includes its captioned O Globo graphic. The print-archive search surfaced an Economics page dated 31 July 2021, but the web edition supplied the verified Olympics text used in the archive.

The Conversation article was republished from its publisher-provided CC BY-ND embed with its page-view counter and attribution. The AFP/Getty photo was excluded under the publisher’s image rights guidance. Verification and reuse status for other outlets remain in the recovery ledger.

## Brazilian press follow-up

- Folha’s [author index](https://www1.folha.uol.com.br/autores/carlos-goes.shtml) lists five entries that are already in the Media index. The separate publisher page for [Pesquisa sobre concentração de renda deve ser vista com cautela](https://www1.folha.uol.com.br/mercado/2018/01/1954599-pesquisa-sobre-concentracao-de-renda-deve-ser-vista-com-cautela.shtml) confirms Carlos Góes’s byline and 31 January 2018 publication date.
- Veja’s [Fraude fiscal é mais grave que corrupção](https://veja.abril.com.br/coluna/cacador-de-mitos/carlos-goes-8220-fraude-fiscal-e-mais-grave-que-corrupcao-8221/) contains the signed guest article within Leandro Narloch’s column, dated 25 April 2016. The existing Trump entry still lacks an independently verified issue or publisher URL.
- Exame’s [Por que Bolsonaro está errado sobre o Bolsa Família](https://exame.com/economia/por-que-bolsonaro-esta-errado-sobre-o-bolsa-familia/) displays the published body.
- Valor Econômico’s *Radiografia dos salários do funcionalismo público* is listed in the author’s [bibliography](https://www.escavador.com/sobre/429663/carlos-andre-bezerra-de-goes) as 7 August 2012, p. A12. A [text reproduction](https://jonasfederighi.wordpress.com/2012/08/08/radiografia-dos-salarios-do-funcionalismo-publico/) dated the next day is available. The print page and any figures are unverified.
- The bibliography lists *Como a terceirização beneficia negros, mulheres e jovens* in HuffPost Brasil on 21 April 2015. There is a [signed Mercado Popular edition](https://www.mercadopopular.org/economia/como-a-terceirizacao-beneficia-negros-mulheres-e-jovens/) and a [later credited reproduction](https://www.vladimirchaves.com.br/2015/06/como-terceirizacao-beneficia-negros.html?m=0). Neither establishes the exact HuffPost edition.
- The bibliography lists *Para além do Paraguai: porque o Brasil não deve inaugurar uma era intervencionista* in RI.net.br on 26 June 2012. The original text and figures remain unlocated.

These records preserve publisher and alternate-source links while permission for each edition and its graphics is checked.

## Brazilian republication update

Fourteen Brazilian press texts and the additional O Globo Mercosul column were verified and republished. The two Valor analytical graphics and the O Globo Mercosul trade graphic are included, and the Folha pandemic column links directly to the original interactive graphic. Third-party editorial photography is excluded. The Veja Trump title remains the outstanding Brazilian item with no verified publisher edition in the existing press list. The HuffPost Brasil edition of the outsourcing text and the RI.net.br archival lead remain unresolved. The Mercado Popular edition of the outsourcing text has been archived under its own imprint.

## Veja digital excerpt

Author-supplied screenshots verified Carlos Góes’s byline and title for *O que vai acontecer se Trump for Trump*. Screens 1–9 and 13 were transcribed. Screens 10–12 and 14–15 and the referenced trade table remain missing. The issue 2504 reference is a lead for the print edition. The screenshots do not establish the print publication date or pages. The Getty cover photo is credited in the supplied edition and is excluded from the transcription.
