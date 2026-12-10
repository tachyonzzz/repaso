# Turning on cloud accounts

Until this is done the site works in "this device only" mode. These steps take about ten minutes and use Supabase's free plan.

1. Go to https://supabase.com, sign up, and click **New project**. Pick any name and region and set a database password (you will not need it again). Wait for the project to finish starting.
2. In the project, open **SQL Editor > New query**, paste the whole of `supabase/setup.sql`, and click **Run**. This creates the progress table and the rules that keep each person's data private.
3. Open **Project Settings > API**. Copy the **Project URL** and the **anon / publishable** key. Do not copy the `service_role` key.
4. Put the two values in `js/config.js`:

   ```js
   window.REPASO_CLOUD = { url: 'https://YOURPROJECT.supabase.co', key: 'YOUR-ANON-KEY' };
   ```
5. In **Authentication > Sign In / Providers > Email**, decide on email confirmation:
   - **On** (default): new people get a confirmation email and must click it before signing in. Safer, but the free plan limits how many emails go out per hour.
   - **Off**: people can sign in right after creating an account. Easier for a class.
6. In **Authentication > URL Configuration**, set **Site URL** to `https://tachyonzzz.github.io/repaso/` so confirmation links return to the site.
7. Commit and push `js/config.js`. The site updates within about a minute.

Notes
- The anon key is meant to be public. It can only do what the rules in `setup.sql` allow.
- Forgotten passwords: reset them from **Authentication > Users** in the dashboard. The site has no self-service reset yet.
- Free Supabase projects pause after a week with no activity; open the dashboard and click **Restore** if that happens.

## Class control panel

`admin.html` (https://tachyonzzz.github.io/repaso/admin.html) lists every account with its progress: last day studied, streak, level, questions answered, course progress, words learned, final exam score, and per-chapter and per-unit detail. It is read-only and can download a CSV.

1. Create your own account on the site if you have not already.
2. In **SQL Editor > New query**, paste the whole of `supabase/admin.sql` and click **Run**.
3. In a new query, run this with your email:

   ```sql
   insert into public.admins (user_id) select id from auth.users where email = 'you@example.com';
   ```
4. Open `admin.html`. If you are signed in to Repaso in the same browser it opens straight away; otherwise sign in there.

Only accounts in the `admins` table can load the panel. Students still see only their own progress.
