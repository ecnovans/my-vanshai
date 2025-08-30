import * as React from "react"
import { Github, MessageSquare, Plus, Settings, HelpCircle } from "lucide-react"
import Link from "next/link"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import { ThreadList } from "./assistant-ui/thread-list"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface AppSidebarProps extends React.ComponentProps<typeof Sidebar> {
  className?: string;
}

export function AppSidebar({ className, ...props }: AppSidebarProps) {
  return (
    <Sidebar 
      {...props}
      className={cn(
        'fixed inset-y-0 left-0 z-20 w-full border-r md:relative',
        'bg-background/95 backdrop-blur-sm',
        className
      )}
    >
      <SidebarHeader>
        <div className="p-4">
          <Button className="w-full justify-start gap-2 bg-blue-600 hover:bg-blue-700 text-white">
            <Plus className="h-4 w-4" />
            New chat
          </Button>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <ThreadList />
      </SidebarContent>
      
      <SidebarRail />
      <SidebarFooter>
        <div className="p-2 space-y-1">
          <Button variant="ghost" className="w-full justify-start gap-2 text-muted-foreground">
            <MessageSquare className="h-4 w-4" />
            <span>Help & FAQ</span>
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-2 text-muted-foreground">
            <Settings className="h-4 w-4" />
            <span>Settings</span>
          </Button>
          <div className="px-3 py-2 text-xs text-muted-foreground">
            Vansh.ai v1.0.0
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
