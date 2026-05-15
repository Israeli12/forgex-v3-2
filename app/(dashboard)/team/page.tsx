import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { Users, Plus, Crown, Shield, User } from "lucide-react";
import { formatDate } from "@/lib/utils/format";

export default async function TeamPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: profile } = await supabase.from("users").select("plan").eq("id", user!.id).single();

  if (profile?.plan !== "team") {
    return (
      <div className="max-w-xl mx-auto text-center py-20">
        <Users className="w-14 h-14 text-gray-700 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-white mb-2">Team Features</h1>
        <p className="text-gray-400 text-sm mb-6">Upgrade to the Team plan to collaborate with your team, share projects, and manage members.</p>
        <Link href="/billing" className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors">Upgrade to Team →</Link>
      </div>
    );
  }

  const { data: teams } = await supabase.from("teams").select("*, team_members(user_id, role, users(email, full_name))").eq("owner_id", user!.id);
  const roleIcon: Record<string, any> = { owner: Crown, admin: Shield, member: User };
  const roleColor: Record<string, string> = { owner: "text-yellow-400", admin: "text-indigo-400", member: "text-gray-400" };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-bold text-white">Team</h1><p className="text-gray-400 text-sm mt-1">Manage your team members</p></div>
        <Link href="/team/invite" className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"><Plus className="w-4 h-4" />Invite Member</Link>
      </div>
      {teams && teams.length > 0 ? teams.map((team: any) => (
        <div key={team.id} className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-800"><h2 className="font-semibold text-white">{team.name}</h2>{team.description && <p className="text-xs text-gray-500 mt-0.5">{team.description}</p>}</div>
          <div className="divide-y divide-gray-800">
            {team.team_members?.map((m: any) => {
              const Icon = roleIcon[m.role] || User;
              return (
                <div key={m.user_id} className="flex items-center justify-between px-5 py-4">
                  <div><p className="text-sm font-medium text-white">{m.users?.full_name || "—"}</p><p className="text-xs text-gray-500">{m.users?.email}</p></div>
                  <span className={`flex items-center gap-1.5 text-xs font-medium capitalize ${roleColor[m.role]}`}><Icon className="w-3.5 h-3.5" />{m.role}</span>
                </div>
              );
            })}
          </div>
        </div>
      )) : (
        <div className="text-center py-16 bg-gray-900 border border-gray-800 rounded-xl">
          <Users className="w-12 h-12 text-gray-700 mx-auto mb-4" />
          <h3 className="text-white font-semibold mb-2">No team yet</h3>
          <p className="text-gray-500 text-sm mb-6">Create a team to collaborate on projects.</p>
        </div>
      )}
    </div>
  );
}
