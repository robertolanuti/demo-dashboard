import { telematicsService } from '../services/telematics';

export function ProviderSettingsPage() {
  const config = telematicsService.getProviderConfig();

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-950">Provider settings</h1>
        <p className="mt-2 text-slate-500">Switch providers with VITE_TELEMATICS_PROVIDER without changing UI code.</p>
      </div>
      <div className="rounded-2xl bg-white p-6 shadow-panel ring-1 ring-slate-200">
        <dl className="grid gap-4 text-sm sm:grid-cols-2">
          <div><dt className="font-medium text-slate-500">Active provider</dt><dd className="mt-1 font-semibold text-slate-950">{config.provider}</dd></div>
          <div><dt className="font-medium text-slate-500">Backend base URL</dt><dd className="mt-1 font-semibold text-slate-950">{config.backendBaseUrl ?? 'not used'}</dd></div>
          <div><dt className="font-medium text-slate-500">Wialon base URL</dt><dd className="mt-1 font-semibold text-slate-950">{config.wialonBaseUrl ?? 'not used'}</dd></div>
          <div><dt className="font-medium text-slate-500">Wialon token configured</dt><dd className="mt-1 font-semibold text-slate-950">{config.hasWialonToken ? 'yes' : 'no'}</dd></div>
        </dl>
      </div>
      <div className="rounded-2xl bg-slate-950 p-6 text-sm text-slate-200">
        <h2 className="font-semibold text-white">Strangler migration path</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>Use mock mode for UI development and demos.</li>
          <li>Use Wialon mode for existing production telemetry integrations.</li>
          <li>Move capability by capability to Spring Boot endpoints behind BackendTelematicsService.</li>
          <li>Keep pages, hooks and components dependent only on the TelematicsService interface.</li>
        </ol>
      </div>
    </section>
  );
}
