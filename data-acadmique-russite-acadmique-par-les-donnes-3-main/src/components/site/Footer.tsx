"use client";

import Link from "next/link";
import Image from "next/image";
import { Instagram, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto grid gap-8 px-4 py-10 md:grid-cols-5">
        <div>
          <div className="flex items-center gap-2 font-semibold">
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/Data-Academique-1760881778065.png"
              alt="Logo Data Académique"
              width={32}
              height={32}
              className="h-8 w-8 rounded-md object-cover"
              priority
            />
            <span>Data Académique</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            Accompagnement complet: méthodologie, analyse, visualisation et rédaction pour mémoires et thèses.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-medium">Services</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>Méthodologie de recherche</li>
            <li>Analyse de données (SPSS, R, SmartPLS)</li>
            <li>Rédaction et mise en forme</li>
            <li>Visualisation (Power BI, Excel, GraphPad)</li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-medium">Niveaux</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>Licence</li>
            <li>Master</li>
            <li>Doctorat</li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-medium">Blog</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>
              <Link href="/blog?category=Méthodologie" className="hover:text-foreground hover:underline">
                Blog Méthodologie
              </Link>
            </li>
            <li>
              <Link href="/blog?category=Analyse" className="hover:text-foreground hover:underline">
                Blog Analyse
              </Link>
            </li>
            <li>
              <Link href="/blog?category=Outils" className="hover:text-foreground hover:underline">
                Blog Outils
              </Link>
            </li>
            <li>
              <Link href="/blog?category=Rédaction" className="hover:text-foreground hover:underline">
                Blog Rédaction
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-medium">Contact</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>
              <a href="mailto:data-academique@hotmail.com" className="hover:underline">
                Email: data-academique@hotmail.com
              </a>
            </li>
            <li>
              <a href="https://wa.me/message/SYJEH4E4Y5Y2G1" target="_blank" rel="noopener noreferrer" className="hover:underline">
                WhatsApp: 06 04 76 25 71
              </a>
            </li>
            <li>
              <Link href="/contact" className="underline underline-offset-4">
                Réserver une consultation
              </Link>
            </li>
          </ul>
          <div className="mt-4 flex gap-3">
            <a
              href="https://www.instagram.com/data_academique/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a
              href="https://www.facebook.com/share/1CXpn2LSvF/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Facebook"
            >
              <Facebook className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t py-6">
        <div className="container mx-auto flex flex-col items-center justify-between gap-3 px-4 text-center text-sm text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} Data Académique. Tous droits réservés.</p>
          <nav className="flex gap-4">
            <Link href="/services" className="hover:underline">Services</Link>
            <Link href="/about" className="hover:underline">À propos</Link>
            <Link href="/blog" className="hover:underline">Blog</Link>
            <Link href="/contact" className="hover:underline">Contact</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}