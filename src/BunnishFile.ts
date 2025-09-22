import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const construct = Symbol();

export class BunnishFile {
  #path: string;
  private constructor(path: string) {
    this.#path = path;
  }

  static [construct](path: string): BunnishFile {
    return new BunnishFile(path);
  }

  public async bytes(): Promise<Uint8Array> {
    return new Uint8Array(await (await this.#blob()).arrayBuffer());
  }

  public async text(): Promise<string> {
    return readFile(this.#path, "utf-8");
  }

  public async json(): Promise<ReturnType<JSON["parse"]>> {
    return JSON.parse(await this.text());
  }

  async #blob(): Promise<Blob> {
    // TODO: streaming when possible?
    const buffer = await readFile(this.#path);
    return new Blob([buffer as BlobPart]);
  }

  // Creates intermediate folders if needed.
  public async write(s: string | ArrayBufferView): Promise<void> {
    // TODO: test if checking for the dir existence is a faster no-op.
    await mkdir(dirname(this.#path), { recursive: true });
    if (typeof s === "string") {
      await writeFile(this.#path, s, "utf-8");
    } else {
      // biome-ignore lint/suspicious/noExplicitAny: TODO
      await writeFile(this.#path, s as any); // TODO
    }
  }
}

export function bunnishFile(path: string): BunnishFile {
  return BunnishFile[construct](path);
}
