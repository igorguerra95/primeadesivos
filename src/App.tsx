/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { StoreProvider } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ClientSectorBanner } from './components/ClientSectorBanner';
import { CatalogSection } from './components/CatalogSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProductFormModal } from './components/ProductFormModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { QuotationDrawer } from './components/QuotationDrawer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Toast } from './components/Toast';

export default function App() {
  return (
    <StoreProvider>
      <div className="min-h-screen bg-[#09090B] text-zinc-100 flex flex-col selection:bg-[#F97316]/30 selection:text-[#FDBA74]">
        <Navbar />
        <Toast />

        <main className="flex-1">
          <Hero />
          <ClientSectorBanner />
          <CatalogSection />
          <AboutSection />
          <ContactSection />
        </main>

        <Footer />

        <ProductFormModal />
        <ProductDetailModal />
        <QuotationDrawer />
        <FloatingWhatsApp />
      </div>
    </StoreProvider>
  );
}
