/* eslint-disable @next/next/no-img-element */
import { BlurFade } from "@/components/magicui/blur-fade";
import { student_mdls } from "../../lib/students";
import React from "react";

export default function StudentDemo() {
    return (
        <section id="students">
            <div className="gap-3 columns-2 sm:columns-2 lg:columns-3">
                {student_mdls.map((student, idx) => (
                    <BlurFade key={student.id} delay={0.45 + idx * 0.05} inView>
                        <div className="p-4 mb-4 overflow-hidden bg-white rounded-lg shadow-lg">
                            <img
                                className="object-contain w-full h-40 mb-4 rounded-md snap-center"
                                src={student.image || 'https://via.placeholder.com/150'}
                                alt={`Image of ${student.label}`}
                            />
                            <h3 className="text-lg font-bold text-gray-800">{student.label}</h3>
                        </div>
                    </BlurFade>
                ))}
            </div>
        </section>
    );
}
