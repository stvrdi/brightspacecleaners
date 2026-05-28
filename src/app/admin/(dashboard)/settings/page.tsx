import {
  saveBusinessSettingsForm,
  saveCtaSiteConfigForm,
  saveHeroUiForm,
  saveHousecallSettingsForm,
  saveNotificationSettingsForm,
} from "../actions";
import {
  getBusinessSettings,
  getCtaSiteConfig,
  getHeroUiSettings,
  getHousecallProSettings,
  getNotificationEmails,
} from "@/lib/data/site-data";
import { Button } from "@/components/ui/button";

export default async function AdminSettingsPage() {
  const [notifications, business, hcp, cta, hero] = await Promise.all([
    getNotificationEmails(),
    getBusinessSettings(),
    getHousecallProSettings(),
    getCtaSiteConfig(),
    getHeroUiSettings(),
  ]);

  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Site settings</h1>
        <p className="mt-2 text-sm text-slate-600">
          Online booking defaults, CTA routing, hero toggles, notifications, and
          business profile. Booking requests are handled through your online booking form.
        </p>
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Online booking</h2>
        <p className="mt-1 text-sm text-slate-600">
          Default booking URL is merged with{" "}
          <code className="rounded bg-slate-100 px-1 text-xs">
            NEXT_PUBLIC_HOUSECALL_DEFAULT_BOOKING_URL
          </code>{" "}
          when the database field is empty.
        </p>
        <form action={saveHousecallSettingsForm} className="mt-4 space-y-3">
          <Field
            label="Default booking URL"
            name="defaultBookingUrl"
            defaultValue={hcp.defaultBookingUrl}
          />
          <Field label="Embed URL (iframe src, optional)" name="embedUrl" defaultValue={hcp.embedUrl} />
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" name="embedEnabled" defaultChecked={hcp.embedEnabled} />
            Show embed on /book-now when embed URL is set
          </label>
          <div>
            <label className="text-xs font-medium text-slate-600">Internal notes</label>
            <textarea
              name="notes"
              rows={2}
              defaultValue={hcp.notes ?? ""}
              className="mt-1 w-full max-w-lg rounded-lg border border-slate-200 p-2 text-sm"
            />
          </div>
          <Button type="submit">Save online booking settings</Button>
        </form>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">CTA &amp; quote handoff</h2>
        <form action={saveCtaSiteConfigForm} className="mt-4 space-y-3">
          <Field label="Get quote path" name="getQuotePath" defaultValue={cta.getQuotePath} />
          <Field label="Book now path" name="bookNowPath" defaultValue={cta.bookNowPath} />
          <div>
            <label className="text-xs font-medium text-slate-600">Quote success message</label>
            <textarea
              name="quoteSuccessMessage"
              rows={2}
              defaultValue={cta.quoteSuccessMessage}
              className="mt-1 w-full max-w-lg rounded-lg border border-slate-200 p-2 text-sm"
            />
          </div>
          <Button type="submit">Save CTA config</Button>
        </form>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Homepage hero</h2>
        <form action={saveHeroUiForm} className="mt-4 space-y-3">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              name="trustStripEnabled"
              defaultChecked={hero.trustStripEnabled}
            />
            Show trust feature cards below the hero
          </label>
          <Button type="submit">Save hero UI</Button>
        </form>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Notification emails</h2>
        <form action={saveNotificationSettingsForm} className="mt-4 space-y-3">
          <Field
            label="Quote & quote-lead recipients (comma-separated)"
            name="quoteRecipients"
            defaultValue={notifications.quoteRecipients.join(", ")}
          />
          <Field
            label="Contact form & general alerts"
            name="bookingRecipients"
            defaultValue={notifications.bookingRecipients.join(", ")}
          />
          <Field
            label="Legacy / extra recipients (optional)"
            name="paymentRecipients"
            defaultValue={notifications.paymentRecipients.join(", ")}
          />
          <Button type="submit">Save notifications</Button>
        </form>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Business</h2>
        <form action={saveBusinessSettingsForm} className="mt-4 space-y-3">
          <Field label="Business name" name="businessName" defaultValue={business.businessName} />
          <Field label="Phone" name="phone" defaultValue={business.phone} />
          <Field label="Support email" name="supportEmail" defaultValue={business.supportEmail} />
          <Field
            label="Fallback service areas (comma-separated — used if DB list is empty)"
            name="serviceAreas"
            defaultValue={business.serviceAreas.join(", ")}
          />
          <Button type="submit">Save business</Button>
        </form>
      </section>
    </div>
  );
}

function Field({
  label,
  name,
  defaultValue,
}: {
  label: string;
  name: string;
  defaultValue: string;
}) {
  return (
    <div>
      <label className="text-xs font-medium text-slate-600">{label}</label>
      <input
        name={name}
        defaultValue={defaultValue}
        className="mt-1 w-full max-w-lg rounded-lg border border-slate-200 p-2 text-sm"
      />
    </div>
  );
}
