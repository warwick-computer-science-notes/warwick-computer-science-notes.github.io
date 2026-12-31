TATUM ?= tatum
NODE ?= node
TEMPLATE ?= .tatum/bluetot

.PHONY: build clean test

build:
	$(NODE) scripts/update-dir-structure.js --validate-only
	$(TATUM) render-all --template $(TEMPLATE) -p
	$(NODE) scripts/update-dir-structure.js

clean:
	$(NODE) scripts/clean-generated.js

test:
	$(NODE) --test "tests/**/*.test.js"
