"use client";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";
import { Label } from "@/components/ui/label";
import { quickContacts } from "@/data/data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from "react";

export default function SendMoneyForm() {
  const [amount, setAmount] = useState("");
  const [selectedContact, setSelectedContact] = useState<number | null>(null);
  return (
    <div className="lg:col-span-2 space-y-6">
      {/* Quick Contacts */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Send</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            {quickContacts.map((contact) => (
              <button
                key={contact.id}
                onClick={() => setSelectedContact(contact.id)}
                className={`flex-1 space-y-2 p-3 rounded-xl transition hover:bg-accent ${
                  selectedContact === contact.id &&
                  "bg-accent ring-2 ring-violet-500"
                }`}
              >
                <Avatar className={`size-14 mx-auto ${contact.color}`}>
                  <AvatarImage src={contact.img} />
                  <AvatarFallback>{contact.avatar}</AvatarFallback>
                </Avatar>
                <p className="text-xs font-medium text-center">
                  {contact.name.split(" ")[0]}
                </p>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>
      {/* Transfer Form */}
      <Card>
        <CardHeader>
          <CardTitle>Transfer Details</CardTitle>
        </CardHeader>
        <CardContent>
          {/* Selected Contact */}
          <div className="">
            {selectedContact && (
              <div className="p-4 bg-accent/50 border rounded-xl">
                <p className="text-sm text-muted-foreground mb-2">
                  Sending to:
                </p>
                <div className="flex items-center gap-3">
                  <Avatar
                    className={`size-14 ${
                      quickContacts.find((c) => c.id === selectedContact)?.color
                    }`}
                  >
                    <AvatarImage
                      src={
                        quickContacts.find((c) => c.id === selectedContact)?.img
                      }
                    />
                    <AvatarFallback>
                      {
                        quickContacts.find((c) => c.id === selectedContact)
                          ?.avatar
                      }
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">
                      {
                        quickContacts.find((c) => c.id === selectedContact)
                          ?.name
                      }
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {
                        quickContacts.find((c) => c.id === selectedContact)
                          ?.email
                      }
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
          {/* Amount Input */}
          <div className="space-y-6 mt-6">
            <div className="grid w-full max-w-sm items-center gap-3">
              <Label htmlFor="amount">Amount</Label>
              <InputGroup>
                <InputGroupAddon>
                  <InputGroupText>$</InputGroupText>
                </InputGroupAddon>
                <InputGroupInput placeholder="0.00" id="amount" />
                <InputGroupAddon align="inline-end">
                  <InputGroupText>USD</InputGroupText>
                </InputGroupAddon>
              </InputGroup>
            </div>
            {/* Note */}
            <div className="grid w-full max-w-sm items-center gap-3">
              <Label htmlFor="note">Note (Optional)</Label>
              <Input id="note" type="text" placeholder="What's this for?" />
            </div>

            <Button size={"lg"}>Send</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
