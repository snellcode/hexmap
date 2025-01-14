#!/bin/zsh

echo "build:start"

deno task build
rsync -azqO --no-perms --delete ./dist/ fusoya:/var/www/hexmap.ca/

echo "build:end"
