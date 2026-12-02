import { expect, it } from "vitest";
import { components, proUrl, templateComponents, templates } from "@/lib/catalog";
import { componentSeo } from "@/lib/component-seo";
import {
  componentDescription,
  componentHeading,
  componentRelatedIds,
  componentSubtitle,
  componentTitle,
} from "@/lib/seo";

it("covers every visible free component with unique, intent-specific TDH metadata", () => {
  const visible = components.filter((item) => item.visible);
  expect(visible).toHaveLength(93);

  const visibleIds = new Set(visible.map((item) => item.id));
  const titles = new Set<string>();
  const descriptions = new Set<string>();

  for (const item of visible) {
    const entry = componentSeo[item.id];
    expect(entry, `Missing SEO entry for ${item.id}`).toBeDefined();

    const title = componentTitle(item);
    const brandedTitle = `${title} · VFX UI`;
    const description = componentDescription(item);
    const heading = componentHeading(item);
    const subtitle = componentSubtitle(item);

    expect(title.length, `${item.id} title length`).toBeGreaterThanOrEqual(35);
    expect(title.length, `${item.id} title length`).toBeLessThanOrEqual(50);
    expect(brandedTitle.length, `${item.id} branded title length`).toBeLessThanOrEqual(60);
    expect(description.length, `${item.id} description length`).toBeGreaterThanOrEqual(135);
    expect(description.length, `${item.id} description length`).toBeLessThanOrEqual(160);
    expect(heading.trim().length, `${item.id} H1`).toBeGreaterThan(0);
    expect(subtitle.trim().length, `${item.id} subtitle`).toBeGreaterThan(0);

    expect(titles.has(title), `Duplicate title: ${title}`).toBe(false);
    expect(descriptions.has(description), `Duplicate description: ${description}`).toBe(false);
    titles.add(title);
    descriptions.add(description);

    const related = componentRelatedIds(item.id);
    expect(related.length, `${item.id} related count`).toBeGreaterThanOrEqual(3);
    expect(new Set(related).size, `${item.id} related uniqueness`).toBe(related.length);
    for (const target of related) {
      expect(target).not.toBe(item.id);
      expect(visibleIds.has(target), `${item.id} invalid related id ${target}`).toBe(true);
    }
  }
});

it("wires valid free-to-pro template links and UTM attribution", () => {
  expect(templates).toHaveLength(6);
  const visibleIds = new Set(components.filter((item) => item.visible).map((item) => item.id));
  for (const [templateId, ids] of Object.entries(templateComponents)) {
    expect(templates.some((item) => item.id === templateId)).toBe(true);
    for (const id of ids) expect(visibleIds.has(id)).toBe(true);
  }
  const checkout = new URL(proUrl("/buy/vfx-pro-landing-collection-01", "templates-hero", "saas"));
  expect(checkout.pathname).toBe("/buy/vfx-pro-landing-collection-01");
  expect(checkout.searchParams.get("utm_source")).toBe("vfx-ui.com");
  expect(checkout.searchParams.get("utm_medium")).toBe("templates-hero");
  expect(checkout.searchParams.get("utm_campaign")).toBe("free-to-pro");
  expect(checkout.searchParams.get("utm_content")).toBe("saas");

  const signIn = new URL(proUrl("/sign-in?next=%2Fpurchases", "header-signin"));
  expect(signIn.searchParams.get("next")).toBe("/purchases");
  expect(signIn.searchParams.get("utm_medium")).toBe("header-signin");
});
