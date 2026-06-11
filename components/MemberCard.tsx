"use client";

import Link from "next/link";
import { Member, calculateAge, formatBirthday } from "@/lib/members";

const generationColors: Record<string, { bg: string; text: string }> = {
  "1期生": { bg: "bg-pink-100", text: "text-pink-700" },
  "2期生": { bg: "bg-purple-100", text: "text-purple-700" },
  "3期生": { bg: "bg-blue-100", text: "text-blue-700" },
  "4期生": { bg: "bg-green-100", text: "text-green-700" },
};

const bloodTypeColors: Record<string, string> = {
  A: "bg-red-50 text-red-600 border-red-100",
  B: "bg-blue-50 text-blue-600 border-blue-100",
  O: "bg-yellow-50 text-yellow-600 border-yellow-100",
  AB: "bg-purple-50 text-purple-600 border-purple-100",
};

const avatarColors = [
  "from-pink-400 to-rose-500",
  "from-purple-400 to-indigo-500",
  "from-sky-400 to-blue-500",
  "from-emerald-400 to-teal-500",
  "from-amber-400 to-orange-500",
  "from-fuchsia-400 to-pink-500",
];

interface MemberCardProps {
  member: Member;
  index: number;
}

export default function MemberCard({ member, index }: MemberCardProps) {
  const genColor = generationColors[member.generation] ?? generationColors["1期生"];
  const bloodColor = bloodTypeColors[member.bloodType] ?? "bg-gray-50 text-gray-600 border-gray-100";
  const avatarGradient = avatarColors[index % avatarColors.length];
  const age = calculateAge(member.birthday);

  return (
    <Link href={`/members/${member.id}`}>
      <div className="member-card group">
        {/* カラーバー */}
        <div className={`h-1.5 w-full bg-gradient-to-r ${avatarGradient}`} />

        <div className="p-5">
          {/* アバターと名前 */}
          <div className="flex items-center gap-4 mb-4">
            <div
              className={`w-14 h-14 rounded-full bg-gradient-to-br ${avatarGradient} flex items-center justify-center text-white font-bold text-lg flex-shrink-0 shadow-md`}
            >
              {member.name.charAt(0)}
            </div>
            <div className="min-w-0">
              <h3 className="font-bold text-gray-800 text-lg leading-tight group-hover:text-sakura-600 transition-colors">
                {member.name}
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">{member.nameRomaji}</p>
              {member.nickname && (
                <p className="text-xs text-sakura-500 mt-0.5">「{member.nickname}」</p>
              )}
            </div>
          </div>

          {/* バッジ行 */}
          <div className="flex flex-wrap gap-1.5 mb-3">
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

          {/* プロフィール詳細 */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-sm">
              <span className="text-gray-400 w-4">🎂</span>
              <span className="text-gray-600">
                {formatBirthday(member.birthday)}
                <span className="text-gray-400 ml-1">({age}歳)</span>
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-gray-400 w-4">📍</span>
              <span className="text-gray-600">{member.hometown}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-gray-400 w-4">📏</span>
              <span className="text-gray-600">{member.height}cm</span>
            </div>
          </div>

          {/* 血液型 */}
          <div className="mt-3 flex items-center justify-between">
            <span
              className={`px-2 py-0.5 rounded-full text-xs font-semibold border ${bloodColor}`}
            >
              {member.bloodType}型
            </span>
            <svg
              className="w-4 h-4 text-gray-300 group-hover:text-sakura-400 transition-colors"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  );
}
