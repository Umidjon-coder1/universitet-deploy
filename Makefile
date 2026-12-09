# Mini DevOps: make deploy -> test, build, joylashtirish va tekshirish
VERSIYA := $(shell git rev-parse --short HEAD)

.PHONY: test build deploy

test:
	@echo "== Testlar"
	npm test --silent

build:
	@echo "== Frontend build ($(VERSIYA))"
	npm ci --silent --prefix client
	npm run build --silent --prefix client

deploy: test build
	@echo "== Joylashtirish"
	sudo rsync -a --delete client/dist/ /var/www/universitet/
	pm2 startOrReload ecosystem.config.cjs --env production --update-env
	sudo nginx -t && sudo nginx -s reload
	@sleep 2
	@echo "== Tekshirish"
	curl -s http://localhost:8081/api/holat && echo
	@echo "Deploy tugadi: $(VERSIYA)"
