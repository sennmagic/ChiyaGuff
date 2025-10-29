import { RoomCard, type RoomCardData } from "@/components/room/room-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";

const MOCK_ROOMS: RoomCardData[] = [
	{ id: "1", title: "Stranger Things S4 E2 watch party", hostName: "Sarah", concurrent: 48, vcCount: 7, topic: "TV & Movies" },
	{ id: "2", title: "FC25 Rivals grind", hostName: "Ravi", concurrent: 122, vcCount: 12, topic: "Gaming" },
	{ id: "3", title: "Chill lofi coding night", hostName: "Luna", concurrent: 63, vcCount: 3, topic: "Music" },
];

export default function FypPage() {
	return (
		<div className="space-y-4">
			<div className="flex items-end justify-between gap-4">
				<div>
					<h1 className="text-2xl font-semibold tracking-tight">For You</h1>
					<p className="text-sm text-muted-foreground">Live rooms recommended based on your interests and activity.</p>
				</div>
			</div>
			<Separator />
			<Tabs defaultValue="trending" className="w-full">
				<TabsList>
					<TabsTrigger value="trending">Trending</TabsTrigger>
					<TabsTrigger value="following">Following</TabsTrigger>
					<TabsTrigger value="new">New</TabsTrigger>
				</TabsList>
				<TabsContent value="trending" className="space-y-4">
					<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
						{MOCK_ROOMS.map((room) => (
							<RoomCard key={room.id} room={room} />
						))}
					</div>
				</TabsContent>
				<TabsContent value="following">No followed creators live yet.</TabsContent>
				<TabsContent value="new">Discover new rooms.</TabsContent>
			</Tabs>
		</div>
	);
}


