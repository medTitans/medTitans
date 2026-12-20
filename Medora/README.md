# Medora 0.16 · Gjinekologji dhe obstetrikë

Demo teknike vetëm me të dhëna fiktive. Hap index.html në një shfletues modern. Faqja është statike dhe nuk varet nga ChatGPT. Dosja publike nuk përmban kredenciale, konfigurim të llogarisë apo katalogë të palëve të treta. Emrat dhe terminet janë ilustrime të krijuara në hapjen e parë. Nga Cilësimet mund të nisësh një demo bosh.

## Prova në mënyrën demonstrim
1. Zgjidh pacienten nga Sot ose regjistro një paciente prove.
2. Hap vizitën dhe zgjidh specialitetin. Plotëso të dhënat e vizitës, shkruaj diagnozën lirisht, pastaj shtyp Gjenero raportin.
3. Shtyp Printo në parapamje për printim ose PDF. Para finalizimit kopja shënohet DRAFT. Printimi nuk e finalizon raportin. Zgjidh A4, shkallën 100%, pa tituj ose fundfaqe të shfletuesit. Kontrollo numrin e faqeve në dialogun e printimit.
4. Financat regjistrojnë pagesa për raportet e finalizuara. Eksporti CSV është orientues dhe nuk zëvendëson faturimin.
5. Kopjet eksportojnë JSON të paenkriptuar. Importo vetëm kopjet e tua. Ruajtja lokale i përket shfletuesit, adresës dhe pajisjes aktuale. Një skedë pune në një kohë. Mos përdor të dhëna reale.

## Ndërtimi opsional me katalogë
Me Python 3.10+ dhe PyMuPDF vendos skedarët privatë Klinika_2026-12-17.zip, icdAL.pdf dhe sq_extra.json pranë build.py dhe ekzekuto python build.py. Hap dist/index.html. Verifiko licencat, versionet dhe përkthimet para çdo përdorimi. Mos publiko paketën ose rezultatin me katalogë pa leje. Katalogu i barnave është listë çmimesh, pa kontroll të autorizimit, dozave ose ndërveprimeve. Kërkimi ICD-10 përdor kodet 2019 dhe tituj në shqip nga [INSTAT, botimi 2016](https://www.instat.gov.al/media/5673/icd10-vol1-edition5-2016_alb__ek_31102016.pdf). Titujt e nxjerrë automatikisht dhe përkthimet plotësuese kërkojnë kontroll klinik. Anglishtja mbetet e zgjedhshme. Datat shfaqen dd/mm/yyyy dhe ruhen si ISO për renditje.
Testet e logjikës me simulim të ndërfaqes përdorin Node 24 dhe komandën node test.cjs ose node test.cjs dist/index.html. Testo veçmas paraqitjen dhe printimin fizik.

## Ordinanca në Supabase

Në projekt të ri zbato clinic.sql vetëm një herë. Tabela medora_demo e migration.sql përdorej në versionet e mëparshme. Konfiguro config.json me url dhe key publike të projektit. Mos përdor çelësa administratori në shfletues.
Administratori regjistron emailin e pronarit në medora_private.owners dhe krijon llogarinë e verifikuar te Authentication → Users. Pas hyrjes së parë llogaria lidhet me UUID. Mos hap regjistrim publik për ordinancën.
Regjistro ordinancën dhe logon në hyrjen e parë. Për ndryshime përdor Cilësimet. Prit konfirmimin e serverit para daljes. Përdor vetëm një pajisje për redaktim në të njëjtën kohë. Në konflikt ndryshimet e paruajtura mbeten vetëm në kujtesë.
Testo me të dhëna fiktive krijimin, ndryshimin dhe rihapjen e një kartele pas daljes nga llogaria. Kontrollo veçmas raportet e mbyllura dhe pagesat. Para përdorimit klinik verifiko MFA, rikthimin nga kopjet rezervë, qasjet dhe kushtet e privatësisë. Regjistri i ngjarjeve ndjek leximin e grupit dhe çelësat e ndryshuar. Nuk regjistron shikimin individual të secilës kartelë. Të dhënat lexohen bashkë në hyrje. Ky version është për prova me një mjek.

## Raporti A4
Rubrikat e plotësuara shpërndahen në hapësirën e lirë të faqes. Analizat dhe rezultatet shfaqen horizontalisht me presje. Për barnat përdor Enter për secilin element. Përdor «Ndaj listën» për të parë e korrigjuar ndarjen sipas presjeve para ruajtjes. Te terapia, në parapamje ndarja është automatike kur pas presjes vjen një shkurtim i njohur me pikë si Tbl. ose Caps. Kontrollo gjithmonë parapamjen para finalizimit.

Vendi i klinikës konfigurohet te Cilësimet dhe shfaqet poshtë datës në raport.

Raportet e reja obstetrike përfshijnë automatikisht kufizimet e ekografisë dhe këshillën për ndjekje. Përjashtimi vlen vetëm për vizitën përkatëse. Raportet e finalizuara ruajnë tekstin e tyre. Referencë https://www.nhs.uk/pregnancy/your-pregnancy-care/20-week-scan/

Zgjidh skemën e dokumentuar për përqindjen e zbulimit. Burimi Cochrane CD014715 (2024).

Printo hap dialogun e shfletuesit. Nëse bllokohet, përdor Ctrl+P ose hap raportin veçmas.

## Prova e punës në ordinancë · v0.14

Përdor vetëm paciente fiktive deri në verifikimin teknik dhe të privatësisë. Hape Medora në një pajisje të vetme për ndryshime. Demonstrimi lokal dhe llogaria Supabase janë të ndara.

1. Hyr me llogarinë e ordinancës. Te Cilësimet, aktivizo verifikimin me dy hapa. Skano QR në aplikacionin e autentikimit, shkruaj kodin aktual dhe konfirmo. Mbaje çelësin privat. Verifiko hyrjen e dytë dhe procedurën e rikuperimit të llogarisë para përdorimit klinik.
2. Regjistro një paciente prove dhe cakto një termin. Krijo një vizitë, ruaj draftin, prit konfirmimin nga Supabase, dil dhe hyr përsëri. Verifiko që teksti dhe data përputhen.
3. Gjenero raportin A4. Kontrollo emrin, datëlindjen, datën e vizitës dhe diagnozën me burimin përkatës. Provo printimin fizik. Finalizo vetëm raport prove. Verifiko historikun e pacientes dhe regjistro një pagesë prove.
4. Zgjidh Kopje rezervë. Përdor fjalëkalim unik prej të paktën 14 karakteresh. Ruaje larg skedarit. Shkarko skedarin .medora dhe rihape te Hap kopjen e enkriptuar. Kontrollo pacienten dhe tekstin e vizitës. Leximi nuk zëvendëson bazën e të dhënave. Skedari përmban të dhënat e aplikacionit në pajisje pa llogaritë e hyrjes dhe pa regjistrin e auditimit. Para përdorimit real kërkohet edhe provë rikthimi e bazës në një mjedis të izoluar.
5. Nëse shfaqet gabim ruajtjeje, mos mbyll faqen. Ruaj një kopje të enkriptuar lokale dhe riprovo pas lidhjes. Në konflikt mes pajisjeve ndal ndryshimet dhe krahaso kopjen lokale me gjendjen e serverit përpara se të vazhdosh. Shmang hyrjen e njëkohshme.
6. Përpara përdorimit me paciente reale, verifiko qasjet, regjistrimin e veprimeve, sigurinë e pajisjeve, afatet e ruajtjes, përpunimin e të dhënave dhe procedurën e korrigjimit të raporteve. Versioni i provës ende shënon raportet DEMO.

## Vizitat dhe kontrolli ditor · v0.15

- Shëno Kontroll në vizitë kur është kontroll. Te Sot dhe Terminet shfaqen pacientet unike me vizita të finalizuara, vizitat, kontrollet si nëngrup i tyre dhe arkëtimet. Raportet e mëparshme pa këtë klasifikim nuk hamendësohen. Pagesat e vjetra përdorin datën e vizitës. Regjistri mban shumën aktuale për vizitë, jo një ditar të kësteve të veçanta.
- Merr nga vizita e kaluar hap rubrikat e raportit më të fundit të finalizuar të pacientes deri në datën e vizitës. Lexo tekstin, zgjidh rubrikat dhe konfirmo zëvendësimin. Nuk merren datat e kontrollit apo dozat pa zgjedhur rubrikën përkatëse. Shenja e kuqe është kujtesë për kontrollin e alergjive. Nuk analizon barnat.
- Në Obstetrikë vendos ditën e parë të MF. Llogaritja përdor ditët kalendarike deri në vizitë dhe MF plus 280 ditë për një cikël të rregullt 28-ditor. Nuk zëvendëson datimin klinik. Vlerësimi mbetet në ekran. Burimi https://www.ncbi.nlm.nih.gov/books/NBK442018/
- Te raporti i fundit i finalizuar zgjidh Korrigjo dhe shëno arsyen. Versioni i mëparshëm mbetet në historik. Korrigjimi i finalizuar ka të njëjtën datë vizite dhe të njëjtën pagesë. Për draftin e ri përdoret kartela aktuale.
- Alt+N hap pacienten e re nga paneli. Ctrl+K hap kërkimin. Ctrl+S ruan draftin. Ctrl+P hap printimin e raportit aktiv. Nëse logoja ende po ngarkohet, prit konfirmimin e faqes A4 dhe shtyp Printo.

TL shfaqet pas MF në formular dhe në raportet e reja obstetrike. Vlera e llogaritur ruhet me finalizimin. Raportet e finalizuara më herët mbeten pa TL.
