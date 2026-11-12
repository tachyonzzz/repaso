/* Cloud accounts are off until these two values are filled in (see supabase/SETUP.md).
   Both values are meant to be public: the "anon" key only works within the row-level
   rules in supabase/setup.sql, which let each signed-in person read and write only
   their own progress row. Never put the service_role key here. */
window.REPASO_CLOUD = {
  url: 'https://gwfickyidbiuftmnbydo.supabase.co',
  key: 'sb_publishable_aSX6ZGnfWVQb4btDQbfslQ_D7xQNTeV'   // publishable key: safe in the browser
};
