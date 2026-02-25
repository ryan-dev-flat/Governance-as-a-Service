import { useState } from 'react';
import { ShieldCheck, Key, CheckCircle2, XCircle, Copy, ShieldAlert } from 'lucide-react';

const issuers = [
  { id: 'tenant-a-id', name: 'Finance Gateway', type: 'Internal Service', status: 'Active', keyId: 'key-ed25519-01' },
  { id: 'tenant-b-id', name: 'External Partner API', type: 'External Tenant', status: 'Active', keyId: 'key-rsa-04' },
  { id: 'agent-ops-01', name: 'DataOps_Agent_v2', type: 'AI Agent', status: 'Quarantined', keyId: 'key-ed25519-02' },
];

const attestations = [
  {
    id: 'att_982374',
    issuer: 'tenant-a-id',
    subject: 'user-8492',
    timestamp: '14:23:01',
    score: 85,
    decision: 'ALLOW',
    signature: 'Valid',
    payload: {
      iss: "tenant-a-id",
      sub: "user-8492",
      iat: 1710000000,
      exp: 1710003600,
      trust_context: {
        score: 85,
        provenance: "verified",
        last_action: "Execute_Trade",
        decision: "ALLOW"
      }
    }
  },
  {
    id: 'att_982375',
    issuer: 'agent-ops-01',
    subject: 'db-query-script',
    timestamp: '14:19:55',
    score: 45,
    decision: 'BLOCK',
    signature: 'Valid',
    payload: {
      iss: "agent-ops-01",
      sub: "db-query-script",
      iat: 1710000120,
      exp: 1710003720,
      trust_context: {
        score: 45,
        provenance: "unverified",
        last_action: "Delete_Record",
        decision: "BLOCK"
      }
    }
  }
];

export default function TrustRegistry() {
  const [activeTab, setActiveTab] = useState<'attestations' | 'issuers'>('attestations');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-semibold text-zinc-100">Federated Trust Registry</h2>
          <p className="text-sm text-zinc-400">Manage cryptographic identities and verify portable trust signals.</p>
        </div>
        <div className="flex bg-zinc-900/50 p-1 rounded-lg border border-zinc-800/50">
          <button
            onClick={() => setActiveTab('attestations')}
            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${
              activeTab === 'attestations' ? 'bg-zinc-800 text-zinc-100 shadow-sm' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Recent Attestations
          </button>
          <button
            onClick={() => setActiveTab('issuers')}
            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${
              activeTab === 'issuers' ? 'bg-zinc-800 text-zinc-100 shadow-sm' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Registered Issuers
          </button>
        </div>
      </div>

      {activeTab === 'attestations' && (
        <div className="grid grid-cols-1 gap-4">
          {attestations.map((att) => (
            <div key={att.id} className="bg-zinc-900/50 border border-zinc-800/50 rounded-xl p-6 flex flex-col lg:flex-row gap-6">
              <div className="flex-1 space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-lg font-medium text-zinc-100">Attestation: {att.id}</h3>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider border ${
                        att.signature === 'Valid' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                      }`}>
                        Signature: {att.signature}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-xs font-mono text-zinc-500">
                      <span>Issuer: {att.issuer}</span>
                      <span>•</span>
                      <span>Subject: {att.subject}</span>
                      <span>•</span>
                      <span>{att.timestamp}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-zinc-950/50 border border-zinc-800/50 rounded-lg p-4 font-mono text-sm text-zinc-300 overflow-x-auto">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-zinc-500 text-xs uppercase tracking-wider">Signed Payload (JWT Decoded)</p>
                    <button className="text-zinc-500 hover:text-zinc-300 transition-colors">
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                  <pre className="text-xs text-emerald-400/80">
                    {JSON.stringify(att.payload, null, 2)}
                  </pre>
                </div>
              </div>

              <div className="flex flex-col gap-4 lg:w-64 border-t lg:border-t-0 lg:border-l border-zinc-800/50 pt-4 lg:pt-0 lg:pl-6">
                <div>
                  <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider mb-1">Trust Score</p>
                  <div className="flex items-end gap-2">
                    <span className={`text-3xl font-semibold ${att.score >= 80 ? 'text-emerald-400' : att.score >= 50 ? 'text-amber-400' : 'text-rose-400'}`}>
                      {att.score}
                    </span>
                    <span className="text-sm text-zinc-500 mb-1">/ 100</span>
                  </div>
                </div>
                <div>
                  <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider mb-1">Decision</p>
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono font-semibold border uppercase tracking-wider ${
                    att.decision === 'ALLOW' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                    'bg-rose-500/10 text-rose-400 border-rose-500/20'
                  }`}>
                    {att.decision === 'ALLOW' ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                    {att.decision}
                  </span>
                </div>
                <button className="mt-auto flex items-center justify-center gap-2 w-full px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 border border-zinc-700 font-medium rounded-lg transition-colors text-sm">
                  <ShieldCheck className="w-4 h-4" />
                  Verify Signature
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'issuers' && (
        <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-zinc-900/80 border-b border-zinc-800/50">
                <tr>
                  <th className="px-6 py-4 font-medium text-zinc-400 text-xs uppercase tracking-wider">Issuer ID</th>
                  <th className="px-6 py-4 font-medium text-zinc-400 text-xs uppercase tracking-wider">Name</th>
                  <th className="px-6 py-4 font-medium text-zinc-400 text-xs uppercase tracking-wider">Type</th>
                  <th className="px-6 py-4 font-medium text-zinc-400 text-xs uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 font-medium text-zinc-400 text-xs uppercase tracking-wider">Public Key ID</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/50">
                {issuers.map((issuer) => (
                  <tr key={issuer.id} className="hover:bg-zinc-800/20 transition-colors group">
                    <td className="px-6 py-4 font-mono text-zinc-300">{issuer.id}</td>
                    <td className="px-6 py-4 text-zinc-200 font-medium">{issuer.name}</td>
                    <td className="px-6 py-4 text-zinc-400">{issuer.type}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded text-[10px] font-mono font-bold uppercase tracking-wider border ${
                        issuer.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                      }`}>
                        {issuer.status === 'Active' ? <CheckCircle2 className="w-3 h-3" /> : <ShieldAlert className="w-3 h-3" />}
                        {issuer.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-zinc-400 font-mono text-xs">
                        <Key className="w-3.5 h-3.5" />
                        {issuer.keyId}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
