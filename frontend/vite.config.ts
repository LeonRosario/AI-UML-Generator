import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  server: {
    port: 5173,
    strictPort: true,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return;
          if (id.includes('@xyflow') || id.includes('/d3-') || id.includes('/zustand/') || id.includes('use-sync-external-store')) return 'reactflow';
          if (id.includes('framer-motion') || id.includes('/motion/') || id.includes('motion-dom') || id.includes('motion-utils') || id.includes('/gsap/') || id.includes('@gsap/')) return 'motion';
          if (id.includes('jspdf')) return 'jspdf';
          if (id.includes('html-to-image')) return 'html-to-image';
          if (id.includes('html2canvas')) return 'html2canvas';
          if (id.includes('/react/') || id.includes('/react-dom/') || id.includes('/scheduler/')) return 'react';
          if (id.includes('lucide-react')) return 'icons';
          return 'vendor';
        },
      },
    },
  },
});
