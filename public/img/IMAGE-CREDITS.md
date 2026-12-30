# Image credits and licences

Every image published on this site must have a row here before it ships,
whether it is a licensed photograph or an AI-generated illustration. A file
with no row is unprovenanced as far as this repository is concerned, and should
not be referenced from any page.

## Rules

1. **Free licence only** unless the owner has approved a paid licence.
2. **Store locally.** Download the file into `public/img/` rather than
   hotlinking a third party, so the page does not break when a remote URL
   changes and nothing leaks a referrer.
3. **Captions describe the hazard, never a project.** A stock photograph of a
   factory implies nothing untrue; a caption saying we worked there does.
4. **No client premises** without written permission from that client, and
   the caption must say so.
5. **Platform screenshots use demonstration data only** — never a client's
   records, names, sites or logos. A screenshot is captured from the running
   platform and published unaltered: no figure is edited, no panel is pasted
   in, and no feature is shown that the page's own copy does not claim. The
   page carries a visible disclosure naming it as a demonstration
   environment.
6. **AI-generated images are recorded as such**, with the generator, the date
   and any upscaling or sharpening applied. They are never described to the
   reader as photographs, and the on-page disclaimer names both kinds.

## Published images

### Licensed stock photographs

All Unsplash, under the Unsplash Licence (https://unsplash.com/license), which
permits commercial use without permission or attribution. Attribution is
recorded here anyway, as a matter of provenance rather than obligation.
Retrieved 2026-10-31, inspected the same day.

| File | Subject | Photographer | Source | Alt text |
|---|---|---|---|---|
| `industrial/hero-production-floor.jpg` | Automated production line, robot arms, mesh cell guarding | Simon Kadula | [unsplash.com/photos/…8gr6bObQLOI](https://unsplash.com/photos/a-factory-filled-with-lots-of-orange-machines-8gr6bObQLOI) | Industrial robots working within a manufacturing production line |
| `industrial/production-facility.jpg` | Machine shop with marked pedestrian walkway | MGR P | [unsplash.com/photos/…HNLlzPGbTBM](https://unsplash.com/photos/industrial-factory-floor-with-machinery-and-yellow-lines-HNLlzPGbTBM) | Manufacturing floor with production machinery and marked pedestrian walkways |
| `industrial/machinery-guarding.jpg` | Press line with perimeter guard rail, fencing, E-stop, floor demarcation | Homa Appliances | [unsplash.com/photos/…SaX8ZBFkLTc](https://unsplash.com/photos/a-machine-that-is-inside-of-a-building-SaX8ZBFkLTc) | Guard rails and perimeter fencing around automated production machinery |
| `industrial/welding-fabrication.jpg` **(cropped)** | Welder in helmet and gloves at a fabrication bench | See source page | [unsplash.com/photos/…X_55Pa9E8h4](https://unsplash.com/photos/a-man-in-a-welding-helmet-working-on-a-piece-of-metal-X_55Pa9E8h4) | A welder in a protective helmet and gloves working at a fabrication bench |
| `industrial/fire-hazardous-substances.jpg` | Fire protection pipework in an empty warehouse | Gilson Gomes | [unsplash.com/photos/…LvJfhkuDHDw](https://unsplash.com/photos/an-empty-warehouse-with-red-piping-on-the-ceiling-LvJfhkuDHDw) | Red fire protection pipework beneath the roof of an industrial warehouse |

### AI-generated illustrations

Not photographs. Generated with ChatGPT on 1 November 2026 and supplied by
Batir; no third party holds rights in them and none depicts a real place, a
Lion RMS project or a client's premises. They are recorded here with the same
provenance discipline as the licensed photographs so the distinction is never
lost.

| File | Subject | Origin | Alt text |
|---|---|---|---|
| `industrial/warehouse-segregation.jpg` | Forklift in a warehouse aisle beside a marked pedestrian walkway | AI-generated, ChatGPT, 2026-11-01 | Forklift operating in a warehouse aisle beside a marked green pedestrian walkway |
| `industrial/construction-site-inspection.jpg` | Two people in PPE reviewing a steel-frame building under construction | AI-generated, ChatGPT, 2026-11-01 | Two people in hard hats and hi-vis reviewing a steel-frame building under construction, holding tablets |

**Provenance, stated plainly.** Both were supplied at 1800x1200 but upscaled
from roughly 320x210 concept crops — about a 5.6x enlargement — so they do not
carry native 1800px detail and must not be described as though they do.

**Measured sharpness.** At the size a card actually renders, edge density came
out at 0.088 against 0.170 for `production-facility.jpg` through an identical
pipeline: about half the detail of the photographs beside them. A source-side
unsharp mask (`-unsharp 0x3.0+0.8+0.02`, applied at 1800px so it survives
next/image's own downscale) lifts that to 0.115, closing roughly half the gap.
They remain measurably softer than the four photographs on the same band. That
was reported before they were installed, and the trade-off against two branded
placeholders was Batir's to make.

**Inspected, not accepted on description.** Both opened and viewed, with the
two areas generators usually fail examined at full resolution:

- *Warehouse.* Operator in hard hat and hi-vis; rack-end protection and barrier
  posts present; the green pedestrian lane with its pictogram is the point of
  the card and reads clearly. The lettering on the forklift counterweight is
  generator glyphs rather than a real manufacturer's mark, and is illegible at
  card size — which is what the October rejection of `warehouse-forklift.jpg`
  required.
- *Construction.* Everyone in a hard hat and hi-vis, seen from behind and not
  identifiable; the open floors carry edge protection; the pointing hand is
  anatomically sound with no extra digits. No unsafe practice, which is what
  the October rejection of `construction-inspection.jpg` required.

Neither contains a legible company name, logo or number plate.

### Platform screenshots

Captured from the Lion RMS platform's staging environment on 1 November 2026,
signed in to the **Lion RMS Demo University** organisation. The organisation,
its three sites and every record in it are fictional demonstration data; the
interface, the figures and the layout are the real product, unaltered.

| File | Subject | Origin | Alt text |
|---|---|---|---|
| `platform/compliance-overview.png` | Compliance Overview: score, action counts, top-risk site, next critical deadline | Screenshot, Lion RMS staging, 2026-11-01 | The Lion RMS platform's compliance overview: a compliance score, counts of open, overdue and high-priority actions, and the next critical deadline with its site, priority and due date |

**Nothing was edited.** Cropped to 16:10 and re-encoded, and that is all. No
figure was changed, no panel was moved or pasted in, nothing was retouched or
blurred. The crop was chosen so that nothing needed removing in the first
place.

**What the crop deliberately excludes**, all of it present elsewhere in the
same session and none of it publishable:

- Every reference to `LION RMS INTERNATIONAL DEMO — Uzbekistan Industrial
  Facility`, which appears against nearly every corrective action and twice in
  the dashboard's own Recent Activity and Recent Reports feeds. Uzbekistan
  stays off this website.
- The `[SYNTHETIC DEMO]` title prefixes and the `SYNTHETIC DEMONSTRATION DATA
  - NOT A REAL INSPECTION` descriptions carried by the demo actions.
- A `[STAGING VALIDATION] Phase 3.3 Client Admin - Create workflow test`
  record, which is developer debris.
- The signed-in user's name and email address, in the sidebar's account block.

**What it shows that the copy claims**: open, overdue and high-priority action
counts; reports submitted; sites needing attention; and a named finding with
its site, priority and an overdue due date. **What it does not show, and why
that is deliberate**: no AI panel appears anywhere in it. The copy beside it
refuses to claim predictive risk, trend analysis, automated report drafting or
document reading, and an image makes a claim as surely as a sentence does.

One honest gap: the dashboard reads `0 EVIDENCE RECORDS`, because the
demonstration data holds no photographs attached to findings. The copy's
claim that photographic evidence attaches to individual findings is therefore
stated but not pictured. The owner was told, and chose not to alter the
demonstration database for marketing purposes — which is the right call, and
is recorded here so nobody later mistakes the gap for an oversight.

### Inspection notes on the licensed photographs

- **hero-production-floor** — no people, no legible branding, mesh guarding
  visible around the cells. Clean.
- **production-facility** — marked pedestrian walkway, guarded machine
  enclosures, no people. Minor: a rusted drum with floor staining is visible
  mid-right. Realistic for a working factory and not presented as our work.
- **machinery-guarding** — the strongest match for its card: perimeter guard
  rail, mesh fencing, emergency stop on the pedestal, floor demarcation.
  Minor: a trailing cable crosses the demarcated zone.
- **welding-fabrication** — **CROPPED from the original.** The original carried
  a legible Carhartt patch on the jacket at roughly x1095–1160, y745–815 of
  the 1800×1200 source. The published file is an exact 4:3 crop of
  (454, 0)–(1446, 744), which excludes the patch entirely, and is stored at
  992×744.

  Why crop rather than accept it: at card size (475×317) the wordmark was not
  legible, but at 2× on a high-resolution display it was at the edge of
  legibility and the patch shape is recognisable to anyone who knows the
  brand. Cropping removed the question permanently at no real cost.

  What the crop keeps: welding helmet with auto-darkening lens, gauntlet
  glove, long-sleeved jacket, torch in hand — the PPE is more prominent than
  before. What it loses: the fire extinguisher and wider workshop context.

  A worn Miller mark remains on the helmet crown. It is scuffed and faded and
  resolves to a smudge at card size; verified at 1×, 2× and mobile width.

  Note the crop is 992px wide, below the 1600px minimum stated below. That
  minimum is a sourcing rule for new files; cropping necessarily costs
  resolution, and 992px still supplies better than 2× for a 475px card.
- **fire-hazardous-substances** — clean, no people, no branding. Shows fire
  protection pipework and **no hazardous substances**, so the alt text
  describes the pipework and does not claim otherwise.

## Rejected candidates — do not publish

| File | Reason |
|---|---|
| `industrial/warehouse-forklift.jpg` | "NISSAN FORKLIFT" and "UNICARRIERS" appear large, central and fully legible — the brand is effectively the subject, which reads as endorsement. Also shows no segregation, racking or pedestrian routes, so a weak match for its card. |
| `industrial/construction-inspection.jpg` | **Visible unsafe practice.** A worker in flip-flops standing on rubble, and others in the background without head protection. Portrait orientation (1800×2700) rather than landscape. Unusable on a page selling construction site inspections. |

Both files are left untracked in the working tree. They are not committed and
will never be deployed. Delete them locally whenever convenient.

### Technical requirements

- **Local files only.** Download into `public/img/industrial/`; do not
  reference a remote URL. Local files are optimised by next/image at build
  time and served as AVIF or WebP at the right size for the device.
- **At least 1600px wide**, landscape. Cards crop to 4:3 and the hero to 5:4,
  so avoid anything where the subject sits at the extreme edge.
- **Under about 1MB each** before optimisation. next/image will resize, but a
  20MB original slows every build for no benefit.

### Selection notes

- Choose images where **anyone shown is wearing appropriate PPE**. A photograph
  of unsafe practice on a safety consultancy's page undermines the page.
- Avoid anything depicting an accident, injury or distress.
- Avoid visible company names, logos or number plates.
- Prefer landscape, at least 1600px wide, so the 4:3 crop stays sharp.

### Homepage photographs (added 16 December 2026)

Unsplash Licence, as above. Sourced and inspected 16 December 2026 for the homepage redesign; none is AI-generated, and none shows a client's premises. Captions describe the subject only and imply no Lion RMS project.

| File | Subject | Photographer | Source | Alt text |
|---|---|---|---|---|
| `home/hero-london-mansion-block.jpg` | Red-brick mansion block against a deep blue sky | Vitalijs Barilo | [unsplash.com/photos/…uY5Fe0NQ6sg](https://unsplash.com/photos/uY5Fe0NQ6sg) | Red-brick London mansion block rising against a deep blue sky |
| `home/fire-risk-assessments.jpg` | Red-brick residential block with balconies | Jason Grant | [unsplash.com/photos/…SZ0Rwvu3MX0](https://unsplash.com/photos/SZ0Rwvu3MX0) | Red-brick residential block with balconies beside a landscaped walkway |
| `home/fire-engineering.jpg` | Steel-and-glass diamond facade | Constantin Hyp | [unsplash.com/photos/…joQXeHz1m_8](https://unsplash.com/photos/joQXeHz1m_8) | Diamond steel-and-glass facade of a London tower |
| `home/health-safety.jpg` | Bright open-plan office | PHC Software | [unsplash.com/photos/…7G6J0eXlmX0](https://unsplash.com/photos/7G6J0eXlmX0) | Bright open-plan office with plants and daylight |
| `home/construction-safety.jpg` | Concrete building frame against sky | Mathias Reding | [unsplash.com/photos/…H-QInvJtKzw](https://unsplash.com/photos/H-QInvJtKzw) | Concrete frame of a building under construction against a cloudy sky |
| `home/legionella.jpg` | Chrome tap above a white basin | Sasikan Ulevik | [unsplash.com/photos/…8jQC5RHWuSE](https://unsplash.com/photos/8jQC5RHWuSE) | Chrome tap above a clean white basin |
| `home/managing-safely-training.jpg` | Delegates around a meeting table | Christina @ wocintechchat.com | [unsplash.com/photos/…Q80LYxv_Tbs](https://unsplash.com/photos/Q80LYxv_Tbs) | Delegates in a bright meeting room during a presentation |

### Service page hero photographs (added 16 December 2026)

All "Free Photo" licence Unsplash images under the Unsplash Licence
(https://unsplash.com/license), downloaded 16 December 2026 and checked on the
Unsplash page as free (not Unsplash+). Resized to 1920px wide at about 80% JPEG
quality. They show generic subjects only: none depicts a Lion RMS project or a
client's premises, and none may be captioned as one.

| File | Subject | Photographer | Source | Alt text |
|---|---|---|---|---|
| `services/hero-fire-risk-assessments.jpg` | Closed fire exit door under an Exit sign and pictogram | Michael Jasmund | [unsplash.com/photos/t-WxNy6CMyU](https://unsplash.com/photos/t-WxNy6CMyU) | Closed fire exit door beneath an illuminated Exit sign and running-man pictogram on a white wall |
| `services/hero-fire-engineering.jpg` | Steel building frame in low evening sun | "D R" (@dkphotos22) | [unsplash.com/photos/dSRhwPe6v9c](https://unsplash.com/photos/dSRhwPe6v9c) | Steel building frame lit by low evening sun |
| `services/hero-health-safety.jpg` | Site worker in hard hat and hi-vis jacket | Ana Lucia Videira | [unsplash.com/photos/JjG6_-Fhkd4](https://unsplash.com/photos/JjG6_-Fhkd4) | Site worker in a hard hat and high-visibility jacket reviewing work on a construction site |
| `services/hero-legionella.jpg` | Building plant room with pipework and boiler | Dave Meckler | [unsplash.com/photos/gJSzKV4zLGA](https://unsplash.com/photos/gJSzKV4zLGA) | Dimly lit building plant room with pipework, valves and a large boiler |

## Sector photographs (added 16 December 2026)

All five are from Unsplash, downloaded as "Free Photo" items under the Unsplash Licence (free to use, no attribution required; credited here for the record). No Unsplash+ (paid) image is used. Each was cropped to 16:10 and resized to 1600 px wide.

| File | Photographer | Unsplash photo ID | Used for |
| --- | --- | --- | --- |
| `sectors/education.jpg` | Max von Rahmel (@maxrahmel) | eKrFTQtyy68 | Education sector card and page hero |
| `sectors/healthcare.jpg` | Tasha Kostyuk (@tashakostyuk) | Pk-KuizxQv8 | Healthcare sector card |
| `sectors/retail-hospitality.jpg` | Zooey Li (@zooeyli) | lkDZJL5psKU | Retail and hospitality sector card |
| `sectors/property-management.jpg` | Tony Marinescu (@tonymarinescu) | YdQe_CbB9q8 | Property management sector card |
| `sectors/mixed-use.jpg` | Samuel Regan-Asante (@reganography) | 3Vkg6s5Gvr4 | Mixed-use sector card |

These are illustrative photographs, not images of Lion RMS projects. Case studies carry no photographs, because the site holds no project photographs with written permission to publish.

## Online course photographs (added 29 December 2026)

Unsplash "Free Photo" items under the Unsplash Licence, downloaded by the owner on 29 December 2026 and checked on each page as free (not Unsplash+). Cropped to 8:5 and resized to 1200px wide. Used on the online course cards as decoration, so the alt text is empty. None shows a Lion RMS project or a client’s premises.

| File | Subject | Photographer | Source |
|---|---|---|---|
| `training/fire-marshal-training.jpg` | Foam fire extinguisher on a dark wall | Tak Kei Wong | [unsplash.com/photos/PWOV__8cRpw](https://unsplash.com/photos/PWOV__8cRpw) |
| `training/fire-safety-training.jpg` | Lit green running-man exit sign | Andrew Teoh | [unsplash.com/photos/SKrgZQgYy2g](https://unsplash.com/photos/SKrgZQgYy2g) |
| `training/health-and-safety-training.jpg` | Yellow wet floor sign on a wet walkway | T.H. Chia (@teckhonc) | [unsplash.com/photos/zkOg39koe80](https://unsplash.com/photos/zkOg39koe80) |
| `training/legionella-awareness-training.jpg` | Water running from a chrome tap (basin maker’s name cropped out) | Tosab Photography | [unsplash.com/photos/hc8wUjr5S_Q](https://unsplash.com/photos/hc8wUjr5S_Q) |
