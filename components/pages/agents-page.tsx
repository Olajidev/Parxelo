"use client"

import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import Image from "next/image"

export function AgentsPage() {
  return (
    <div className="p-6 h-full">
      {/* Page Header with Table */}
      <div className="bg-white rounded-lg border border-border shadow-sm overflow-hidden h-full flex flex-col">
        {/* Table Header */}
        <div className="grid grid-cols-4 gap-4 p-6 border-b border-border bg-white">
          <div className="text-sm font-semibold text-foreground">NAME & NUMBER</div>
          <div className="text-sm font-semibold text-foreground">VEHICLE DETAILS</div>
          <div className="text-sm font-semibold text-foreground">DELIVERIES</div>
          <div className="text-sm font-semibold text-foreground">STATUS</div>
        </div>

        {/* Empty State */}
        <div className="flex-1 flex flex-col items-center justify-center py-12">
          {/* Delivery Agent Illustration */}
          <div className="mb-8">
            <Image src="/delivery-agent.png" alt="Delivery Agent" width={200} height={200} priority />
          </div>

          {/* Message */}
          <h3 className="text-xl font-semibold text-foreground mb-3">No Agents Added</h3>
          <p className="text-center text-muted-foreground max-w-2xl mb-8 leading-relaxed">
            Looks like you haven't added any agent to your fleet yet. Once you add them, you'll be able to monitor
            activity and assign deliveries with ease.
          </p>

          {/* Add Agent Button */}
          <Button className="bg-blue-900 hover:bg-blue-800 text-white px-6 py-2 rounded-md flex items-center gap-2">
            <Plus size={18} />
            Add Agent
          </Button>
        </div>
      </div>
    </div>
  )
}
