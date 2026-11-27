import useIsMobile from "../util/useIsMobile";

const WorkRole = {
  Creator: "Creator",
  Artist: "Artist",
  Contributor: "Contributor",
} as const;

type WorkRole = (typeof WorkRole)[keyof typeof WorkRole];

const otherWorks: WorkCardProps[] = [
  {
    title: "RonCS",
    role: WorkRole.Creator,
    description:
      "Open source library for parsing Ron documents in C#. I created the library, documentation site and CI/CD pipelines. Visit https://roncs.net for docs.",
    visit: "https://roncs.net",
  },

  {
    title: "Sew",
    role: WorkRole.Creator,
    description:
      "Domain specific programming language for modifying strings. I created the sew language, documentation site, and CI/CD pipelines for the project.",
    visit: "https://sewcli.com",
  },
  {
    title: "CriusNyxUtil",
    role: WorkRole.Creator,
    description:
      ".NET library with utility functions I use frequently. I created the language, documentation site, and CI/CD pipelines to automatically deploy binaries to NuGet",
    visit: "https://criusnyx.github.io/Util",
  },
  {
    title: "Resume Site",
    role: WorkRole.Creator,
    description:
      "The resume site you're looking at. I created this using React, Motion, Tailwind, and some other bits and bobs. The 3D animations were created by me in Blender.",
  },
];

const roleBadgeStyle: Record<WorkRole, React.CSSProperties> = {
  Artist: { backgroundColor: "oklch(66.6% 0.179 58.318)" },
  Contributor: { backgroundColor: "oklch(44.3% 0.11 240.79)" },
  Creator: { backgroundColor: "oklch(45.5% 0.188 13.697)" },
};

interface WorkCardProps {
  title: string;
  role: WorkRole;
  description: string;
  visit?: string;
}

export function WorkCard(props: WorkCardProps) {
  return (
    <div className="flex flex-col items-start bg-blue-900/20 gap-5 p-5 rounded-3xl">
      <div className="flex flex-row items-center justify-between w-full">
        <h3>{props.title}</h3>
        <p
          className="p-1 px-2 rounded-md text-white shadow-2xl"
          style={roleBadgeStyle[props.role]}
        >
          {props.role}
        </p>
      </div>
      <p className="text-left">{props.description}</p>
      {props.visit && (
        <p className="flex flex-row">
          Visit:&nbsp;<a href={props.visit}>{props.visit}</a>
        </p>
      )}
    </div>
  );
}

export function OtherWork() {
  const { isMobile } = useIsMobile();

  return (
    <div className="flex flex-col items-start my-5 w-full ">
      <h2>Other Work</h2>
      <div className={`flex ${isMobile ? "flex-col" : "flex-row"} gap-5`}>
        <div className="flex flex-col gap-5 flex-1">
          {otherWorks
            .filter((_x, i) => i % 2 === 0)
            .map((x, i) => (
              <WorkCard key={`work-item-${i}`} {...x} />
            ))}
        </div>
        <div className="flex flex-col gap-5 flex-1">
          {otherWorks
            .filter((_x, i) => i % 2 === 1)
            .map((x, i) => (
              <WorkCard key={`work-item-${i}`} {...x} />
            ))}
        </div>
      </div>
    </div>
  );
}
