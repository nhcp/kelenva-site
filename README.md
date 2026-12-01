# nazmul.kelenva.com

## What this is

The source of my IT infrastructure and cloud portfolio. It is a static site served by nginx behind Traefik on a Hetzner server.

## How it is organised

The site folder holds the pages, the shared stylesheet and the screenshots. The docker-compose file runs the nginx container and tells Traefik which host name to serve.

## Updating

Edit a file in the site folder and refresh the browser. No build step is needed.
