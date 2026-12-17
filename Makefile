.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1365 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1365 demo

grafico:
	./bin/ara1365 grafico > assets/grafico.svg

serve:
	./bin/ara1365 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1365 grafico > .grafico-check.svg
	diff assets/grafico.svg .grafico-check.svg
	rm -f .grafico-check.svg
	./bin/ara1365 demo > /dev/null
	./bin/ara1365 curate exemplo/acervo.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
