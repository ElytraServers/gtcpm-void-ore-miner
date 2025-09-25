ServerEvents.recipes((event) => {
    for(let raw of Ingredient.of("#forge:raw_materials").stacks) {
        event.recipes.gtceu.void_ore_miner(`${raw.id}`)
            .notConsumable(raw)
            .inputFluids("gtceu:drilling_fluid 200")
            .itemOutputs(`64x ${raw.id}`)
            .duration(200)
            .EUt(122880);
    }

    event.recipes.gtceu.assembler("gtceu:void_ore_miner")
        .itemInputs(
            "1x gtceu:luv_large_miner",
            "4x gtceu:naquadah_alloy_frame",
            "4x #gtceu:circuits/zpm",
            "4x gtceu:zpm_electric_motor",
            "4x gtceu:zpm_electric_pump",
            "4x gtceu:zpm_conveyor_module",
            "4x gtceu:naquadria_gear",
        )
        .itemOutputs("1x gtceu:void_ore_miner")
        .duration(400)
        .EUt(122880)
        .circuit(2)
});
