---
# Copy to the root of the site as DESIGN.md. Fill in every <...> and delete the comments.
# These values are the source of src/styles/_tokens.scss. Keep both in step.
name: "<Business name>"
description: "<One sentence: what the business does, where, and the mood>"
colors:
  bg: "<Hex>"
  surface: "<Hex>"
  text: "<Hex>"
  muted: "<Hex>"
  accent: "<Hex>"
  accent-hover: "<Hex>"
  line: "<Hex or rgba>"
  line-strong: "<Hex>"
  focus: "<Hex>"
typography:
  h1:
    fontFamily: "<Heading font>"
    fontSize: "<Value, e.g. clamp(min(3rem, 16vw), 6vw, 4.5rem)>"
    fontWeight: "<Weight>"
    lineHeight: "<Value>"
  h2:
    fontFamily: "<Heading font>"
    fontSize: "<Value in rem with a vw cap>"
    fontWeight: "<Weight>"
    lineHeight: "<Value>"
  h3:
    fontFamily: "<Heading font>"
    fontSize: "<Value in rem with a vw cap>"
    fontWeight: "<Weight>"
    lineHeight: "<Value>"
  body:
    fontFamily: "<Body font>"
    fontSize: "<Value in rem, 1.125rem or more>"
    fontWeight: "<Weight>"
    lineHeight: "<Value>"
  label:
    fontFamily: "<Body font>"
    fontSize: "<Value in rem>"
    fontWeight: "<Weight>"
    lineHeight: "<Value>"
spacing:
  "4": "4px"
  "8": "8px"
  "12": "12px"
  "16": "16px"
  "24": "24px"
  "32": "32px"
  "48": "48px"
  "64": "64px"
  "96": "96px"
  "128": "128px"
rounded:
  sm: "<Value>"
  md: "<Value>"
---

# <Business name>: DESIGN.md

## Overview

Status: <Draft or source of truth>.

**Creative North Star: "<Short name for the direction>"**

<!-- Two or three sentences: what the page should feel like, what carries it (photos, type,
     color), how depth is made and what motion is for. -->
<Overview text>

**Key characteristics:**

- <Characteristic>
- <Characteristic>

### Principles (testable)

<!-- Each one must be checkable by looking at the page. -->
1. <Principle>

## Colors

| Token       | Value   | Use                                   |
| ----------- | ------- | ------------------------------------- |
| bg          | <Hex>   | <Use>                                 |
| surface     | <Hex>   | <Use>                                 |
| text        | <Hex>   | <Use>                                 |
| muted       | <Hex>   | Secondary text on solid backgrounds   |
| accent      | <Hex>   | <Use, and where it never appears>     |
| line        | <Hex>   | Decorative dividers only              |
| line-strong | <Hex>   | Borders of controls                   |

## Contrast (WCAG 2.x)

<!-- Measured, not estimated. Every pair in use, then the forbidden ones. -->

| Foreground | Background | Ratio   | Allowed for                |
| ---------- | ---------- | ------- | -------------------------- |
| <Token>    | <Token>    | <Ratio> | <Text, large text, border> |

**Forbidden pairs:**

| Foreground | Background | Ratio   | Why      |
| ---------- | ---------- | ------- | -------- |
| <Token>    | <Token>    | <Ratio> | <Reason> |

## Typography

<Heading font, body font, and why>

| Role  | Size / line height | Used for |
| ----- | ------------------ | -------- |
| h1    | <Value>            | <Use>    |
| h2    | <Value>            | <Use>    |
| h3    | <Value>            | <Use>    |
| body  | <Value>            | <Use>    |
| label | <Value>            | <Use>    |

## Layout

<Container width, gutters, section padding, breakpoints. Spacing only from the scale.>

## Elevation and depth

<How depth is made>

## Shapes

<Radius per kind of element>

## Components

<!-- Buttons, links, header, cards, forms: shape, colors, hover, focus and size. -->
- **<Component>:** <Description>

## Imagery

<!-- What may be photographed or generated, what needs a label, what never appears. -->
<Imagery rules>

## Motion

| What      | Effect   | Duration   | Curve   |
| --------- | -------- | ---------- | ------- |
| <Element> | <Effect> | <Duration> | <Curve> |

**Never animated:** <Notices, hero image and others>

**Reduced motion:** <What remains>

<!-- A motion library goes here with its reason and weight, or "None". -->
**Library:** <None, or name and reason>

## Named rules

<!-- Short rules with a name, so a review can cite them. -->
**The <Name> Rule.** <Rule and its exceptions>

## Do's and don'ts

### Do

- **Do** <Action>

### Don't

- **Don't** <Action>
