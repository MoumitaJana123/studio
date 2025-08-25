
'use client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import type { Announcement } from '@/lib/types';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { Card, CardContent } from '../ui/card';
import { useAnnouncements } from '@/hooks/use-announcements';

const formSchema = z.object({
  title: z.string().min(10, 'Title must be at least 10 characters long.'),
  content: z.string().min(50, 'Content must be at least 50 characters long.'),
  category: z.enum(['Events', 'Deadlines', 'General', 'Sports', 'Examination']),
  targetAudience: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

interface PostNoticeFormProps {
    targetAudience?: string;
    onFormSubmit?: () => void;
    showCancelButton?: boolean;
}

export const PostNoticeForm = ({ targetAudience, onFormSubmit, showCancelButton = true }: PostNoticeFormProps) => {
  const { toast } = useToast();
  const router = useRouter();
  const { addAnnouncement } = useAnnouncements();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      content: '',
      category: 'General',
      targetAudience: targetAudience || '',
    },
  });

  const onPost = (newAnnouncement: Omit<Announcement, 'id' | 'createdAt'>) => {
    addAnnouncement(newAnnouncement);
    
    toast({
      title: "Announcement Posted!",
      description: "Your new notice has been successfully posted.",
    });

    form.reset();

    if (onFormSubmit) {
      onFormSubmit();
    } else {
      router.push('/');
    }
  };

  const onSubmit = (values: FormValues) => {
    onPost({
      ...values,
      author: {
        name: 'Campus User',
        avatarUrl: 'https://placehold.co/40x40.png',
      },
      read: false,
    });
  };

  return (
    <Card>
        <CardContent className="p-6">
            <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Title</FormLabel>
                    <FormControl>
                        <Input placeholder="e.g., Annual Tech Fest Announced" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="content"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Content</FormLabel>
                    <FormControl>
                        <Textarea placeholder="Provide all the details about the announcement..." rows={8} {...field} />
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
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                        <SelectTrigger>
                            <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                        <SelectItem value="General">General</SelectItem>
                        <SelectItem value="Events">Events</SelectItem>
                        <SelectItem value="Deadlines">Deadlines</SelectItem>
                        <SelectItem value="Sports">Sports</SelectItem>
                        <SelectItem value="Examination">Examination</SelectItem>
                        </SelectContent>
                    </Select>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <div className="flex justify-end gap-2">
                    {showCancelButton && <Button type="button" variant="outline" onClick={() => onFormSubmit ? onFormSubmit() : router.back()}>Cancel</Button>}
                    <Button type="submit">Post Announcement</Button>
                </div>
            </form>
            </Form>
        </CardContent>
    </Card>
  );
};
