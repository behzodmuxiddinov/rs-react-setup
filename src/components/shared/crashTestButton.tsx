import { useState } from 'react';

export function CrashTestButton() {
  const [shouldCrash, setShouldCrash] = useState(false);

  if (shouldCrash) {
    throw new Error('Test crash: thrown during render by CrashTestButton');
  }

  return (
    <button
      type="button"
      onClick={() => setShouldCrash(true)}
      className="self-end cursor-pointer text-sm underline opacity-60 hover:opacity-100"
    >
      Simulate crash
    </button>
  );
}
