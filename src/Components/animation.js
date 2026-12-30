

export const slideUpVeriants = {
    hidden: { y: 60, opacity: 0 },
    visible: {
        y: 0,
        opacity: 1,
        transition: {
            staggerChildren: 2,
            duration: 1.5,
            ease: 'easeOut',

        }
    },

};

export const leftInVariants = {
    hidden: { x: 100, opacity: 0 },
    visible: {
        x: 0,
        opacity: 1,
        transition: {

            staggerChildren: 2,
            duration:2,
            ease: 'easeOut',

        }
    }

}

export const RightInVeriants = {
    hidden: { x: -100, opacity: 0 },
    visible: {
        x: 0,
        opacity: 1,
        transition: {

            staggerChildren: 2,
            duration: 1.5,
            ease: 'easeOut',

        }

    }
}
