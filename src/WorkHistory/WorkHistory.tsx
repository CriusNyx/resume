import type { PropsWithChildren } from "react";
import TommysBulletPoints from "../data/TommysBulletPoints";
import WOFBulletPoints from "../data/WOFBulletPoints";
import { PlayVideoOnEnter } from "../common/PlayVideoOnEnter";
import React from "react";
import carAnimation from "../assets/Carwash.webm";
import boardsAnimation from "../assets/Boards.webm";
import useIsMobile from "../util/useIsMobile";
import "./WorkHistory.css";

interface BadgeProps extends PropsWithChildren {
  color?: string;
}

function Badge(props: BadgeProps) {
  return (
    <div
      className="p-2 px-4 bg-rose-800 rounded-full font-medium text-white"
      style={{ backgroundColor: props.color }}
    >
      <p className="text-shadow-md/30">{props.children}</p>
    </div>
  );
}

interface BulletItemProps {
  items: string[];
}

export function BulletList(props: BulletItemProps) {
  return (
    <div className="mt-5 ml-4">
      {props.items.map((bullet, i) => (
        <Bullet key={`bullet-${i}`} text={bullet} />
      ))}
    </div>
  );
}

interface BulletProps {
  text: string;
}

export function Bullet(props: BulletProps) {
  const { text } = props;
  const indented = text.startsWith("  ");
  const label = text.trimStart();
  return <li className={`${indented ? "ml-5" : ""}`}>{label}</li>;
}

const tommysTools = [
  { name: "React Native", color: "#2d79c7" },
  { name: "JavaScript", color: "#cc9020" },
  { name: "TypeScript", color: "#2d79c7" },
  { name: "Kotlin", color: "#cc6f06" },
  { name: "Swift", color: "#b23e2c" },
] satisfies Tools[];

const wofTools = [
  { name: "React", color: "#2d79c7" },
  { name: "JavaScript", color: "#cc9020" },
  { name: "TypeScript", color: "#2d79c7" },
  { name: "C#", color: "#611e73" },
  { name: "Xamarin", color: "#2d79c7" },
  { name: "ASP.NET", color: "#5c2d91" },
] satisfies Tools[];

export function WorkHistory() {
  return (
    <div className="flex flex-col gap-10">
      <Work
        companyName="Tommy's Express"
        jobName="App Developer"
        tools={tommysTools}
        bullets={TommysBulletPoints}
        GraphicComponent={() => (
          <PlayVideoOnEnter
            src={carAnimation}
            blenderBadgeText={"I created this in Blender."}
          />
        )}
      >
        <h3>Feature Development</h3>
        <p>
          Followed Jira tickets start to finish, refined user stories,
          identified technical obstacles, implemented features, reviewed
          colleagues code and responded to colleague feedback.
        </p>
        <p>
          This enabled other departments to accomplish goals, gather mobile app
          data, and created targeted marketing.
        </p>
        <h3>Deployment</h3>
        <p>
          Created and maintained automated deployment scripts, submitted apps
          for app store review, negotiated and followed up on app store review
          feedback. Reviewed metrics to ensure app stability, functionality and
          feature integrity. Made hotfixes and created post mortems for issues
          when needed.
        </p>
        <p>
          This allowed features to be created and made available to customers,
          advancing company strategy.
        </p>
        <h3>Platform Maintenance</h3>
        <p>
          Upgraded Tommy Express app from 2.0 to 3.0, removing years of
          technical debt, and creating a platform that made future development
          possible.
        </p>
        <p>
          This upgrade resolved issues with long deprecated dependencies, and
          unblocked numerous feature requests.
        </p>
      </Work>
      <Work
        companyName="World of Floors"
        jobName="Full Stack Developer"
        tools={wofTools}
        bullets={WOFBulletPoints}
        GraphicComponent={() => (
          <PlayVideoOnEnter
            src={boardsAnimation}
            blenderBadgeText={"I also created this in Blender."}
          />
        )}
      >
        <h3>Backend Development</h3>
        <p>
          Designed database and created API endpoints, designed and implemented
          security model to protect data integrity. Provisioned and deployed
          cloud infrastructure to host backend. Created documentation for myself
          and future developers.
        </p>
        <p>
          This backend allowed frontend applications to accomplish tasks and
          communicate with each other. It also allowed automated systems to
          perform follow up tasks automatically.
        </p>
        <h3>Frontend Development</h3>
        <p>
          Created Floorplanner app, which allowed sales associates to create
          technical drawings, generate material and cost estimates, and generate
          and present quotes to customers. Created Dashboard app, which allowed
          installation team to schedule jobs, allowed warehouse team to manage
          inventory and create material pick sheets, allowed management team to
          follow up on jobs and conduct customer satisfaction surveys, and to
          create material order sheets.
        </p>
        <h3>User Experience and Project Management</h3>
        <p>
          Created Floorplanner app prototype and iterated on prototype based on
          stakeholder feedback to create a production ready application.
          Negotiated on feature requests to find solutions that satisfied
          business goals within technical constraints. Performed and analyzed
          user tests to evaluate the effectiveness of applications at
          accomplishing business tasks.
        </p>
        <p>
          This made it possible to create these applications, and ensure that
          they actually addressed the problems they were created to solve.
        </p>
      </Work>
    </div>
  );
}

interface Tools {
  name: string;
  color?: string;
}

interface WorkProps extends PropsWithChildren {
  companyName: string;
  jobName: string;
  tools: Tools[];
  bullets: string;
  GraphicComponent?: React.ComponentType<object>;
}

function Work(props: WorkProps) {
  const { isMobile } = useIsMobile();

  return (
    <div
      className={`flex ${
        isMobile ? "flex-col" : "flex-row"
      } justify-between text-left`}
    >
      <div className="flex flex-1 flex-col">
        <h2>{props.companyName}</h2>
        <h2 className="pb-5">&emsp;{props.jobName}</h2>
        <div className="flex flex-row gap-2 flex-wrap">
          {props.tools.map((tool, i) => (
            <Badge key={i} color={tool.color}>
              {tool.name}
            </Badge>
          ))}
        </div>
        {isMobile && (
          <div className="flex flex-1 flex-col justify-center">
            {props.GraphicComponent && <props.GraphicComponent />}
          </div>
        )}
        <div className="work-body">{props.children}</div>
      </div>
      {!isMobile && (
        <div className="flex flex-1 flex-col justify-center">
          {props.GraphicComponent && <props.GraphicComponent />}
        </div>
      )}
    </div>
  );
}
