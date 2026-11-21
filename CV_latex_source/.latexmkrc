# Run from CV_latex_source/:
#   latexmk -pdf -outdir=output variants/cv-simple.tex

ensure_path('TEXINPUTS', './', './sections/', './assets/', './variants/');
ensure_path('BIBINPUTS', './');

# Keep aux next to PDF unless -outdir is set on the CLI
$pdf_mode = 1;
