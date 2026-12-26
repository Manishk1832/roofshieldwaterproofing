import { QueryTypes } from "sequelize";
import { Enquiry, sequelize } from "@/lib/db";
import { requirePermission } from "@/lib/admin-auth";

export async function GET() {
  const access = await requirePermission("analytics:read");
  if (access.response) return access.response;

  const [metrics, visitsByDay, leadsByStatus, enquiriesByService, enquiriesByLocation, trafficSources, recentEnquiries] = await Promise.all([
    sequelize.query<Record<string, string | number>>(
      `SELECT
        (SELECT count(*) FROM page_view_events) AS visits,
        (SELECT count(DISTINCT visitor_hash) FROM analytics_sessions) AS unique_visitors,
        (SELECT count(DISTINCT visitor_hash) FROM analytics_sessions WHERE first_seen_at >= date_trunc('day', now())) AS visitors_today,
        (SELECT count(DISTINCT visitor_hash) FROM analytics_sessions WHERE first_seen_at >= date_trunc('month', now())) AS visitors_this_month,
        (SELECT count(*) FROM enquiries WHERE deleted_at IS NULL) AS enquiries,
        (SELECT count(*) FROM enquiries WHERE status='new' AND deleted_at IS NULL) AS new_enquiries,
        (SELECT count(*) FROM enquiries WHERE status='contact_pending' AND deleted_at IS NULL) AS pending_callbacks,
        (SELECT count(*) FROM enquiries WHERE status='quotation_sent' AND deleted_at IS NULL) AS quotations_sent,
        (SELECT count(*) FROM enquiries WHERE status IN ('contact_pending','contacted','inspection_scheduled','quotation_requested','quotation_sent','negotiation','approved') AND deleted_at IS NULL) AS qualified_enquiries,
        (SELECT count(*) FROM enquiries WHERE status='won' AND deleted_at IS NULL) AS won_enquiries,
        round(100.0*(SELECT count(*) FROM enquiries WHERE status='won' AND deleted_at IS NULL)/nullif((SELECT count(*) FROM enquiries WHERE deleted_at IS NULL),0),1) AS conversion_rate,
        (SELECT coalesce(sum(amount),0) FROM payments) AS revenue,
        (SELECT count(*) FROM blogs WHERE status='published' AND deleted_at IS NULL) AS published_blogs,
        (SELECT count(*) FROM blogs WHERE status='draft' AND deleted_at IS NULL) AS draft_blogs,
        (SELECT count(*) FROM page_view_events WHERE created_at >= now() - interval '30 days') AS visits_30d,
        (SELECT count(*) FROM enquiries WHERE created_at >= date_trunc('day', now()) AND deleted_at IS NULL) AS enquiries_today`,
      { type: QueryTypes.SELECT },
    ),
    sequelize.query<{ day: string; visits: string; enquiries: string }>(
      `WITH days AS (SELECT generate_series(current_date - interval '29 days', current_date, interval '1 day')::date AS day)
       SELECT to_char(days.day, 'Mon DD') AS day, count(DISTINCT views.id) AS visits, count(DISTINCT leads.id) AS enquiries
       FROM days LEFT JOIN page_view_events views ON views.created_at::date=days.day
       LEFT JOIN enquiries leads ON leads.created_at::date=days.day AND leads.deleted_at IS NULL
       GROUP BY days.day ORDER BY days.day`,
      { type: QueryTypes.SELECT },
    ),
    sequelize.query<{ status: string; total: string }>(
      "SELECT status, count(*) AS total FROM enquiries WHERE deleted_at IS NULL GROUP BY status ORDER BY count(*) DESC",
      { type: QueryTypes.SELECT },
    ),
    sequelize.query<{ service: string; total: string }>(
      `SELECT service, count(*) AS total FROM enquiries WHERE deleted_at IS NULL AND created_at >= now() - interval '30 days'
       GROUP BY service ORDER BY count(*) DESC LIMIT 6`,
      { type: QueryTypes.SELECT },
    ),
    sequelize.query<{ location: string; total: string }>(
      `SELECT location, count(*) AS total FROM enquiries WHERE deleted_at IS NULL AND created_at >= now() - interval '30 days'
       GROUP BY location ORDER BY count(*) DESC LIMIT 6`,
      { type: QueryTypes.SELECT },
    ),
    sequelize.query<{ source: string; total: string }>(
      `SELECT coalesce(nullif(source,''), nullif(referrer_host,''), 'Direct') AS source, count(*) AS total
       FROM page_view_events WHERE created_at >= now() - interval '30 days'
       GROUP BY 1 ORDER BY count(*) DESC LIMIT 6`,
      { type: QueryTypes.SELECT },
    ),
    Enquiry.findAll({ limit: 6, order: [["createdAt", "DESC"]], attributes: ["id", "reference", "fullName", "phone", "email", "propertyType", "service", "location", "status", "priority", "createdAt"] }),
  ]);

  return Response.json({ metrics: metrics[0], visitsByDay, leadsByStatus, enquiriesByService, enquiriesByLocation, trafficSources, recentEnquiries });
}
