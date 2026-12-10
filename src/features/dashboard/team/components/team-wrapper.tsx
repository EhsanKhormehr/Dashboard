import TeamCard from "./team-card";
import type { TeamGetPayload } from "../../../../../generated/prisma/models";

type TeamWrapperProps = {
  members: TeamGetPayload<{}>[];
};

export default function TeamWrapper({
  members,
}: TeamWrapperProps) {
  return (
    <>
      {members.map((member) => (
        <TeamCard
          key={member.id}
          firstName={member.firstName}
          lastName={member.lastName}
          position={member.position}
          email={member.email}
          imageUrl={member.imageUrl}
        />
      ))}

      {members.length === 0 && (
        <p className="col-span-full text-center text-muted-foreground py-6">
          No team members found.
        </p>
      )}
    </>
  );
}