import React from 'react';
import Button from "@/components/ui/Button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

interface BookingCardProps {
  title: string;
  description: string;
  price: string;
  href: string;
}

export default function BookingCard({ title, description, price, href }: BookingCardProps) {
  return (
    <Card className="w-[380px]">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mt-4">
          <p className="text-2xl font-bold">{price}</p>
          <p className="text-sm text-gray-500">per night</p>
        </div>
      </CardContent>
      <CardFooter>
        <Button 
          className="w-full" 
          onClick={() => window.location.href = href}
        >
          Book Now
        </Button>
      </CardFooter>
    </Card>
  );
} 