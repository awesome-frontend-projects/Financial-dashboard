import Title from "@/components/Title";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { notificationsItems, quickLinks } from "@/data/data";
import { Crown } from "lucide-react";
import React from "react";

export default function Settings() {
  return (
    <>
      {/* Title */}
      <Title
        title="Settings"
        text="manage your account settings and preferences"
      />

      <div className="grid lg:grid-cols-3 gap-6 mt-6">
        {/* Main Settings */}
        <div className="lg:col-span-2 space-y-6">
          {/* Profile settings */}
          <Card>
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <Avatar className="size-20">
                  <AvatarImage src="/images/profile-img.png" />
                  <AvatarFallback className="text-2xl font-bold">
                    JA
                  </AvatarFallback>
                </Avatar>
                <div>
                  <Button variant={"outline"} size={"sm"}>
                    Change Photo
                  </Button>
                  <p className="text-xs text-muted-foreground mt-1">
                    JPG,PNG or GIF. Max 2MB
                  </p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {/* Input */}
                <div className="space-y-2">
                  <Label>First Name</Label>
                  <Input defaultValue={"John"} />
                </div>
                {/* Input */}
                <div className="space-y-2">
                  <Label>Last Name</Label>
                  <Input defaultValue={"Carter"} />
                </div>
              </div>
              {/* Input */}
              <div className="space-y-2">
                <Label>Email</Label>
                <Input type="email" defaultValue={"john.carter@email.com"} />
              </div>
              {/* Input */}
              <div className="space-y-2">
                <Label>Phone Number</Label>
                <Input type="tel" defaultValue={"+1 (555) 123-4567"} />
              </div>

              <Button>Save Changes</Button>
            </CardContent>
          </Card>
          {/* Security Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Security</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>current Password</Label>
                <Input type="password" defaultValue={"......"} />
              </div>
              <div className="space-y-2">
                <Label>New Password</Label>
                <Input type="password" defaultValue={"......"} />
              </div>
              <div className="space-y-2">
                <Label>Update Password</Label>
                <Input type="password" defaultValue={"......"} />
              </div>

              <Button>Update Passdword</Button>
            </CardContent>
          </Card>

          {/* notifications */}
          <Card>
            <CardHeader>
              <CardTitle>Notifications</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {notificationsItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-4 rounded-lg bg-accent/50"
                >
                  <div>
                    <p className="font-medium">{item.title}</p>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                  <Button variant={"outline"} size={"sm"}>
                    Enable
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
        {/* Sidebar */}
        <div className="space-y-6">
          {/* Account status */}
          <Card className="bg-linear-to-br from-purple-600 to-pink-600 text-white">
            <CardContent className="px-6">
              <div className="flex items-center justify-between mb-6">
                <Badge
                  variant={"secondary"}
                  className="bg-white/20 text-white border-white/30"
                >
                  Premium
                </Badge>
                <span className="shrink-0">
                  <Crown />
                </span>
              </div>
              <h3 className="text-xl font-bold mb-1">Premium Account</h3>
              <p className="text-sm text-white/90 mb-4">
                Enjoy unlimited transactions and premium features
              </p>
              <Button
                variant={"secondary"}
                className="w-full text-violet-600 hover:bg-white/90"
              >
                Manage plan
              </Button>
            </CardContent>
          </Card>

          {/* Quick Links */}
          <Card className="shadow-none">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-2">
              {quickLinks.map((item) => (
                <button
                  key={item.id}
                  className="flex items-center gap-2.5 bg-gray-100 hover:bg-gray-200 focus:bg-gray-200 transition-colors p-3.5 rounded-lg"
                >
                  <span className="shrink-0">
                    <item.icon />
                  </span>
                  {item.label}
                </button>
              ))}
            </CardContent>
          </Card>

          {/* Danger Zone */}
          <Card className="shadow-none">
            <CardHeader>
              <CardTitle>Danger Zone</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-2">
              <Button
                variant={"outline"}
                className="border-red-200 text-red-600 hover:bg-red-50"
              >
                Deactive Account
              </Button>
              <Button
                variant={"outline"}
                className="border-red-200 text-red-600 hover:bg-red-50"
              >
                Delete Account
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
