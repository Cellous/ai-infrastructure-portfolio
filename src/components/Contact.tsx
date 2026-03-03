
"use client";

import { useState, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Mail, Send, CheckCircle2, Linkedin, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  subject: z.string().min(5, "Subject must be at least 5 characters."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();
  const sectionRef = useRef<HTMLDivElement>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    // Simulate API call to Firestore/Server Action
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      console.log("Form values stored:", values);
      setIsSuccess(true);
      toast({
        title: "Message Sent!",
        description: "Thank you for reaching out. I'll get back to you soon.",
      });
      form.reset();
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Submission Failed",
        description: "An error occurred. Please try again later.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("active");
        });
      },
      { threshold: 0.1 }
    );
    const reveals = sectionRef.current?.querySelectorAll(".reveal-on-scroll");
    reveals?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="contact" ref={sectionRef} className="py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="reveal-on-scroll">
            <h2 className="text-primary font-headline tracking-wider text-sm uppercase mb-4">Get In Touch</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight">Let's build something <span className="text-accent">extraordinary</span> together.</h3>
            
            <p className="text-lg text-muted-foreground mb-12 max-w-lg leading-relaxed">
              Have a project in mind or just want to chat about AI systems? My inbox is always open. Whether it's a specific technical inquiry or a visionary partnership idea, I'm eager to connect.
            </p>

            <div className="space-y-8">
              <div className="flex items-center group">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mr-6 group-hover:bg-primary group-hover:text-white transition-all">
                  <Mail className="h-6 w-6 text-primary group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h4 className="text-sm font-headline text-muted-foreground uppercase tracking-widest">Email</h4>
                  <p className="text-lg font-bold">marcellous.systems@engineer.com</p>
                </div>
              </div>
              
              <div className="pt-8 flex items-center space-x-6">
                <a href="#" className="h-12 w-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-all group">
                  <Linkedin className="h-5 w-5 group-hover:scale-110 transition-transform" />
                </a>
                <a href="#" className="h-12 w-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-accent hover:border-accent transition-all group">
                  <Github className="h-5 w-5 group-hover:scale-110 transition-transform" />
                </a>
              </div>
            </div>
          </div>

          <div className="reveal-on-scroll" style={{ transitionDelay: '200ms' }}>
            {isSuccess ? (
              <div className="h-full flex flex-col items-center justify-center p-12 bg-secondary/20 rounded-2xl border border-primary/20 text-center animate-in zoom-in duration-500">
                <CheckCircle2 className="h-20 w-20 text-primary mb-6" />
                <h4 className="text-3xl font-bold mb-4 font-headline">Message Delivered!</h4>
                <p className="text-muted-foreground text-lg mb-8">
                  Your inquiry has been successfully transmitted. I'll review it and get back to you within 24-48 hours.
                </p>
                <Button variant="outline" onClick={() => setIsSuccess(false)}>Send Another Message</Button>
              </div>
            ) : (
              <div className="p-8 md:p-10 bg-secondary/20 rounded-2xl border border-white/5">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm font-headline uppercase tracking-widest">Name</FormLabel>
                            <FormControl>
                              <Input placeholder="John Doe" className="bg-background/50 h-12" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm font-headline uppercase tracking-widest">Email Address</FormLabel>
                            <FormControl>
                              <Input placeholder="john@example.com" className="bg-background/50 h-12" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={form.control}
                      name="subject"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-headline uppercase tracking-widest">Subject</FormLabel>
                          <FormControl>
                            <Input placeholder="Project Inquiry" className="bg-background/50 h-12" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-headline uppercase tracking-widest">Message</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Tell me about your project or vision..." 
                              className="bg-background/50 min-h-[150px] resize-none" 
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" className="w-full h-14 text-lg font-bold group" disabled={isSubmitting}>
                      {isSubmitting ? (
                        <span className="flex items-center"><div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" /> Sending...</span>
                      ) : (
                        <span className="flex items-center">Send Message <Send className="ml-2 h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /></span>
                      )}
                    </Button>
                  </form>
                </Form>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
