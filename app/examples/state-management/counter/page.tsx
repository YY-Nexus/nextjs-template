// app/examples/state-management/counter/page.tsx
'use client';

import { useCounterStore } from '@/lib/store/counter-store';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useState } from 'react';

export default function CounterPage() {
  const { count, increment, decrement, reset, incrementBy } = useCounterStore();
  const [incrementValue, setIncrementValue] = useState(5);

  return (
    <div className="max-w-md mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle>Zustand计数器示例</CardTitle>
          <CardDescription>
            使用Zustand管理计数器状态
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex justify-center">
            <div className="text-6xl font-bold">{count}</div>
          </div>
          
          <div className="flex justify-center space-x-4">
            <Button onClick={decrement} variant="outline">-</Button>
            <Button onClick={increment} variant="outline">+</Button>
          </div>
          
          <div className="flex items-center space-x-2">
            <Input
              type="number"
              value={incrementValue}
              onChange={(e) => setIncrementValue(Number(e.target.value))}
              className="w-20"
            />
            <Button 
              onClick={() => incrementBy(incrementValue)}
              className="flex-1"
            >
              增加 {incrementValue}
            </Button>
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={reset} variant="destructive" className="w-full">
            重置
          </Button>
        </CardFooter>
      </Card>
      
      <div className="mt-8 p-4 bg-muted rounded-md">
        <h2 className="text-lg font-semibold mb-2">代码示例</h2>
        <pre className="text-sm overflow-x-auto p-4 bg-background rounded border">
          {`// lib/store/counter-store.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface CounterState {
  count: number;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
  incrementBy: (value: number) => void;
}

export const useCounterStore = create<CounterState>()(
  persist(
    (set) => ({
      count: 0,
      increment: () => set((state) => ({ count: state.count + 1 })),
      decrement: () => set((state) => ({ count: state.count - 1 })),
      reset: () => set({ count: 0 }),
      incrementBy: (value) => set((state) => ({ count: state.count + value })),
    }),
    {
      name: 'counter-storage',
    }
  )
);`}
        </pre>
      </div>
    </div>
  );
}
