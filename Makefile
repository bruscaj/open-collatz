.PHONY: check full all paper overview lean figures
check:
	python3 scripts/verify.py --mode quick
full:
	python3 scripts/verify.py --mode full
all:
	python3 scripts/verify.py --mode all
paper:
	python3 scripts/build_paper.py
overview:
	python3 scripts/build_overview.py
lean:
	python3 lean/verify.py --check-inventory lean/inventory.json
figures:
	python3 scripts/render_figures.py
