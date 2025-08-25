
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
import { Card, CardContent } from '../ui/card';
import { useAnnouncements } from '@/hooks/use-announcements';
import { useEffect } from 'react';
import { ScrollArea } from '../ui/scroll-area';

const formSchema = z.object({
  title: z.string().min(10, 'Title must be at least 10 characters long.'),
  content: z.string().min(50, 'Content must be at least 50 characters long.'),
  category: z.enum(['Events', 'Deadlines', 'General', 'Sports', 'Examination']),
  targetStudent: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

interface PostNoticeFormProps {
    defaultStudentTarget?: string;
    onPost?: () => void;
    inCard?: boolean;
}

export const PostNoticeForm = ({ defaultStudentTarget = 'all', onPost, inCard = true }: PostNoticeFormProps) => {
  const { toast } = useToast();
  const { addAnnouncement } = useAnnouncements();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      content: '',
      category: 'General',
      targetStudent: defaultStudentTarget,
    },
  });

  useEffect(() => {
    form.setValue('targetStudent', defaultStudentTarget);
  }, [defaultStudentTarget, form]);


  const handlePost = (newAnnouncement: Omit<Announcement, 'id' | 'createdAt' | 'targetAudience'> & { targetStudent?: string }) => {
    const { targetStudent, ...rest } = newAnnouncement;
    addAnnouncement({ ...rest, targetAudience: targetStudent });
    
    toast({
      title: "Announcement Posted!",
      description: "Your new notice has been successfully posted.",
    });

    form.reset({
        title: '',
        content: '',
        category: 'General',
        targetStudent: defaultStudentTarget
    });
    onPost?.();
  };

  const onSubmit = (values: FormValues) => {
    handlePost({
      ...values,
      author: {
        name: 'Admin',
        avatarUrl: 'https://placehold.co/40x40.png',
      },
      read: false,
    });
  };

  const FormContent = (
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
                <FormField
            control={form.control}
            name="targetStudent"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Target Student</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
                    <FormControl>
                    <SelectTrigger>
                        <SelectValue placeholder="Select a student group" />
                    </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                        <SelectItem value="all">All</SelectItem>
                        <SelectItem value="ug">Undergraduate</SelectItem>
                        <SelectItem value="pg">Postgraduate</SelectItem>
                        <SelectItem value="engineering">All Engineering</SelectItem>
                        <SelectItem value="engineering-cs">Computer Science</SelectItem>
                        <SelectItem value="engineering-mechanical">Mechanical</SelectItem>
                        <SelectItem value="engineering-electronics">Electronics</SelectItem>
                    </SelectContent>
                </Select>
                <FormMessage />
                </FormItem>
            )}
            />
            <div className="flex justify-end gap-2">
                <Button type="submit">Post Announcement</Button>
            </div>
        </form>
    </Form>
  );

  if (inCard) {
    return (
        <Card>
            <CardContent className="p-6">
                {FormContent}
            </CardContent>
        </Card>
    )
  }

  return <ScrollArea className="h-full pr-4">{FormContent}</ScrollArea>;
};
