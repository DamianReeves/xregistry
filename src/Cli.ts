import * as Command from "@effect/cli/Command"
import { Console } from "effect"

const rootCommand = Command.make("xregistry")

const configCommand = Command.make("config",{}, (_) => {
  return Console.log("Configuring XRegistry");
});

const command = rootCommand.pipe(Command.withSubcommands([configCommand]))

export const run = Command.run(command, {
  name: "XRegistry",
  version: "0.1.0"
})
