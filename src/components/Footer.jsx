import React from 'react';

export function Footer() {
  return (
    <footer className="bg-[--color-surface-container-lowest] border-t border-[--color-outline-variant]/10 py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-1">
          <h2 className="text-xl font-bold tracking-tight text-[--color-on-surface] mb-4">TechNexus</h2>
          <p className="text-sm text-[--color-on-surface-variant]">
            The Digital Curator. High-end engineering marvels presented with absolute clarity.
          </p>
        </div>
        
        <div>
          <h3 className="font-semibold text-[--color-on-surface] mb-4">Marketplace</h3>
          <ul className="space-y-3">
            <li><a href="#" className="text-sm text-[--color-on-surface-variant] hover:text-[--color-primary] transition-colors">All Products</a></li>
            <li><a href="#" className="text-sm text-[--color-on-surface-variant] hover:text-[--color-primary] transition-colors">New Arrivals</a></li>
            <li><a href="#" className="text-sm text-[--color-on-surface-variant] hover:text-[--color-primary] transition-colors">Featured Engineering</a></li>
          </ul>
        </div>
        
        <div>
          <h3 className="font-semibold text-[--color-on-surface] mb-4">Support</h3>
          <ul className="space-y-3">
            <li><a href="#" className="text-sm text-[--color-on-surface-variant] hover:text-[--color-primary] transition-colors">Technical Support</a></li>
            <li><a href="#" className="text-sm text-[--color-on-surface-variant] hover:text-[--color-primary] transition-colors">Returns & Warranty</a></li>
            <li><a href="#" className="text-sm text-[--color-on-surface-variant] hover:text-[--color-primary] transition-colors">FAQ</a></li>
          </ul>
        </div>
        
        <div>
          <h3 className="font-semibold text-[--color-on-surface] mb-4">Company</h3>
          <ul className="space-y-3">
            <li><a href="#" className="text-sm text-[--color-on-surface-variant] hover:text-[--color-primary] transition-colors">About TechNexus</a></li>
            <li><a href="#" className="text-sm text-[--color-on-surface-variant] hover:text-[--color-primary] transition-colors">Careers</a></li>
            <li><a href="#" className="text-sm text-[--color-on-surface-variant] hover:text-[--color-primary] transition-colors">Privacy Policy</a></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-[--color-outline-variant]/10 text-xs text-[--color-on-surface-variant] flex flex-col md:flex-row justify-between items-center">
        <p>&copy; {new Date().getFullYear()} TechNexus Marketplace. All rights reserved.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-[--color-on-surface]">Terms</a>
          <a href="#" className="hover:text-[--color-on-surface]">Privacy</a>
          <a href="#" className="hover:text-[--color-on-surface]">Security</a>
        </div>
      </div>
    </footer>
  );
}
