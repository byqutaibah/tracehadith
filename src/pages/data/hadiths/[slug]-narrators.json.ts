import type { APIRoute } from 'astro';
import {
  getAllHadiths,
  getGradeMeta,
  getNarratorCrossIndex,
} from '../../../lib/hadiths';
import {
  getNarratorById,
  getNarratorByLegacyId,
} from '../../../lib/narrators';
import { getRouteStatus } from '../../../lib/routeStatus';
import { buildTreeLayout } from '../../../lib/treeLayout';

export function getStaticPaths() {
  return getAllHadiths().map((hadith) => ({
    params: { slug: hadith.slug },
    props: { hadith },
  }));
}

export const GET: APIRoute = ({ params }) => {
  const slug = params.slug;
  const hadith = getAllHadiths().find((h) => h.slug === slug);

  if (!hadith) {
    return new Response(JSON.stringify({ error: 'Not found' }), {
      status: 404,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  }

  const layout = buildTreeLayout(hadith, { lang: 'en' });
  const crossIndex = getNarratorCrossIndex();

  const narrators: Record<string, Record<string, unknown>> = {};
  for (const node of layout.nodes) {
    const n = node.narrator;
    const gradeKey = n.grade ?? 'unknown';
    const metaEn = getGradeMeta(gradeKey, 'en');
    const metaAr = getGradeMeta(gradeKey, 'ar');
    const crossEntry = crossIndex[node.id] ?? crossIndex[n.id];
    const canonical =
      getNarratorByLegacyId(node.id) ??
      getNarratorById(node.id) ??
      getNarratorByLegacyId(n.id) ??
      getNarratorById(n.id);
    const crossOccurrences = (crossEntry?.hadiths ?? []).map((occ) => ({
      slug: occ.slug,
      href_en: `/hadith/${occ.slug}/`,
      href_ar: `/ar/hadith/${occ.slug}/`,
      folio_number: occ.folio_number ?? '',
      title_en: occ.title_en,
      title_ar: occ.title_ar,
      route_ids: occ.route_ids,
      route_count: occ.route_count,
    }));

    narrators[node.id] = {
      id: node.id,
      slug: canonical?.slug ?? null,
      profile_href_en: canonical ? `/narrators/${canonical.slug}/` : null,
      profile_href_ar: canonical ? `/ar/narrators/${canonical.slug}/` : null,
      name_en: n.name_en,
      name_ar: n.name_ar,
      full_name_en: n.full_lineage_en || n.name_en,
      full_name_ar: n.full_lineage_ar || n.name_ar,
      grade: gradeKey,
      grade_label_en: n.grade_label_en || metaEn.label_en,
      grade_label_ar: n.grade_label_ar || metaAr.label_ar,
      short_label_en: metaEn.short_en,
      short_label_ar: metaAr.short_ar,
      death_ah: n.death_ah ?? null,
      death_note_en: n.death_note_en ?? '',
      death_note_ar: n.death_note_ar ?? '',
      region_en: n.region_en ?? '',
      region_ar: n.region_ar ?? '',
      tabaqah: n.tabaqah ?? null,
      tabaqah_en: n.tabaqah_en ?? '',
      tabaqah_ar: n.tabaqah_ar ?? '',
      tadlis_flag: Boolean(n.tadlis_flag),
      tadlis_note_en: n.tadlis_note_en ?? '',
      tadlis_note_ar: n.tadlis_note_ar ?? '',
      grade_source_en: n.grade_source_en ?? '',
      grade_source_ar: n.grade_source_ar ?? '',
      verdict_ar: n.verdict_ar ?? '',
      notes_en: n.notes_en ?? n.jarh_taadil_summary_en ?? '',
      notes_ar: n.notes_ar ?? n.jarh_taadil_summary_ar ?? '',
      verdicts: Array.isArray(n.verdicts) ? n.verdicts : [],
      sources: Array.isArray(n.sources) ? n.sources : [],
      role: node.role,
      routeIds: node.routeIds,
      status: node.status,
      crossOccurrences,
    };
  }

  const routeMeta: Record<string, Record<string, string>> = {};
  for (const route of hadith.routes) {
    routeMeta[route.route_id] = {
      id: route.route_id,
      label_en: route.label_en,
      label_ar: route.label_ar,
      collection_en: route.collection_en,
      collection_ar: route.collection_ar,
      citation: route.source_book_en || route.citation,
      citation_ar: route.source_book_ar || route.citation,
      status: getRouteStatus(route),
    };
  }

  return new Response(
    JSON.stringify({
      slug: hadith.slug,
      updated_at: hadith.updated_at ?? null,
      narrators,
      routeMeta,
    }),
    {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, max-age=3600',
      },
    },
  );
};
