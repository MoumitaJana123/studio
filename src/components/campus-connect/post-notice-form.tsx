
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
import { useAnnouncements } from '@/hooks/use-announcements';
import { useEffect } from 'react';
import { ScrollArea } from '../ui/scroll-area';
import { Checkbox } from '../ui/checkbox';

const formSchema = z.object({
  title: z.string().min(10, 'Title must be at least 10 characters long.'),
  content: z.string().min(50, 'Content must be at least 50 characters long.'),
  category: z.enum(['Events', 'Deadlines', 'General', 'Sports', 'Examination']),
  targetAudience: z.string().optional(),
  engineeringBranches: z.array(z.string()).optional(),
  ugBranches: z.array(z.string()).optional(),
  pgBranches: z.array(z.string()).optional(),
});

type FormValues = z.infer<typeof formSchema>;

interface PostNoticeFormProps {
    defaultStudentTarget?: string;
    onPost?: () => void;
    inCard?: boolean;
}

const engineeringBranchesList = [
    { id: 'engineering-cs', label: 'Computer Science Engineering' },
    { id: 'engineering-mechanical', label: 'Mechanical Engineering' },
    { id: 'engineering-electrical', label: 'Electrical Engineering' },
];

const ugBranchesList = [
    { id: 'ug-bsc-cs', label: 'B.Sc. in Computer Science' },
    { id: 'ug-bca', label: 'BCA' },
    { id: 'ug-bsc-physics', label: 'B.Sc. in Physics' },
    { id: 'ug-bsc-math', label: 'B.Sc. in Math' },
    { id: 'ug-bsc-zoology', label: 'B.Sc. in Zoology' },
    { id: 'ug-bsc-botany', label: 'B.Sc. in Botany' },
];

const pgBranchesList = [
    { id: 'pg-msc-cs', label: 'M.Sc. in Computer Science' },
    { id: 'pg-mca', label: 'MCA' },
    { id: 'pg-msc-physics', label: 'M.Sc. in Physics' },
    { id: 'pg-msc-math', label: 'M.Sc. in Math' },
    { id: 'pg-msc-zoology', label: 'M.Sc. in Zoology' },
    { id: 'pg-msc-botany', label: 'M.Sc. in Botany' },
];

export const PostNoticeForm = ({ defaultStudentTarget = 'all', onPost, inCard = true }: PostNoticeFormProps) => {
  const { toast } = useToast();
  const { addAnnouncement } = useAnnouncements();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      content: '',
      category: 'General',
      targetAudience: defaultStudentTarget,
      engineeringBranches: [],
      ugBranches: [],
      pgBranches: [],
    },
  });

  const targetAudienceValue = form.watch('targetAudience');

  useEffect(() => {
    form.setValue('targetAudience', defaultStudentTarget);
  }, [defaultStudentTarget, form]);
  
  useEffect(() => {
      if(targetAudienceValue === 'all-departments') {
        form.setValue('engineeringBranches', engineeringBranchesList.map(b => b.id));
        form.setValue('ugBranches', ugBranchesList.map(b => b.id));
        form.setValue('pgBranches', pgBranchesList.map(b => b.id));
      }
  }, [targetAudienceValue, form])


  const handlePost = (newAnnouncement: Omit<Announcement, 'id' | 'createdAt'> & { targetAudience?: string; engineeringBranches?: string[], ugBranches?: string[], pgBranches?: string[] }) => {
    const { targetAudience, engineeringBranches, ugBranches, pgBranches, ...rest } = newAnnouncement;
    
    let audiences: string[] = [];
    if (targetAudience === 'all-departments') {
      if (engineeringBranches) audiences.push(...engineeringBranches);
      if (ugBranches) audiences.push(...ugBranches);
      if (pgBranches) audiences.push(...pgBranches);
    } else if (targetAudience === 'engineering' && engineeringBranches && engineeringBranches.length > 0) {
        audiences = engineeringBranches;
        if (engineeringBranches.length === engineeringBranchesList.length) {
            audiences.push('engineering');
        }
    } else if (targetAudience === 'ug' && ugBranches && ugBranches.length > 0) {
        audiences = ugBranches;
        if (ugBranches.length === ugBranchesList.length) {
            audiences.push('ug');
        }
    } else if (targetAudience === 'pg' && pgBranches && pgBranches.length > 0) {
        audiences = pgBranches;
        if (pgBranches.length === pgBranchesList.length) {
            audiences.push('pg');
        }
    } else if (targetAudience) {
        audiences.push(targetAudience);
    }

    if (audiences.length === 0) audiences.push('all');

    const uniqueAudiences = [...new Set(audiences)];

    uniqueAudiences.forEach(audience => {
         addAnnouncement({ ...rest, targetAudience: audience });
    })
    
    toast({
      title: "Announcement Posted!",
      description: `Your new notice has been successfully posted to ${uniqueAudiences.join(', ')}.`,
    });

    form.reset({
        title: '',
        content: '',
        category: 'General',
        targetAudience: defaultStudentTarget,
        engineeringBranches: [],
        ugBranches: [],
        pgBranches: [],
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
            name="targetAudience"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Target Audience</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
                    <FormControl>
                    <SelectTrigger>
                        <SelectValue placeholder="Select a student group" />
                    </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                        <SelectItem value="all">All</SelectItem>
                        <SelectItem value="all-departments">All Departments</SelectItem>
                        <SelectItem value="ug">Undergraduate</SelectItem>
                        <SelectItem value="pg">Postgraduate</SelectItem>
                        <SelectItem value="engineering">All Engineering</SelectItem>
                    </SelectContent>
                </Select>
                <FormMessage />
                </FormItem>
            )}
            />

            {(targetAudienceValue === 'engineering' || targetAudienceValue === 'all-departments') && (
                 <FormField
                    control={form.control}
                    name="engineeringBranches"
                    render={() => (
                        <FormItem>
                            <div className="mb-4">
                                <FormLabel className="text-base">Engineering Branches</FormLabel>
                            </div>
                             {engineeringBranchesList.map((item) => (
                                <FormField
                                key={item.id}
                                control={form.control}
                                name="engineeringBranches"
                                render={({ field }) => {
                                    return (
                                    <FormItem
                                        key={item.id}
                                        className="flex flex-row items-start space-x-3 space-y-0"
                                    >
                                        <FormControl>
                                        <Checkbox
                                            checked={field.value?.includes(item.id)}
                                            onCheckedChange={(checked) => {
                                            return checked
                                                ? field.onChange([...(field.value || []), item.id])
                                                : field.onChange(
                                                    field.value?.filter(
                                                        (value) => value !== item.id
                                                    )
                                                    )
                                            }}
                                        />
                                        </FormControl>
                                        <FormLabel className="font-normal">
                                        {item.label}
                                        </FormLabel>
                                    </FormItem>
                                    )
                                }}
                                />
                            ))}
                            <FormMessage />
                        </FormItem>
                    )}
                />
            )}

            {(targetAudienceValue === 'ug' || targetAudienceValue === 'all-departments') && (
                <FormField
                    control={form.control}
                    name="ugBranches"
                    render={() => (
                        <FormItem>
                            <div className="mb-4">
                                <FormLabel className="text-base">Undergraduate Branches</FormLabel>
                            </div>
                            {ugBranchesList.map((item) => (
                                <FormField
                                key={item.id}
                                control={form.control}
                                name="ugBranches"
                                render={({ field }) => {
                                    return (
                                    <FormItem
                                        key={item.id}
                                        className="flex flex-row items-start space-x-3 space-y-0"
                                    >
                                        <FormControl>
                                        <Checkbox
                                            checked={field.value?.includes(item.id)}
                                            onCheckedChange={(checked) => {
                                            return checked
                                                ? field.onChange([...(field.value || []), item.id])
                                                : field.onChange(
                                                    field.value?.filter(
                                                        (value) => value !== item.id
                                                    )
                                                    )
                                            }}
                                        />
                                        </FormControl>
                                        <FormLabel className="font-normal">
                                        {item.label}
                                        </FormLabel>
                                    </FormItem>
                                    )
                                }}
                                />
                            ))}
                            <FormMessage />
                        </FormItem>
                    )}
                />
            )}

            {(targetAudienceValue === 'pg' || targetAudienceValue === 'all-departments') && (
                <FormField
                    control={form.control}
                    name="pgBranches"
                    render={() => (
                        <FormItem>
                            <div className="mb-4">
                                <FormLabel className="text-base">Postgraduate Branches</FormLabel>
                            </div>
                            {pgBranchesList.map((item) => (
                                <FormField
                                key={item.id}
                                control={form.control}
                                name="pgBranches"
                                render={({ field }) => {
                                    return (
                                    <FormItem
                                        key={item.id}
                                        className="flex flex-row items-start space-x-3 space-y-0"
                                    >
                                        <FormControl>
                                        <Checkbox
                                            checked={field.value?.includes(item.id)}
                                            onCheckedChange={(checked) => {
                                            return checked
                                                ? field.onChange([...(field.value || []), item.id])
                                                : field.onChange(
                                                    field.value?.filter(
                                                        (value) => value !== item.id
                                                    )
                                                    )
                                            }}
                                        />
                                        </FormControl>
                                        <FormLabel className="font-normal">
                                        {item.label}
                                        </FormLabel>
                                    </FormItem>
                                    )
                                }}
                                />
                            ))}
                            <FormMessage />
                        </FormItem>
                    )}
                />
            )}
            
            <div className="flex justify-end gap-2">
                <Button type="submit">Post Announcement</Button>
            </div>
        </form>
    </Form>
  );

  const Container = inCard ? 'div' : ScrollArea;
  const props = inCard ? {} : { className: "h-full pr-6" };

  return <Container {...props}>{FormContent}</Container>;
};
