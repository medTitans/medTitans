# Medora 0.13 · Gjinekologji dhe obstetrikë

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
