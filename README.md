# Portfolio Website

## What this is

The source of my bilingual (English and German) portfolio at https://nazmul.kelenva.com, built with Astro.

## Layout

Case studies are Markdown files in src/content/projects (English) and src/content/projects-de (German). Screenshots are in public/images.

## Run it locally

    npm install
    npm run dev

## Deployment

A push to the nazmul branch starts a GitHub Actions workflow that builds a Docker image, pushes it to Docker Hub and updates the server.
