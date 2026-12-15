import { describe, expect, it } from "vitest"
import { getDefaultRequestName, isDefaultRequestName } from "@hoppscotch/data"
import {
  getRequestPathTitle,
  getUpdatedRequestTitle,
} from "~/helpers/request-title"

describe("getDefaultRequestName", () => {
  it("formats local time as YYYYMMDDHHmmss", () => {
    // Date constructor fields are local, so this holds in any timezone
    const date = new Date(2026, 11, 12, 10, 15, 11)

    expect(getDefaultRequestName(date)).toBe("20261212101511")
  })

  it("pads single-digit components", () => {
    const date = new Date(2026, 0, 2, 3, 4, 5)

    expect(getDefaultRequestName(date)).toBe("20260102030405")
  })

  it("uses the machine's local timezone by default", () => {
    const now = new Date()
    const expected =
      String(now.getFullYear()) +
      String(now.getMonth() + 1).padStart(2, "0") +
      String(now.getDate()).padStart(2, "0") +
      String(now.getHours()).padStart(2, "0") +
      String(now.getMinutes()).padStart(2, "0") +
      String(now.getSeconds()).padStart(2, "0")

    expect(getDefaultRequestName(now)).toBe(expected)
  })
})

describe("isDefaultRequestName", () => {
  it("accepts 14-digit timestamp names", () => {
    expect(isDefaultRequestName("20261212101511")).toBe(true)
    expect(isDefaultRequestName(" 20261212101511 ")).toBe(true)
  })

  it("rejects non-default names", () => {
    expect(isDefaultRequestName("Untitled")).toBe(false)
    expect(isDefaultRequestName("Get users")).toBe(false)
    expect(isDefaultRequestName("2026121210151")).toBe(false)
    expect(isDefaultRequestName("202612121015111")).toBe(false)
    expect(isDefaultRequestName("/users")).toBe(false)
  })
})

describe("getRequestPathTitle", () => {
  it("extracts the path from an absolute URL", () => {
    expect(getRequestPathTitle("https://api.example.com/users/123")).toBe(
      "/users/123"
    )
  })

  it("strips query string, hash and trailing slash", () => {
    expect(
      getRequestPathTitle(
        "https://api.example.com/users/123/?page=1#section?x=2"
      )
    ).toBe("/users/123")
  })

  it("supports env variable hosts", () => {
    expect(getRequestPathTitle("<<baseUrl>>/users/123?x=1")).toBe("/users/123")
    expect(getRequestPathTitle("{{baseUrl}}/users")).toBe("/users")
    expect(getRequestPathTitle("https://<<host>>/users")).toBe("/users")
  })

  it("supports scheme-less host/path values", () => {
    expect(getRequestPathTitle("api.example.com/users/123")).toBe("/users/123")
    expect(getRequestPathTitle("localhost:3000/users")).toBe("/users")
  })

  it("returns null when there is no path", () => {
    expect(getRequestPathTitle("https://api.example.com")).toBeNull()
    expect(getRequestPathTitle("https://api.example.com/")).toBeNull()
    expect(getRequestPathTitle("api.example.com?x=1")).toBeNull()
    expect(getRequestPathTitle("")).toBeNull()
    expect(getRequestPathTitle("   ")).toBeNull()
  })
})

describe("getUpdatedRequestTitle", () => {
  it("updates a default timestamp title to the URL path", () => {
    const title = getUpdatedRequestTitle({
      currentTitle: "20261212101511",
      previousUrl: "https://echo.hoppscotch.io",
      nextUrl: "https://api.example.com/users",
    })

    expect(title).toBe("/users")
  })

  it("updates a title previously derived from the path", () => {
    const title = getUpdatedRequestTitle({
      currentTitle: "/users",
      previousUrl: "https://api.example.com/users",
      nextUrl: "https://api.example.com/v2/posts/42?draft=1",
    })

    expect(title).toBe("/v2/posts/42")
  })

  it("keeps a manually named request untouched", () => {
    const title = getUpdatedRequestTitle({
      currentTitle: "List users",
      previousUrl: "https://api.example.com/users",
      nextUrl: "https://api.example.com/accounts",
    })

    expect(title).toBeNull()
  })

  it("keeps the current title when the new URL has no path", () => {
    const title = getUpdatedRequestTitle({
      currentTitle: "20261212101511",
      previousUrl: "https://api.example.com/users",
      nextUrl: "https://api.example.com/",
    })

    expect(title).toBeNull()
  })
})
