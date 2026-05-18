import React from "react";
import { Timegroup, Audio } from "@editframe/react";

import Intro from "./Intro";
import Hero from "./Hero";
import Features from "./Features";
import CTA from "./CTA";

export default function MainComposition() {
    return (
        <>
            {/* Background Music */}
            <Audio src="/assets/music.mp3" />

            {/* Main Timeline */}
            <Timegroup
                mode="sequence"
                overlap="1s"
                className="w-[1920px] h-[1080px] bg-black"
            >
                {/* Intro */}
                <Timegroup mode="fixed" duration="2s">
                    <Intro />
                </Timegroup>

                {/* Hero */}
                <Timegroup mode="fixed" duration="5s">
                    <Hero />
                </Timegroup>

                {/* Features */}
                <Timegroup mode="fixed" duration="4s">
                    <Features />
                </Timegroup>

                {/* CTA */}
                <Timegroup mode="fixed" duration="3s">
                    <CTA />
                </Timegroup>
            </Timegroup>
        </>
    );
}