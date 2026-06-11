import Link from "next/link";
import { notFound } from "next/navigation";
import { members, formatBirthday, calculateAge, getZodiacSign } from "@/lib/members";

const generationColors: Record<string, { bg: string; text: string; border: string }> = {
  "1期生": { bg: "bg-pink-50", text: "text-pink-700", border: "border-pink-200" },
  "2期生": { bg: "bg-purple-50", text: "text-purple-700", border: "border-purple-200" },
  "3期生": { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-200" },
  "4期生": { bg: "bg-green-50", text: "text-green-700", border: "border-green-200" },
};

const avatarColors = [
  "from-pink-400 to-rose-500",
  "from-purple-400 to-indigo-500",
  "from-sky-400 to-blue-500",
  "from-emerald-400 to-teal-500",
  "from-amber-400 to-orange-500",
  "from-fuchsia-400 to-pink-500",
];

interface Props {
  params: Promise<{ id: string }>;
}

export default async function MemberDetailPage({ params }: Props) {
  const { id } = await params;
  const memberIndex = members.findIndex((m) => m.id === id);
  if (memberIndex === -1) notFound();

  const member = members[memberIndex];
  const genColor = generationColors[member.generation] ?? generationColors["1期生"];
  const avatarGradient = avatarColors[memberIndex % avatarColors.length];
  const age = calculateAge(member.birthday);
  const zodiac = getZodiacSign(member.birthday);

  const prevMember = memberIndex > 0 ? members[memberIndex - 1] : null;
  const nextMember = memberIndex < members.length - 1 ? members[memberIndex + 1] : null;

  return (
    <div className="min-h-screen">
      {/* ヘッダー */}
      <header className="bg-white/80 backdrop-blur-sm shadow-sm sticky top-0 z-50">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2 text-gray-500 hover:text-sakura-600 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="text-sm">戻る</span>
          </Link>
          <span className="text-gray-300">|</span>
          <span className="text-sm font-medium text-gray-700">メンバー詳細</span>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8">
        {/* プロフィールカード */}
        <div className="bg-white rounded-3xl shadow-lg overflow-hidden mb-6">
          {/* ヘッダーグラデーション */}
          <div className={`h-32 bg-gradient-to-br ${avatarGradient} relative`}>
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-4 right-8 text-6xl">🌸</div>
              <div className="absolute bottom-2 left-12 text-4xl">🌸</div>
            </div>
          </div>

          <div className="px-6 pb-6">
            {/* アバター */}
            <div className="flex items-end gap-4 -mt-10 mb-4">
              <div
                className={`w-20 h-20 rounded-full bg-gradient-to-br ${avatarGradient} flex items-center justify-center text-white font-bold text-3xl border-4 border-white shadow-lg flex-shrink-0`}
              >
                {member.name.charAt(0)}
              </div>
              <div className="pb-1">
                <div className="flex flex-wrap gap-1.5 mb-1">
                  <span className={`generation-badge ${genColor.bg} ${genColor.text}`}>
                    {member.generation}
                  </span>
                  {member.position && (
                    <span className="generation-badge bg-sakura-50 text-sakura-700">
                      {member.position}
                    </span>
                  )}
                  {!member.isActive && (
                    <span className="generation-badge bg-gray-100 text-gray-500">
                      卒業
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* 名前 */}
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-gray-800">{member.name}</h1>
              <p className="text-gray-500 mt-1">{member.nameRomaji}</p>
              {member.nickname && (
                <p className="text-sakura-500 text-sm mt-1">
                  ニックネーム：「{member.nickname}」
                </p>
              )}
            </div>

            {/* プロフィール情報 */}
            <div className={`rounded-2xl border ${genColor.border} ${genColor.bg} p-4 space-y-3`}>
              <ProfileRow
                icon="🎂"
                label="生年月日"
                value={`${formatBirthday(member.birthday)}（${age}歳）`}
              />
              <ProfileRow icon="⭐" label="星座" value={zodiac} />
              <ProfileRow icon="🩸" label="血液型" value={`${member.bloodType}型`} />
              <ProfileRow icon="📏" label="身長" value={`${member.height}cm`} />
              <ProfileRow icon="📍" label="出身地" value={member.hometown} />
              <ProfileRow icon="🌸" label="期生" value={member.generation} />
            </div>
          </div>
        </div>

        {/* ナビゲーション */}
        <div className="flex gap-3">
          {prevMember ? (
            <Link href={`/members/${prevMember.id}`} className="flex-1">
              <div className="bg-white/80 rounded-2xl p-4 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 flex items-center gap-3">
                <svg className="w-5 h-5 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                <div className="min-w-0">
                  <p className="text-xs text-gray-400">前のメンバー</p>
                  <p className="font-medium text-gray-700 truncate">{prevMember.name}</p>
                </div>
              </div>
            </Link>
          ) : (
            <div className="flex-1" />
          )}

          {nextMember ? (
            <Link href={`/members/${nextMember.id}`} className="flex-1">
              <div className="bg-white/80 rounded-2xl p-4 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 flex items-center justify-end gap-3">
                <div className="min-w-0 text-right">
                  <p className="text-xs text-gray-400">次のメンバー</p>
                  <p className="font-medium text-gray-700 truncate">{nextMember.name}</p>
                </div>
                <svg className="w-5 h-5 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          ) : (
            <div className="flex-1" />
          )}
        </div>
      </main>
    </div>
  );
}

function ProfileRow({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-6 text-center text-base">{icon}</span>
      <span className="text-sm text-gray-500 w-20 flex-shrink-0">{label}</span>
      <span className="text-sm font-medium text-gray-800">{value}</span>
    </div>
  );
}

export async function generateStaticParams() {
  return members.map((m) => ({ id: m.id }));
}
