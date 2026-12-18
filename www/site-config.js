// ---------------------------------------------------------------------------
// ZOWARD — live site settings
//
// Edit this one file before publishing. Nothing else needs changing.
// ---------------------------------------------------------------------------

var ZOWARD_SITE = {

  // 1. YOUR DOMAIN -----------------------------------------------------------
  // Used for the canonical links and the share preview on LinkedIn.
  // No trailing slash.
  domain: 'https://zoward.org',

  // 2. WHERE APPLICATIONS GO -------------------------------------------------
  // Until this is set, the registration form will NOT pretend an application
  // was received. It will tell the applicant to email instead, which is honest.
  //
  //   'netlify'  — hosting on Netlify. Nothing else to do; Netlify collects the
  //                submissions and emails you. See Forms in the Netlify panel.
  //
  //   'local'    - saved in this browser only. Lets you walk the whole flow
  //                (submit -> receipt -> admin -> download) before connecting
  //                anything. build-live.py will not publish a site set to this.
  //   'netlify'  - posted to Netlify Forms. Needs the site hosted on Netlify.
  //   'endpoint' - posted to formEndpoint below. See the note under it.
  //   'none'     - nothing is sent; applicants are told so and given a
  //                pre-filled email instead.
  //
  // NOTE: none of these work on a claude.ai preview link. Preview pages are
  // sandboxed and cannot make requests to other hosts, so the form there will
  // always show the "not connected" notice. Test delivery on your real host.
  formMode: 'none',

  // FASTEST ROUTE TO A WORKING FORM, no account anywhere:
  //   formMode: 'endpoint'
  //   formEndpoint: 'https://formsubmit.co/ajax/info@zoward.org'
  // FormSubmit emails each application, with the motivation letter attached,
  // to that address. It needs no signup; the first submission asks you to
  // confirm the address once. Applications arrive as email, not in the admin
  // dashboard, and they pass through formsubmit.co's servers - so for real
  // volume use the Supabase settings below instead, which keep everything
  // on infrastructure Zoward controls and feed the admin page directly.
  // I could not test this endpoint from here; try one submission first.
  formEndpoint: '',

  // 3. CONTACT ---------------------------------------------------------------
  // Shown to applicants if the form cannot be delivered, so this must be a real
  // inbox somebody reads.
  contactEmail: 'info@zoward.org',

  // 4. SUPABASE (real accounts, real application inbox, real publishing) -----
  // Leave both blank and the site keeps working the old way: posts and
  // applications stay in whichever browser created them.
  //
  // Setup is in 5-backend/SETUP.txt. You need the two values from
  // Supabase > Project Settings > API. The anon key is meant to be public;
  // it is the row-level security policies that protect the data, not the key.
  //
  // Never put the service_role key here. It bypasses every policy.
  supabase: {
    url: '',               // e.g. 'https://abcdefgh.supabase.co'
    anonKey: ''            // the "anon public" key
  }

};
