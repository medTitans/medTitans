# Medora 0.8 · Gjinekologji dhe obstetrikë

Demo teknike vetëm me të dhëna fiktive. Hap index.html në një shfletues modern. Faqja është statike dhe nuk varet nga ChatGPT. Dosja publike nuk përmban kredenciale, konfigurim të llogarisë apo katalogë të palëve të treta. Emrat dhe terminet janë ilustrime të krijuara në hapjen e parë. Nga Cilësimet mund të nisësh një demo bosh.

## Prova
1. Zgjidh pacienten nga Sot ose regjistro një paciente prove.
2. Hap vizitën dhe zgjidh specialitetin. Plotëso të dhënat e vizitës, shkruaj diagnozën lirisht, pastaj shtyp Gjenero raportin.
3. Shtyp Printo në parapamje për printim ose PDF. Para finalizimit kopja shënohet DRAFT. Printimi nuk e finalizon raportin. Zgjidh A4, shkallën 100%, pa tituj ose fundfaqe të shfletuesit. Kontrollo numrin e faqeve në dialogun e printimit.
4. Financat regjistrojnë pagesa për raportet e finalizuara. Eksporti CSV është orientues dhe nuk zëvendëson faturimin.
5. Kopjet eksportojnë JSON të paenkriptuar. Importo vetëm kopjet e tua. Ruajtja lokale i përket shfletuesit, adresës dhe pajisjes aktuale. Një skedë pune në një kohë. Mos përdor të dhëna reale.

## Ndërtimi opsional me katalogë
Me Python 3.10+ vendos paketën private Klinika_2026-12-17.zip pranë build.py dhe ekzekuto python build.py. Hap dist/index.html. Verifiko licencat, versionet dhe përkthimet para çdo përdorimi. Mos publiko paketën ose rezultatin me katalogë pa leje. Katalogu i barnave është listë çmimesh, pa kontroll të autorizimit, dozave ose ndërveprimeve. Kërkimi ICD-10 përdor emërtime anglisht dhe vetëm disa shembuj latinisht.
Testet e logjikës me simulim të ndërfaqes përdorin Node 24 dhe komandën node test.cjs ose node test.cjs dist/index.html. Testo veçmas paraqitjen dhe printimin fizik.

## Kopje prove opsionale në Supabase
Për një projekt bosh, apliko migration.sql vetëm një herë. Krijo një përdorues prove te Authentication > Users. Skedari lokal config.json merr fushat url dhe key (vetëm çelësi publishable). Mos përdor çelës administrativ. Ndërtimi e përfshin këtë konfigurim në faqen private. Hyrja te Kopjet përdor llogarinë e provës të aplikacionit. Ngarkimi manual zëvendëson kopjen e përdoruesit. Rikthimi zëvendëson gjendjen lokale. Ky mekanizëm nuk siguron sinkronizim shumëpërdorues, kontroll rolesh, auditim apo siguri klinike. Për përdorim jashtë provës duhen vlerësime dhe kontrolle shtesë.

## Raporti A4
Rubrikat e plotësuara shpërndahen në hapësirën e lirë të faqes. Analizat dhe rezultatet shfaqen horizontalisht me presje. Për barnat përdor Enter për secilin element. Përdor «Ndaj listën» për të parë e korrigjuar ndarjen sipas presjeve para ruajtjes. Te terapia, në parapamje ndarja është automatike kur pas presjes vjen një shkurtim i njohur me pikë si Tbl. ose Caps. Kontrollo gjithmonë parapamjen para finalizimit.

Vendi i klinikës konfigurohet te Cilësimet dhe shfaqet poshtë datës në raport.

Raportet e reja obstetrike përfshijnë automatikisht kufizimet e ekografisë dhe këshillën për ndjekje. Përjashtimi vlen vetëm për vizitën përkatëse. Raportet e finalizuara ruajnë tekstin e tyre. Referencë https://www.nhs.uk/pregnancy/your-pregnancy-care/20-week-scan/

Zgjidh skemën e dokumentuar për përqindjen e zbulimit. Burimi Cochrane CD014715 (2024).

Printo hap dialogun e shfletuesit. Nëse bllokohet, përdor Ctrl+P ose hap raportin veçmas.
