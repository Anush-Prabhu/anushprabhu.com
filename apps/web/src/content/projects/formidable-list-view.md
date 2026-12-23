---
title: Formidable Forms Hierarchical List View Plugin
order: 6
stack: [JavaScript, PHP, WordPress]
repo: https://github.com/Anush-Prabhu/Formidable-List-View-WP-Plugin
summary: A WordPress plugin that adds a searchable, collapsible outline of every page, section and field to the Formidable Forms builder.
status: approved
---

## The problem

On forms with many pages and hundreds of fields, the Formidable Forms visual builder is slow to work with. Finding one field means scrolling the canvas, the page structure is split between the page bar and the canvas, and row actions are easy to miss.

## What I built

A WordPress plugin that adds a **List View** tab to the builder's sidebar, mirroring the whole form as one outline.

- **Pages, sections and fields** in a tree, each with its key and ID.
- **Search** by label, field key, field ID or type.
- **Collapse to pages** to see the form at page level, optionally kept in sync with the builder.
- **Drag to reorder**, updating the canvas order so it persists on save.
- **Row menu** for delete, duplicate and field settings, plus inline editing of a field's label and visibility.

![The List View tab in the Formidable Forms builder: a searchable tree of pages, sections and fields with their keys and IDs, next to the form canvas](./images/formidable-list-view-expanded.jpg)

![List View collapsed to pages, giving an overview of a two-page form](./images/formidable-list-view-collapsed.jpg)

## How it works

The plugin uses Formidable's documented extension hooks for builder tabs, not private APIs. A tree builder reads the form's fields and creates page nodes for multi-page forms, and a small REST endpoint returns the tree to the builder.

## Security

It loads only on the builder screen, only for users allowed to edit forms, and never on the public site. The REST endpoint checks permissions, the tree is embedded as safely encoded JSON, and field icons are limited to an allowlist.

## Status

Requires Formidable Forms 6.31+, WordPress 6.0+ and PHP 7.4+. Released on GitHub under GPLv2 or later, and offered upstream as a reference implementation for Formidable core. It is a community plugin, not affiliated with Formidable Forms.
