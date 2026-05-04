"use client";

import { useState } from 'react';
import { Droplets, Plus, RotateCcw, Sparkles } from 'lucide-react';

const TARGET_CUPS = 8;
const CUP_SIZE_ML = 250;

export default function Home() {
  const [cups, setCups] = useState(0);
  const [celebrating, setCelebrating] = useState(false);
  const progress = Math.min((cups / TARGET_CUPS) * 100, 100);
  const isComplete = cups >= TARGET_CUPS;

  const addCup = () => {
    if (cups < TARGET_CUPS) {
      const next = cups + 1;
      setCups(next);
      if (next >= TARGET_CUPS) {
        setCelebrating(true);
        setTimeout(() => setCelebrating(false), 3000);
      }
    }
  };

  const reset = () => {
    setCups(0);
    setCelebrating(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-sky-50 to-blue-50 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Title */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-sky-100 text-sky-600 px-3 py-1 rounded-full text-xs font-medium mb-3">
            <Droplets size={14} />
            健康习惯
          </div>
          <h1 className="text-2xl font-bold text-sky-900">今日饮水</h1>
        </div>

        {/* Main card */}
        <div className="bg-white rounded-3xl shadow-lg shadow-sky-100 p-8 text-center relative overflow-hidden">
          {/* Celebrating overlay */}
          {celebrating && (
            <div className="absolute inset-0 bg-white/90 flex items-center justify-center z-10 animate-fade-in">
              <div className="text-center">
                <Sparkles size={40} className="mx-auto text-sky-400 mb-2" />
                <div className="text-xl font-bold text-sky-700">🎉 今日目标达成！</div>
                <div className="text-sm text-gray-400 mt-1">明天继续加油 💪</div>
              </div>
            </div>
          )}

          {/* Big water icon */}
          <div className={`mx-auto mb-4 w-20 h-20 rounded-full flex items-center justify-center transition-all duration-500 ${isComplete ? 'bg-sky-400 scale-110' : 'bg-sky-50'}`}>
            <Droplets size={36} className={isComplete ? 'text-white' : 'text-sky-300'} />
          </div>

          {/* Stats */}
          <div className="text-4xl font-bold text-sky-800 mb-1">{cups * CUP_SIZE_ML}</div>
          <div className="text-sm text-gray-400 mb-2">/ {TARGET_CUPS * CUP_SIZE_ML} ml</div>
          <div className="text-sm text-gray-400 mb-6">
            {cups}/{TARGET_CUPS} 杯
          </div>

          {/* Progress bar */}
          <div className="w-full bg-sky-50 rounded-full h-3 mb-6 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-sky-300 to-sky-400 transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Add button */}
          <button
            onClick={addCup}
            disabled={isComplete}
            className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-200 ${
              isComplete
                ? 'bg-gray-100 text-gray-300 cursor-not-allowed'
                : 'bg-sky-400 text-white hover:bg-sky-500 hover:scale-105 active:scale-95 shadow-lg shadow-sky-200'
            }`}
          >
            <Plus size={28} />
          </button>
          <p className="text-xs text-gray-400 mb-2">
            {isComplete ? '已完成今日目标' : '点击加一杯水（250ml）'}
          </p>

          {/* Reset */}
          {cups > 0 && (
            <button
              onClick={reset}
              className="inline-flex items-center gap-1 text-xs text-gray-400 hover:text-gray-600 transition mt-2"
            >
              <RotateCcw size={12} />
              重新开始
            </button>
          )}
        </div>

        {/* Cup visualization */}
        <div className="mt-6 bg-white rounded-2xl shadow-sm border border-sky-50 p-4">
          <div className="text-xs font-medium text-gray-400 mb-3">饮水进度</div>
          <div className="flex gap-2 justify-center">
            {Array.from({ length: TARGET_CUPS }).map((_, i) => (
              <div
                key={i}
                className={`w-8 h-10 rounded-lg border-2 transition-all duration-300 ${
                  i < cups
                    ? 'bg-sky-400 border-sky-400 scale-105'
                    : 'bg-white border-sky-100'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
