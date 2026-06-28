import {
    ShieldCheck,
    CalendarDays,
    Handshake
} from "lucide-react";

const cards = [
    {
        icon: ShieldCheck,
        title: "Verified Cooks",
        desc: "Every cook is background-checked and skill verified before joining our platform."
    },
    {
        icon: CalendarDays,
        title: "Flexible Booking",
        desc: "Daily, part-time, full-time, or event basis you choose what works for your schedule."
    },
    {
        icon: Handshake,
        title: "Easy Hiring",
        desc: "Tell us your requirement and we match you with the right cook fast and simple."
    }
];

export default function FourSteps() {

    return (

        <section className="bg-[#FBF8F2] py-24">

            <div className="max-w-7xl mx-auto px-6">

                <p className="uppercase tracking-wider text-[#F58220] font-semibold text-sm">
                    Simple Process
                </p>

                <h2
                    className="text-[58px] leading-[68px] text-[#184D47] mt-2"
                    style={{ fontFamily: "DM Serif Display" }}
                >
                    Hire a Cook in 4 Easy Steps
                </h2>

                <p className="text-gray-600 mt-5 max-w-xl text-lg">
                    No hassle, no long commitments.
                    Book a skilled cook for a day,
                    a week, or an ongoing arrangement.
                </p>

                <div className="grid lg:grid-cols-3 gap-8 mt-16">

                    {cards.map((card, i) => {

                        const Icon = card.icon;

                        return (

                            <div
                                key={i}
                                className="bg-white rounded-[28px] border border-[#ECE6DD] p-10 hover:shadow-xl transition-all"
                            >

                                <div className="w-14 h-14 rounded-xl bg-[#EEF2EE] flex items-center justify-center">

                                    <Icon
                                        className="text-[#184D47]"
                                        size={24}
                                    />

                                </div>

                                <h3 className="mt-8 text-3xl font-semibold">

                                    {card.title}

                                </h3>

                                <p className="text-gray-600 mt-5 leading-8">

                                    {card.desc}

                                </p>

                            </div>

                        );

                    })}

                </div>

            </div>

        </section>

    );

}