GTCEuStartupEvents.registry("gtceu:machine", (event) => {
    event
        .create("void_ore_miner", "multiblock")
        .rotationState(RotationState.NON_Y_AXIS)
        .recipeType("void_ore_miner")
        .appearanceBlock(GTBlocks.MACHINE_CASING_ZPM)
        .recipeModifiers([GTRecipeModifiers.OC_NON_PERFECT, GTRecipeModifiers.BATCH_MODE])
        .pattern((definition) =>
            FactoryBlockPattern.start()
                .aisle("XXX", "#F#", "#F#", "#F#", "###", "###", "###")
                .aisle("XXX", "FCF", "FCF", "FCF", "#F#", "#F#", "#F#")
                .aisle("XSX", "#F#", "#F#", "#F#", "###", "###", "###")
                .where("S", Predicates.controller(Predicates.blocks(definition.get())))
                .where("X", Predicates.blocks("gtceu:zpm_machine_casing")
                    .or(Predicates.autoAbilities(definition.getRecipeTypes())))
                .where("C", Predicates.blocks("gtceu:zpm_machine_casing"))
                .where("F", Predicates.blocks("gtceu:naquadah_alloy_frame"))
                .where("#", Predicates.any())
                .build()
        )
        .workableCasingModel(
            "gtceu:block/casings/voltage/zpm/side",
            "gtceu:block/multiblock/large_miner"
        );
});

GTCEuStartupEvents.registry("gtceu:recipe_type", (event) => {
    event
        .create("void_ore_miner")
        .category("test")
        .setEUIO("in")
        .setMaxIOSize(1, 9, 1, 0)
        .setSlotOverlay(false, false, GuiTextures.ATOMIC_OVERLAY_1)
        .setProgressBar(GuiTextures.PROGRESS_BAR_ARROW, FillDirection.LEFT_TO_RIGHT)
        .setSound(GTSoundEntries.DRILL_TOOL);
});