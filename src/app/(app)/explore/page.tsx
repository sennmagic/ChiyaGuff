import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type Category = {
  id: string;
  name: string;
  emoji: string;
  description: string;
  liveCount?: number;
};

const CATEGORIES: Category[] = [
  { id: "gaming", name: "Gaming", emoji: "🎮", description: "Streams, playthroughs, tournaments", liveCount: 128 },
  { id: "politics", name: "Politics", emoji: "🏛️", description: "Debates, news, hot takes", liveCount: 42 },
  { id: "finding-a-girl", name: "Finding a Girl", emoji: "💞", description: "Dating, advice, relationships", liveCount: 17 },
  { id: "interesting", name: "Interesting Things", emoji: "✨", description: "Cool, curious, and trending", liveCount: 63 },
  { id: "music", name: "Music", emoji: "🎵", description: "Listening parties, sessions, vibes", liveCount: 51 },
  { id: "sports", name: "Sports", emoji: "🏟️", description: "Live matches, commentary, fans", liveCount: 34 },
  { id: "tech", name: "Tech", emoji: "💻", description: "Builds, coding, gadgets", liveCount: 29 },
  { id: "irl", name: "IRL", emoji: "📹", description: "Just chatting and life", liveCount: 75 },
];

export default function ExplorePage() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Explore</h1>
        <p className="text-sm text-muted-foreground">Browse categories to discover new Guffs.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {CATEGORIES.map((cat) => (
          <Link key={cat.id} href={`/fyp?category=${encodeURIComponent(cat.id)}`}>
            <Card className="h-full transition hover:shadow-md">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-base">
                    <span className="mr-2 text-lg">{cat.emoji}</span>
                    {cat.name}
                  </CardTitle>
                  {typeof cat.liveCount === "number" ? (
                    <Badge variant="secondary" className="tabular-nums">{cat.liveCount} Live</Badge>
                  ) : null}
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{cat.description}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}


