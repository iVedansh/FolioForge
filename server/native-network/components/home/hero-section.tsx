'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Linkedin } from 'lucide-react';
import * as THREE from 'three';
import NET from 'vanta/dist/vanta.net.min';

import { Button } from '@/components/ui/button';
import { fadeIn, staggerContainer } from '@/lib/motion';


export function HeroSection({data}:{data:Record<string,any>}) {
	
	const linkedin = (() => { try { const u = new URL(data.linkedin); return ["https:","http:"].includes(u.protocol) && (u.hostname === "linkedin.com" || u.hostname.endsWith(".linkedin.com")) ? u.href : ""; } catch { return ""; } })();
	const vantaRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		let effect:any;
		if (vantaRef.current && data.motion!==false) {
			try { effect=NET({
					el: vantaRef.current,
					THREE: THREE,
					mouseControls: true,
					touchControls: true,
					gyroControls: false,
					minHeight: 200.00,
					minWidth: 200.00,
					scale: 1.0,
					scaleMobile: 1.0,
					color: 0xff3f81,
					backgroundColor: 0x23153c,
					points: 10.00,
					maxDistance: 15.00,
					spacing: 20.00,
					showDots: true,
				}); } catch { /* keep readable hero if WebGL is unavailable */ }
		}
		return () => {
			if (effect) effect.destroy();
		};
	}, [data.motion]);

	return (
		<section className="relative overflow-hidden">
			{/* Vanta.js Background */}
			<div ref={vantaRef} className="absolute inset-0 z-0 opacity-60" />

			{/* Content */}
			<div className="container relative z-10 px-4 py-20 md:py-32 flex flex-col items-center justify-center min-h-[90vh]">
				<motion.div
					variants={staggerContainer()}
					initial="hidden"
					animate="show"
					className="max-w-3xl mx-auto text-center"
				>
					<motion.h2
						variants={fadeIn('up', 0.2)}
						className="text-3xl md:text-4xl font-bold mb-4 text-primary"
					>
						{data.role}
					</motion.h2>

					<motion.h1
						variants={fadeIn('up', 0.3)}
						className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight"
					>
						<span className="text-gradient">{data.name||'Your name'}</span>
					</motion.h1>

					<motion.p
						variants={fadeIn('up', 0.5)}
						className="mt-6 text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto"
					>
						{data.tagline||data.bio}
					</motion.p>

					<motion.div
						variants={fadeIn('up', 0.7)}
						className="mt-10 flex flex-wrap gap-4 justify-center"
					>
						{data.projects?.length>0&&<Button size="lg" asChild>
							<Link href="#projects">
								View Projects <ArrowRight className="ml-2 h-4 w-4" />
							</Link>
						</Button>}
						{(data.email||data.github||data.linkedin||data.website)&&<Button size="lg" variant="outline" asChild>
							<a href={linkedin || "#contact"} target={linkedin ? "_blank" : undefined} rel={linkedin ? "noopener noreferrer" : undefined}>
                                {linkedin ? "Connect on LinkedIn" : "Contact"} <Linkedin className="ml-2 h-4 w-4" />
                            </a>
						</Button>}
					</motion.div>
				</motion.div>
			</div>

			{/* Bottom gradient */}
			<div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t/srgb from-background to-transparent"></div>
		</section>
	);
}