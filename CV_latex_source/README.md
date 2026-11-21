# CV LaTeX sources

Clean layout for academic, industry, and narrative CVs.

```
CV_latex_source/
  sections/     shared content fragments (employment, teaching, …)
  variants/     compilable masters (one .tex per CV flavour)
  output/       built PDFs — use these for sharing / website
  assets/       photo, profile PDF, figures
  archive/      old duplicates & snapshots (do not build from here)
  own-bib.bib
  settings.sty  style used by the curve-class academic CV
```

## Which CV to use

| PDF | Source | Purpose |
|-----|--------|---------|
| `output/cv-simple.pdf` | `variants/cv-simple.tex` | **Default academic CV** (website link) |
| `output/cv-compact.pdf` | `variants/cv-compact.tex` | Same content, denser layout |
| `output/cv-llt.pdf` | `variants/cv-llt.tex` | Curve-class academic CV (with photo) |
| `output/cv-amazon.pdf` | `variants/cv-amazon.tex` | Industry / research-scientist style |
| `output/cv-ai-industry.pdf` | `variants/cv-ai-industry.tex` | AI-focused industry CV |
| `output/resume.pdf` | `variants/resume.tex` | Short resume |
| `output/narrative-cv.pdf` | `variants/narrative-cv.tex` | Narrative / fellowship style |
| `output/achievements-highlights.pdf` | `variants/achievements-highlights.tex` | Elevator pitch / highlights |

## Build

From this folder (`CV_latex_source/`):

```bash
# default academic CV
latexmk -pdf -outdir=output variants/cv-simple.tex

# others
latexmk -pdf -outdir=output variants/cv-compact.tex
latexmk -pdf -outdir=output variants/cv-amazon.tex
latexmk -pdf -outdir=output variants/cv-ai-industry.tex
latexmk -pdf -outdir=output variants/cv-llt.tex
latexmk -pdf -outdir=output variants/narrative-cv.tex
latexmk -pdf -outdir=output variants/achievements-highlights.tex
latexmk -pdf -outdir=output variants/resume.tex
```

Shared section edits live in `sections/` — rebuild the academic variants after changing them.

## Website

The site CV button points at `CV_latex_source/output/cv-simple.pdf`.
