import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import { Send, Image as ImageIcon, Mic, Loader2, Brain, Upload } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
  imageUrl?: string;
}

export default function AIChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        toast({
          title: "Image uploaded",
          description: "Your image is ready to be analyzed",
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const sendMessage = async () => {
    if (!input.trim() && !selectedImage) return;

    const userMessage: Message = {
      role: "user",
      content: input || "Please analyze this image for psychological insights.",
      imageUrl: selectedImage || undefined,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      let response;

      if (selectedImage) {
        const res = await fetch("/api/chat/analyze-image", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            imageUrl: selectedImage,
            message: input || "Please analyze this image for psychological and emotional insights.",
          }),
        });

        if (!res.ok) {
          const error = await res.json();
          throw new Error(error.error || "Failed to analyze image");
        }

        const data = await res.json();
        response = data.response;
        setSelectedImage(null);
      } else {
        const conversationMessages = messages.map((msg) => ({
          role: msg.role,
          content: msg.content,
        }));

        conversationMessages.push({
          role: "user",
          content: input,
        });

        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: conversationMessages }),
        });

        if (!res.ok) {
          const error = await res.json();
          throw new Error(error.error || "Failed to get response");
        }

        const data = await res.json();
        response = data.response;
      }

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: response },
      ]);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to send message. Please check if OpenAI API key is configured.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <section id="ai-chat" className="min-h-screen py-20 bg-gradient-to-br from-background via-muted/20 to-background">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 backdrop-blur-sm mb-4">
            <Brain className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-accent">AI-Powered Psychological Analysis</span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">
            <span className="gradient-text">Emotional Intelligence</span> AI Assistant
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Advanced AI trained on psychological and medical research. Analyze emotions through text, images, and voice.
          </p>
          <p className="text-sm text-muted-foreground mt-2 italic">
            Note: This is an AI tool for preliminary insights, not a replacement for professional medical diagnosis.
          </p>
        </div>

        <Card className="p-6 backdrop-blur-sm bg-card/95 border-primary/20">
          <ScrollArea className="h-[500px] pr-4 mb-4" ref={scrollAreaRef}>
            {messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <Brain className="w-16 h-16 text-primary/30 mb-4" />
                <h3 className="text-xl font-semibold mb-2">Start Your Analysis</h3>
                <p className="text-muted-foreground max-w-md">
                  Share your thoughts, upload an image, or describe how you're feeling. 
                  I'll provide insights based on psychological and medical research.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-lg p-4 ${
                        message.role === "user"
                          ? "bg-primary text-primary-foreground"
                          : "bg-accent/10 text-foreground"
                      }`}
                    >
                      {message.imageUrl && (
                        <img
                          src={message.imageUrl}
                          alt="Uploaded"
                          className="max-w-full rounded-lg mb-2 max-h-64 object-contain"
                        />
                      )}
                      <p className="whitespace-pre-wrap">{message.content}</p>
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-accent/10 rounded-lg p-4">
                      <Loader2 className="w-6 h-6 animate-spin text-primary" />
                    </div>
                  </div>
                )}
              </div>
            )}
          </ScrollArea>

          {selectedImage && (
            <div className="mb-4 relative inline-block">
              <img
                src={selectedImage}
                alt="Selected"
                className="max-h-32 rounded-lg border border-primary/30"
              />
              <Button
                size="sm"
                variant="destructive"
                className="absolute -top-2 -right-2 h-6 w-6 rounded-full p-0"
                onClick={() => setSelectedImage(null)}
              >
                ×
              </Button>
            </div>
          )}

          <div className="flex gap-2">
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImageUpload}
              accept="image/*"
              className="hidden"
            />
            
            <Button
              variant="outline"
              size="icon"
              onClick={() => fileInputRef.current?.click()}
              disabled={isLoading}
              title="Upload image for analysis"
            >
              <ImageIcon className="w-4 h-4" />
            </Button>

            <Button
              variant="outline"
              size="icon"
              disabled={true}
              title="Voice analysis - Coming soon"
            >
              <Mic className="w-4 h-4" />
            </Button>

            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Describe your feelings, thoughts, or ask for psychological insights..."
              className="flex-1 min-h-[60px] max-h-[120px]"
              disabled={isLoading}
            />

            <Button
              onClick={sendMessage}
              disabled={isLoading || (!input.trim() && !selectedImage)}
              className="h-[60px] px-6"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Send
                </>
              )}
            </Button>
          </div>

          <p className="text-xs text-muted-foreground mt-4 text-center">
            All conversations are confidential. Press Enter to send, Shift+Enter for new line.
          </p>
        </Card>

        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <Card className="p-6 text-center hover-elevate transition-all">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <ImageIcon className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">Image Analysis</h3>
            <p className="text-sm text-muted-foreground">
              Upload photos for facial expression and body language analysis
            </p>
          </Card>

          <Card className="p-6 text-center hover-elevate transition-all">
            <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Brain className="w-6 h-6 text-accent" />
            </div>
            <h3 className="font-semibold mb-2">Text Analysis</h3>
            <p className="text-sm text-muted-foreground">
              Share thoughts for emotional pattern and cognitive analysis
            </p>
          </Card>

          <Card className="p-6 text-center hover-elevate transition-all">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mic className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">Voice Analysis</h3>
            <p className="text-sm text-muted-foreground">
              Coming soon: Voice tone and speech pattern analysis
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}
