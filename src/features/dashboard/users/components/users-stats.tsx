import { Card, CardContent } from "@/components/ui/card";
import {
  ShieldCheck,
  UserCheck,
  UserX,
  UsersRound,
} from "lucide-react";
import type { getUsersStats } from "../services/actions";

type UsersStatsProps = {
  stats: Awaited<ReturnType<typeof getUsersStats>>;
};

const UsersStats = ({ stats }: UsersStatsProps) => {
  const cards = [
    { title: "Total Users", value: stats.totalUsers, icon: UsersRound },
    { title: "Active Users", value: stats.activeUsers, icon: UserCheck },
    { title: "Banned Users", value: stats.bannedUsers, icon: UserX },
    { title: "Administrators", value: stats.adminUsers, icon: ShieldCheck },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((item) => {
        const Icon = item.icon;
        return (
          <Card key={item.title} className="shadow-card">
            <CardContent className="flex items-center justify-between gap-4 p-5">
              <div>
                <p className="text-sm text-muted-foreground">{item.title}</p>
                <p className="mt-2 text-2xl font-bold">
                  {item.value.toLocaleString("en-US")}
                </p>
              </div>
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="size-5" />
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};

export default UsersStats;
