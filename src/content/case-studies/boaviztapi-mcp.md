---
title: boaviztapi-mcp
summary: An MCP server that lets AI assistants answer questions about the carbon footprint of cloud instances, servers, GPUs and devices, using BoaviztAPI.
order: 2
meta:
  - { label: published, value: PyPI }
  - { label: quality, value: Glama A }
  - { label: stack, value: "Python, MCP" }
  - { label: license, value: Apache-2.0 }
links:
  - { label: "github ↗", href: "https://github.com/malikmalikayesha/boaviztapi-mcp", primary: true }
  - { label: "pypi ↗", href: "https://pypi.org/project/boaviztapi-mcp/" }
  - { label: "glama ↗", href: "https://glama.ai/mcp/servers/malikmalikayesha/boaviztapi-mcp" }
---

## The problem

BoaviztAPI can tell you the footprint of almost any piece of IT hardware, but you have to know its models, regions and criteria to build each request by hand. I wanted an assistant to answer the question in plain words instead.

## What I built

The server turns names like "H100 SXM" or "m5.xlarge" into the right request, checks the location and criteria, asks BoaviztAPI, and returns impacts with units, uncertainty ranges and caveats.

```sh
$ claude mcp add boaviztapi -- uvx boaviztapi-mcp
```

Questions it can answer:

- *"What is the footprint of 4 H100 SXM GPUs running for a year in Germany?"*
- *"Compare an AWS m5.xlarge in France and in the US over a month."*
- *"What is the embedded carbon of a typical laptop?"*

## What came of it

It is published on PyPI and rated A for quality on Glama. It builds on my four merged contributions to BoaviztAPI itself.
