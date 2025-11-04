"use client";

import ProjectCard from "@/src/molecule/ProjectCard";
import Image from "next/image";
import Link from "next/link";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// 아이콘들을 lucide-react에서 가져옵니다.
import {
  Film,
  Code2,
  Monitor,
  Server,
  Database,
  Layers,
  Wrench,
  GraduationCap,
  Award,
  School,
  Star,
} from "lucide-react";

// 기존 프로젝트 데이터 (변동 없음)
export const projects = [
  {
    href: "/ChainsawMan",
    src: "/체인소맨.jpg",
    title: "체인소맨",
    description: "지옥 같은 현실 속에서 살아남는 \n 악마 사냥꾼 이야기",
    startYear: "2019",
    duration: "7년",
    platform: "Netflix",
  },
  {
    href: "/JujutsuKaisen",
    src: "/주술회전.jpg",
    title: "주술회전",
    description:
      "저주가 넘치는 세상 속에서 저주를\n 퇴치하는 주술사들의 이야기",
    startYear: "2020",
    duration: "5년",
    platform: "Netflix",
  },
  {
    href: "/DemonSlayer",
    src: "/귀멸의칼날.jpg",
    title: "귀멸의 칼날",
    description:
      "가족을 잃은 소년이 귀살대가 되어 \n여동생을 인간으로 되돌리려는 여정",
    startYear: "2019",
    duration: "6년",
    platform: "Netflix",
  },

  {
    href: "/SpyFamily",
    src: "/스파이패밀리.jpg",
    title: "스파이 패밀리",
    description: "서로의 정체를 숨긴 위장 가족의 \n 스파이 액션 코미디",
    startYear: "2022",
    duration: "3년",
    platform: "Disney+",
  },
  {
    href: "/AttackOnTitan",
    src: "/진격의거인.jpg",
    title: "진격의 거인",
    description:
      "거인이 모든 것을 지배하는 세상, \n 자유를 향한 인류의 처절한 싸움",
    startYear: "2013",
    duration: "10년",
    platform: "Laftel",
  },
];

// 이미지 기반 새 데이터 (변동 없음)
const skillsData = [
  {
    icon: <Monitor className="w-8 h-8 text-red-500" />,
    title: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "Vue.js", "Tailwind CSS"],
  },
  {
    icon: <Server className="w-8 h-8 text-red-500" />,
    title: "Backend",
    skills: ["NodeJs", "Express", "NestJS", "Python", "Django"],
  },
  {
    icon: <Database className="w-8 h-8 text-red-500" />,
    title: "Database",
    skills: ["MongoDB", "PostgreSQL", "MySQL", "Redis", "Firebase"],
  },
  {
    icon: <Layers className="w-8 h-8 text-red-500" />,
    title: "DevOps",
    skills: ["Docker", "AWS", "Github Actions", "Vercel", "Nginx"],
  },
  {
    icon: <Wrench className="w-8 h-8 text-blue-500" />,
    title: "Tools",
    skills: ["Git", "FigJam", "Postman", "Jira", "Slack"],
  },
];

const educationData = [
  {
    icon: <School className="w-6 h-6 text-white" />,
    bgColor: "bg-red-600",
    title: "서류대학교",
    tags: ["학사", "졸업"],
    description: "컴퓨터공학",
    period: "2018.03 - 2023.02",
  },
  {
    icon: <School className="w-6 h-6 text-white" />,
    bgColor: "bg-red-600",
    title: "카이스트",
    tags: ["석사", "재학"],
    description: "인공지능",
    period: "2023.03 - 2024.02",
  },
];

const certificatesData = [
  {
    icon: <Star className="w-6 h-6 text-black" />,
    bgColor: "bg-yellow-500",
    title: "정보처리기사",
    tags: ["국가기술자격"],
    description: "한국데이터산업진흥원",
    period: "2023.06",
  },
  {
    icon: <Star className="w-6 h-6 text-black" />,
    bgColor: "bg-yellow-500",
    title: "AWS Solutions Architect Associate",
    tags: ["클라우드"],
    description: "Amazon Web Services",
    period: "2023.09",
  },
  {
    icon: <Star className="w-6 h-6 text-black" />,
    bgColor: "bg-yellow-500",
    title: "SQLD",
    tags: ["데이터베이스"],
    description: "한국데이터산업진흥원",
    period: "2023.12",
  },
];

// 메인 Home 컴포넌트
export default function Home() {
  return (
    // 전체 페이지를 스크롤 가능하게 하는 메인 컨테이너
    <main className="w-full relative min-h-screen">
      {/* 🌟 배경 이미지 고정 섹션 (Parallax) 🌟 */}
      {/* 이 이미지는 스크롤해도 화면에 고정됩니다. */}
      <div className="fixed top-0 left-0 w-full h-full -z-10">
        <Image
          src="https://images.unsplash.com/photo-1520088258008-0f0a636a00a9?w=1080"
          alt="샘플 이미지"
          fill
          className="object-cover blur-md brightness-75"
          priority
        />
      </div>

      {/* 🌟 첫 번째 섹션: 프로젝트 스와이퍼 🌟 */}
      {/* h-screen을 유지하여 첫 화면 크기를 확보합니다. 배경은 fixed로 대체되었으므로 배경 관련 스타일은 제거했습니다. */}
      <div className="relative w-full h-screen">
        <div className="absolute top-[200px] left-[1100px]">
          <Film className="text-red-700 w-[60px] h-[60px]" />
        </div>
        <div className="absolute top-[220px] left-[1180px]">
          <span className="text-white">DEVELOPER CINEMA</span>
        </div>
        <div className="absolute top-[280px] left-[1150px]">
          <span className="text-[#D1D5DC] text-[20px]">
            지금 상영 중인 프로젝트
          </span>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-7xl">
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={50}
            slidesPerView={3}
            centeredSlides={true}
            loop={true}
            pagination={{ clickable: true }}
            navigation={true}
            breakpoints={{
              320: {
                slidesPerView: 1,
                spaceBetween: 20,
              },

              768: {
                slidesPerView: 2,
                spaceBetween: 40,
              },

              1280: {
                slidesPerView: 3,
                spaceBetween: 50,
              },
            }}
          >
            {projects.map((project, index) => (
              <SwiperSlide key={index} className="flex justify-center py-4">
                {" "}
                <Link href={project.href}>
                  <ProjectCard
                    src={project.src}
                    title={project.title}
                    description={project.description}
                    startYear={project.startYear}
                    duration={project.duration}
                    platform={project.platform}
                  />
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {/* --- 🌟 두 번째 섹션: 기술 스택, 학력, 자격증 🌟 ---
        - 이 섹션이 스크롤되면서 fixed 배경 위로 올라옵니다.
        - 배경을 반투명 검은색(bg-black/90)으로 설정하여 아래의 고정된 배경이 살짝 비치도록 만듭니다.
      */}
      <div className="w-full min-h-screen **bg-black/95** text-gray-200 py-24 px-4 sm:px-6 lg:px-8 shadow-2xl">
        <div className="container mx-auto max-w-7xl">
          {/* 제목 */}
          <div className="text-center mb-16">
            <div className="flex justify-center items-center gap-2">
              <Code2 className="w-8 h-8 text-red-500" />
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                기술 스택
              </h2>
            </div>
            <p className="text-lg text-gray-400 mt-4">
              다양한 장르를 소화하는 기술들
            </p>
          </div>

          {/* 스킬 그리드 */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {skillsData.map((category) => (
              <div
                key={category.title}
                className="bg-slate-800 p-6 rounded-lg shadow-lg 
                           border border-slate-700 
                           transition-transform duration-300 ease-in-out hover:scale-105"
              >
                <div className="flex items-center mb-4">
                  {category.icon}
                  <h3 className="text-xl font-semibold text-white ml-3">
                    {category.title}
                  </h3>
                </div>
                <ul className="space-y-2">
                  {category.skills.map((skill) => (
                    <li key={skill} className="text-gray-300">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* 학력 & 자격증 섹션 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mt-24">
            {/* 학력 */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <GraduationCap className="w-8 h-8 text-white" />
                <h3 className="text-2xl font-bold text-white">학력</h3>
              </div>
              <div className="space-y-6">
                {educationData.map((edu) => (
                  <div
                    key={edu.title}
                    className="bg-slate-800 p-5 rounded-lg flex items-center gap-4"
                  >
                    <div
                      className={`flex-shrink-0 p-3 rounded-full ${edu.bgColor}`}
                    >
                      {edu.icon}
                    </div>
                    <div className="flex-grow">
                      <div className="flex justify-between items-center mb-1">
                        <h4 className="text-lg font-semibold text-white">
                          {edu.title}
                        </h4>
                        <div className="flex gap-2">
                          {edu.tags.map((tag) => (
                            <span
                              key={tag}
                              className={`text-xs font-medium px-2 py-0.5 rounded ${
                                tag === "졸업"
                                  ? "bg-gray-600 text-gray-200"
                                  : "bg-red-500 text-white"
                              }`}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <p className="text-gray-400">{edu.description}</p>
                      <p className="text-sm text-gray-500 mt-1">{edu.period}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 자격증 */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Award className="w-8 h-8 text-white" />
                <h3 className="text-2xl font-bold text-white">자격증</h3>
              </div>
              <div className="space-y-6">
                {certificatesData.map((cert) => (
                  <div
                    key={cert.title}
                    className="bg-slate-800 p-5 rounded-lg flex items-center gap-4"
                  >
                    <div
                      className={`flex-shrink-0 p-3 rounded-full ${cert.bgColor}`}
                    >
                      {cert.icon}
                    </div>
                    <div className="flex-grow">
                      <div className="flex justify-between items-center mb-1">
                        <h4 className="text-lg font-semibold text-white">
                          {cert.title}
                        </h4>
                        <span className="text-xs font-medium px-2 py-0.5 rounded bg-blue-600 text-white">
                          {cert.tags[0]}
                        </span>
                      </div>
                      <p className="text-gray-400">{cert.description}</p>
                      <p className="text-sm text-gray-500 mt-1">
                        {cert.period}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
