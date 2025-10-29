"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

const schema = z.object({
  title: z.string().min(3, "Title is required"),
  category: z.string().min(1, "Choose a category"),
  audience: z.enum(["everyone", "followers", "following"]),
  maxParticipants: z
    .number({ invalid_type_error: "Enter a number" })
    .int()
    .min(2)
    .max(1000),
  enableVoice: z.boolean().default(true),
  enableVideo: z.boolean().default(true),
});

type FormValues = z.infer<typeof schema>;

const categories = [
  "Gaming",
  "TV & Movies",
  "Music",
  "Sports",
  "IRL",
  "Tech",
  "Education",
];

export default function GoLivePage() {
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: "",
      category: "",
      audience: "everyone",
      maxParticipants: 50,
      enableVoice: true,
      enableVideo: true,
    },
  });

  function onSubmit(values: FormValues) {
    // Replace with Server Action/API call later
    console.log("go-live config", values);
    alert("Saved Go Live config (mock). Ready to start stream.");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Go Live</h1>
        <p className="text-sm text-muted-foreground">Configure your room before going live.</p>
      </div>
      <Separator />
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Title</FormLabel>
                  <FormControl>
                    <Input placeholder="Give your live a title" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category</FormLabel>
                  <FormControl>
                    <select
                      className="h-9 w-full rounded-md border bg-background px-3 text-sm"
                      value={field.value}
                      onChange={(e) => field.onChange(e.target.value)}
                    >
                      <option value="" disabled>
                        Select a category
                      </option>
                      {categories.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="audience"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Who can join</FormLabel>
                  <FormControl>
                    <select
                      className="h-9 w-full rounded-md border bg-background px-3 text-sm"
                      value={field.value}
                      onChange={(e) => field.onChange(e.target.value as FormValues["audience"])}
                    >
                      <option value="everyone">Everyone</option>
                      <option value="followers">Followers only</option>
                      <option value="following">People I follow</option>
                    </select>
                  </FormControl>
                  <FormDescription>Control room visibility and access.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="maxParticipants"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Max participants</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      min={2}
                      max={1000}
                      step={1}
                      value={Number.isNaN(field.value as unknown as number) ? 0 : field.value}
                      onChange={(e) => field.onChange(Number(e.target.value))}
                    />
                  </FormControl>
                  <FormDescription>Limit how many can join your room.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="space-y-6">
            <div className="space-y-4 rounded-lg border p-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Enable voice</Label>
                  <p className="text-xs text-muted-foreground">Allow participants to join voice chat.</p>
                </div>
                <FormField
                  control={form.control}
                  name="enableVoice"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Switch checked={field.value} onCheckedChange={field.onChange} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Enable video</Label>
                  <p className="text-xs text-muted-foreground">Allow participants to share camera.</p>
                </div>
                <FormField
                  control={form.control}
                  name="enableVideo"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Switch checked={field.value} onCheckedChange={field.onChange} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <div className="flex gap-2">
              <Button type="submit" className="flex-1">Save & Continue</Button>
              <Button type="button" variant="outline" className="flex-1" onClick={form.handleSubmit(onSubmit)}>Go Live Now</Button>
            </div>
          </div>
        </form>
      </Form>
    </div>
  );
}


