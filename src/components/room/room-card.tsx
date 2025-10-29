import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export type RoomCardData = {
	id: string;
	title: string;
	hostName: string;
	hostAvatar?: string;
	thumbnail?: string;
	concurrent: number;
	topic?: string;
	vcCount?: number;
};

export function RoomCard({ room }: { room: RoomCardData }) {
	return (
		<Link href={`/rooms/${room.id}`}>
			<Card className="overflow-hidden transition hover:shadow-md">
				<CardHeader className="p-0">
					<div className="relative aspect-video w-full bg-muted">
						<Image
							src={room.thumbnail || `https://picsum.photos/seed/${encodeURIComponent(room.id)}/640/360`}
							alt={room.title}
							fill
							sizes="(max-width: 768px) 100vw, 33vw"
							className="object-cover"
							priority={false}
						/>
						<div className="absolute left-2 top-2 flex items-center gap-2">
							<Badge variant="default">Live Guff</Badge>
							<Badge variant="secondary">{room.concurrent} watching</Badge>
							{typeof room.vcCount === "number" ? (
								<Badge variant="secondary">VC {room.vcCount}</Badge>
							) : null}
						</div>
					</div>
				</CardHeader>
				<CardContent className="flex items-start gap-3 p-3">
					<Avatar>
						<AvatarImage src={room.hostAvatar} />
						<AvatarFallback>{room.hostName.slice(0, 2).toUpperCase()}</AvatarFallback>
					</Avatar>
					<div className="min-w-0">
						<div className="truncate text-sm font-medium leading-tight">{room.title}</div>
						<div className="truncate text-xs text-muted-foreground">{room.hostName}</div>
						{room.topic ? (
							<div className="mt-1 truncate text-xs text-muted-foreground">{room.topic}</div>
						) : null}
					</div>
				</CardContent>
			</Card>
		</Link>
	);
}


