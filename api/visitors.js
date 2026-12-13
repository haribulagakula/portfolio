import { createClient } from '@supabase/supabase-js';

export default async function handler(req, res) {
  const supabaseUrl = process.env.VITE_SUPABASE_URL?.trim().replace(/\/+$/, '');
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!supabaseUrl || !supabaseKey) {
    return res.status(500).json({
      error: 'Missing VITE_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in Vercel.',
    });
  }

  const supabase = createClient(supabaseUrl, supabaseKey);

  try {
    if (req.method === 'GET') {
      const skipIncrement = req.query?.skipIncrement === 'true';
      let viewCount = 0;

      if (skipIncrement) {
        const { data, error } = await supabase
          .from('page_views')
          .select('count')
          .eq('id', 1)
          .single();
        if (error) throw error;
        viewCount = data?.count ?? 0;
      } else {
        const { data, error } = await supabase.rpc('increment_views');
        if (error) throw error;
        viewCount = data ?? 0;

        const city = req.headers['x-vercel-ip-city']
          ? decodeURIComponent(req.headers['x-vercel-ip-city'])
          : null;
        const region = req.headers['x-vercel-ip-country-region'] || null;
        const country = req.headers['x-vercel-ip-country'] || null;
        const referrer = req.headers['referer'] || 'Direct';
        const userAgent = req.headers['user-agent'] || 'Unknown';

        // Log silently without breaking page load if table isn't created yet
        await supabase.from('visit_logs').insert([
          { city, region, country, referrer, user_agent: userAgent },
        ]);
      }

      const { data: visitors, error: visError } = await supabase
        .from('visitors')
        .select('id, name, company_or_role, created_at')
        .order('created_at', { ascending: false })
        .limit(50);

      if (visError) throw visError;

      const { data: recentVisits } = await supabase
        .from('visit_logs')
        .select('id, city, region, country, referrer, created_at')
        .order('created_at', { ascending: false })
        .limit(10);

      return res.status(200).json({
        views: viewCount,
        visitors: visitors || [],
        recentVisits: recentVisits || [],
      });
    }

    if (req.method === 'POST') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
      const { name, company_or_role } = body;

      if (!name || name.trim().length < 2) {
        return res.status(400).json({ error: 'Valid name required' });
      }

      const { data, error } = await supabase
        .from('visitors')
        .insert([
          {
            name: name.trim(),
            company_or_role: company_or_role?.trim() || null,
          },
        ])
        .select()
        .single();

      if (error) throw error;
      return res.status(200).json({ visitor: data });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('Supabase API Error:', err);
    return res.status(500).json({ error: err.message || 'Database error' });
  }
}
