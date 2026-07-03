const fs = require('fs');
let content = fs.readFileSync('src/pages/AdminDashboard.jsx', 'utf8');

// 1. OverviewPage insert token module
const overviewTarget = `        </div>
      )}

      {/* Auth Type Breakdown */}`;
const overviewReplace = `        </div>
      )}

      {/* API Token Cost Module */}
      {stats && stats.api_usage && (
        <div className="bg-gradient-to-br from-[#1a1a24] to-[#12121a] border border-amber-500/20 rounded-xl p-5 mb-6 shadow-[0_0_15px_-3px_rgba(245,158,11,0.1)]">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-amber-500/10 rounded-lg">
              <Zap className="w-5 h-5 text-amber-500" />
            </div>
            <div>
              <h3 className="text-[14px] font-heading font-bold text-white leading-none">API Maliyet Özeti</h3>
              <p className="text-[11px] text-[#a1a1aa] mt-1 font-body">Gemini API Token Tüketim Analizi</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="border border-[#2a2a3a] bg-[#15151e] rounded-lg p-3">
              <p className="text-[10px] uppercase tracking-wider text-[#52525B] font-body mb-1">Toplam Maliyet</p>
              <p className="text-xl font-bold text-amber-500">$\{(stats.api_usage.total_cost_usd || 0).toFixed(6)}</p>
            </div>
            <div className="border border-[#2a2a3a] bg-[#15151e] rounded-lg p-3">
              <p className="text-[10px] uppercase tracking-wider text-[#52525B] font-body mb-1">Toplam İstek</p>
              <p className="text-xl font-bold text-white">{stats.api_usage.total_requests || 0}</p>
            </div>
            <div className="border border-[#2a2a3a] bg-[#15151e] rounded-lg p-3">
              <p className="text-[10px] uppercase tracking-wider text-[#52525B] font-body mb-1">Girdi (Prompt) Token</p>
              <p className="text-xl font-bold text-emerald-400">{stats.api_usage.prompt_tokens?.toLocaleString('tr-TR')}</p>
            </div>
            <div className="border border-[#2a2a3a] bg-[#15151e] rounded-lg p-3">
              <p className="text-[10px] uppercase tracking-wider text-[#52525B] font-body mb-1">Çıktı (Completion) Token</p>
              <p className="text-xl font-bold text-blue-400">{stats.api_usage.completion_tokens?.toLocaleString('tr-TR')}</p>
            </div>
          </div>
        </div>
      )}

      {/* Auth Type Breakdown */}`;

if (content.includes(overviewTarget)) {
  content = content.replace(overviewTarget, overviewReplace);
}

// 2. UsageStatsPage insert token module
const usageTarget = `        <StatCard icon={BarChart3} label="Toplam API Çağrısı" value={stats?.total_api_calls || 0} testId="stat-api-calls" />
        <StatCard icon={Zap} label="Harcanan Kredi" value={stats?.total_credits_used || 0} color="#D90429" testId="stat-credits-used" />
      </div>`;
const usageReplace = `        <StatCard icon={BarChart3} label="Toplam API Çağrısı" value={stats?.total_api_calls || 0} testId="stat-api-calls" />
        <StatCard icon={Zap} label="Harcanan Kredi" value={stats?.total_credits_used || 0} color="#D90429" testId="stat-credits-used" />
      </div>

      {stats && stats.api_usage && (
        <div className="bg-gradient-to-br from-[#1a1a24] to-[#12121a] border border-amber-500/20 rounded-xl p-5 mb-6 shadow-[0_0_15px_-3px_rgba(245,158,11,0.1)]">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-amber-500/10 rounded-lg">
              <Zap className="w-5 h-5 text-amber-500" />
            </div>
            <div>
              <h3 className="text-[14px] font-heading font-bold text-white leading-none">API Maliyet Özeti</h3>
              <p className="text-[11px] text-[#a1a1aa] mt-1 font-body">Gemini API Token Tüketim Analizi</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="border border-[#2a2a3a] bg-[#15151e] rounded-lg p-3">
              <p className="text-[10px] uppercase tracking-wider text-[#52525B] font-body mb-1">Toplam Maliyet</p>
              <p className="text-xl font-bold text-amber-500">$\{(stats.api_usage.total_cost_usd || 0).toFixed(6)}</p>
            </div>
            <div className="border border-[#2a2a3a] bg-[#15151e] rounded-lg p-3">
              <p className="text-[10px] uppercase tracking-wider text-[#52525B] font-body mb-1">Toplam İstek</p>
              <p className="text-xl font-bold text-white">{stats.api_usage.total_requests || 0}</p>
            </div>
            <div className="border border-[#2a2a3a] bg-[#15151e] rounded-lg p-3">
              <p className="text-[10px] uppercase tracking-wider text-[#52525B] font-body mb-1">Girdi (Prompt) Token</p>
              <p className="text-xl font-bold text-emerald-400">{stats.api_usage.prompt_tokens?.toLocaleString('tr-TR')}</p>
            </div>
            <div className="border border-[#2a2a3a] bg-[#15151e] rounded-lg p-3">
              <p className="text-[10px] uppercase tracking-wider text-[#52525B] font-body mb-1">Çıktı (Completion) Token</p>
              <p className="text-xl font-bold text-blue-400">{stats.api_usage.completion_tokens?.toLocaleString('tr-TR')}</p>
            </div>
          </div>
        </div>
      )}`;

if (content.includes(usageTarget)) {
  content = content.replace(usageTarget, usageReplace);
}

fs.writeFileSync('src/pages/AdminDashboard.jsx', content);
console.log('Successfully updated AdminDashboard with API Cost Module');
