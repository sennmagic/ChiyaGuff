"use client";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Heart, Laugh, Flame, Share2, Mic, MicOff, Video, VideoOff, Menu, X } from "lucide-react";
import { VoiceIndicator } from "@/components/room/voice-indicator";
import { Sheet, SheetContent, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useSidebar } from "@/components/providers/sidebar-provider";

export default function RoomPage({ params }: { params: { roomId: string } }) {
	const [vcCount, setVcCount] = useState<number>(5);
	const [inVc, setInVc] = useState<boolean>(false);
	const [videoOn, setVideoOn] = useState<boolean>(true);
	const { isOpen, toggle } = useSidebar();

	const vcPeople = Array.from({ length: vcCount }).map((_, i) => ({ id: `vc-${i + 1}`, name: `VC${i + 1}` }));
	const viewers = Array.from({ length: 18 }).map((_, i) => ({ id: `vw-${i + 1}`, name: `User${i + 1}` }));

	function joinVc() {
		setInVc(true);
		setVcCount((c) => c + 1);
	}

	function leaveVc() {
		setInVc(false);
		setVcCount((c) => Math.max(0, c - 1));
            setVideoOn(true);
	}

	return (
		<div className="space-y-4">
			<div className="flex items-center gap-2">
				<Button variant="ghost" size="icon" onClick={toggle} className="lg:hidden">
					{isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
				</Button>
				<Button variant="ghost" size="sm" onClick={toggle} className="hidden lg:flex">
					{isOpen ? <><X className="mr-1 h-4 w-4" /> Hide sidebar</> : <><Menu className="mr-1 h-4 w-4" /> Show sidebar</>}
				</Button>
			</div>
			<div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
			<div className="lg:col-span-2 space-y-3">
				<div className="aspect-video w-full rounded-lg bg-muted" />
				{inVc ? (
					<div className="flex items-center gap-2">
						<Button variant={videoOn ? "default" : "outline"} size="sm" onClick={() => setVideoOn((v) => !v)}>
							{videoOn ? <Video className="mr-1 h-4 w-4" /> : <VideoOff className="mr-1 h-4 w-4" />}
							{videoOn ? "Video on" : "Video off"}
						</Button>
					</div>
				) : null}
				<div className="flex items-center justify-between">
					<div className="space-y-1">
						<h1 className="text-xl font-semibold">Live Room #{params.roomId}</h1>
						<div className="flex items-center gap-2 text-sm text-muted-foreground">
							<Badge>Live Guff</Badge>
							<span>53 watching</span>
							<VoiceIndicator count={vcCount} />
						</div>
					</div>
					<div className="flex items-center gap-2">
						<Button variant="secondary" size="sm"><Share2 className="mr-1 h-4 w-4" /> Share</Button>
						<Button size="sm">Follow</Button>
						{inVc ? (
							<Button variant="destructive" size="sm" onClick={leaveVc}><MicOff className="mr-1 h-4 w-4" /> Leave VC</Button>
						) : (
							<Sheet>
								<SheetTrigger asChild>
									<Button size="sm"><Mic className="mr-1 h-4 w-4" /> Join VC</Button>
								</SheetTrigger>
								<SheetContent side="right" className="w-full sm:max-w-sm">
									<SheetHeader>
										<SheetTitle>Join voice chat</SheetTitle>
									</SheetHeader>
									<div className="py-4 text-sm text-muted-foreground">
										Microphone and speakers will be used. You can change devices later.
									</div>
									<SheetFooter>
										<Button className="w-full" onClick={joinVc}>Join now</Button>
									</SheetFooter>
								</SheetContent>
							</Sheet>
						)}
					</div>
				</div>
				<Separator />
				<div className="flex items-center gap-2">
					<Button variant="outline" size="sm"><Heart className="mr-1 h-4 w-4" /> React</Button>
					<Button variant="outline" size="sm"><Laugh className="mr-1 h-4 w-4" /> LOL</Button>
					<Button variant="outline" size="sm"><Flame className="mr-1 h-4 w-4" /> Hype</Button>
				</div>
			</div>
				<div className="space-y-3">
					<h2 className="text-sm font-medium">Chat</h2>
					<ScrollArea className="h-[360px] rounded-md border p-3">
					{Array.from({ length: 18 }).map((_, i) => (
						<div key={i} className="mb-3 flex items-start gap-2 text-sm">
							<Avatar className="h-7 w-7"><AvatarFallback>U{i}</AvatarFallback></Avatar>
							<div>
								<div className="font-medium">User{i}</div>
								<div className="text-muted-foreground">This is a chat message {i + 1}…</div>
							</div>
						</div>
					))}
				</ScrollArea>
				<div className="flex gap-2">
					<input className="flex-1 rounded-md border bg-background px-3 py-2 text-sm outline-none" placeholder="Say something…" />
					<Button>Send</Button>
				</div>

					<Card>
						<CardHeader className="pb-2">
							<CardTitle className="text-sm">People</CardTitle>
						</CardHeader>
						<CardContent>
							<Tabs defaultValue="vc" className="w-full">
								<TabsList className="mb-3">
									<TabsTrigger value="vc">In VC ({vcPeople.length})</TabsTrigger>
									<TabsTrigger value="watching">Watching ({viewers.length})</TabsTrigger>
								</TabsList>
								<TabsContent value="vc" className="mt-0">
									<div className="flex flex-wrap gap-2">
										<TooltipProvider>
											{vcPeople.map((p) => (
												<Tooltip key={p.id}>
													<TooltipTrigger asChild>
														<Avatar className="h-8 w-8">
															<AvatarFallback>{p.name.slice(0,2)}</AvatarFallback>
														</Avatar>
													</TooltipTrigger>
													<TooltipContent>{p.name}</TooltipContent>
												</Tooltip>
											))}
										</TooltipProvider>
									</div>
								</TabsContent>
								<TabsContent value="watching" className="mt-0">
									<div className="flex flex-wrap gap-2">
										<TooltipProvider>
											{viewers.map((p) => (
												<Tooltip key={p.id}>
													<TooltipTrigger asChild>
														<Avatar className="h-8 w-8">
															<AvatarFallback>{p.name.slice(0,2)}</AvatarFallback>
														</Avatar>
													</TooltipTrigger>
													<TooltipContent>{p.name}</TooltipContent>
												</Tooltip>
											))}
										</TooltipProvider>
									</div>
								</TabsContent>
							</Tabs>
						</CardContent>
					</Card>
			</div>
			</div>
	</div>
	);
}


