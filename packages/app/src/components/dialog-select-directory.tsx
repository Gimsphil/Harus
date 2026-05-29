import { useDialog } from "@harus-ai/ui/context/dialog"
import { Dialog } from "@harus-ai/ui/dialog"
import { FileIcon } from "@harus-ai/ui/file-icon"
import { List } from "@harus-ai/ui/list"
import type { ListRef } from "@harus-ai/ui/list"
import { getDirectory, getFilename } from "@harus-ai/core/util/path"
import fuzzysort from "fuzzysort"
import { createMemo, createResource, createSignal, For, Show } from "solid-js"
import { useGlobalSDK } from "@/context/global-sdk"
import { useGlobalSync } from "@/context/global-sync"
import { useLayout } from "@/context/layout"
import { useLanguage } from "@/context/language"
import { Icon } from "@harus-ai/ui/icon"
import { Button } from "@harus-ai/ui/button"

interface DialogSelectDirectoryProps {
  title?: string
  multiple?: boolean
  onSelect: (result: string | string[] | null) => void
}

interface FolderTreeNodeProps {
  name: string
  absolute: string
  level: number
  selectedPath: string
  onSelect: (path: string) => void
  sdk: any
}

function FolderTreeNode(props: FolderTreeNodeProps) {
  const [expanded, setExpanded] = createSignal(false)
  const [children, setChildren] = createSignal<Array<{ name: string; absolute: string }>>([])
  const [loading, setLoading] = createSignal(false)

  createResource(
    () => (expanded() ? props.absolute : undefined),
    async (dirPath) => {
      setLoading(true)
      try {
        const res = await props.sdk.client.file.list({ directory: dirPath, path: "" })
        const dirs = (res.data ?? [])
          .filter((n: any) => n.type === "directory")
          .map((n: any) => ({ name: n.name, absolute: n.absolute.replaceAll("\\", "/") }))
        dirs.sort((a: any, b: any) => a.name.localeCompare(b.name))
        setChildren(dirs)
      } catch (e) {
        console.error("Failed to load directories for tree node:", e)
      } finally {
        setLoading(false)
      }
      return null
    }
  )

  const hasExpandedClass = () => expanded() ? "rotate-90" : ""

  return (
    <div class="flex flex-col select-none">
      <div
        class="flex items-center gap-x-2 py-1.5 px-2 rounded-md hover:bg-v2-overlay-simple-overlay-hover transition cursor-pointer text-14-medium"
        classList={{
          "bg-v2-overlay-simple-overlay-active text-text-strong font-semibold": props.selectedPath === props.absolute,
          "text-text-muted": props.selectedPath !== props.absolute
        }}
        onClick={(e) => {
          e.stopPropagation()
          props.onSelect(props.absolute)
        }}
        style={{ "padding-left": `${props.level * 16 + 8}px` }}
      >
        <button
          type="button"
          class={`size-4 flex items-center justify-center text-text-weak hover:text-text-strong transition transform duration-150 ${hasExpandedClass()}`}
          onClick={(e) => {
            e.stopPropagation()
            setExpanded(!expanded())
          }}
        >
          <Icon name="chevron-right" class="size-3" />
        </button>
        <Icon name="folder" class="size-4 shrink-0 text-v2-icon-icon-muted" />
        <span class="truncate">{props.name}</span>
        <Show when={loading()}>
          <span class="text-xs text-text-weak ml-1">...</span>
        </Show>
      </div>

      <Show when={expanded() && children().length > 0}>
        <div class="flex flex-col">
          <For each={children()}>
            {(child) => (
              <FolderTreeNode
                name={child.name}
                absolute={child.absolute}
                level={props.level + 1}
                selectedPath={props.selectedPath}
                onSelect={props.onSelect}
                sdk={props.sdk}
              />
            )}
          </For>
        </div>
      </Show>
    </div>
  )
}

type Row = {
  absolute: string
  search: string
  group: "recent" | "folders"
}

function cleanInput(value: string) {
  const first = (value ?? "").split(/\r?\n/)[0] ?? ""
  return first.replace(/[\u0000-\u001F\u007F]/g, "").trim()
}

function normalizePath(input: string) {
  const v = input.replaceAll("\\", "/")
  if (v.startsWith("//") && !v.startsWith("///")) return "//" + v.slice(2).replace(/\/+/g, "/")
  return v.replace(/\/+/g, "/")
}

function normalizeDriveRoot(input: string) {
  const v = normalizePath(input)
  if (/^[A-Za-z]:$/.test(v)) return v + "/"
  return v
}

function trimTrailing(input: string) {
  const v = normalizeDriveRoot(input)
  if (v === "/") return v
  if (v === "//") return v
  if (/^[A-Za-z]:\/$/.test(v)) return v
  return v.replace(/\/+$/, "")
}

function joinPath(base: string | undefined, rel: string) {
  const b = trimTrailing(base ?? "")
  const r = trimTrailing(rel).replace(/^\/+/, "")
  if (!b) return r
  if (!r) return b
  if (b.endsWith("/")) return b + r
  return b + "/" + r
}

function rootOf(input: string) {
  const v = normalizeDriveRoot(input)
  if (v.startsWith("//")) return "//"
  if (v.startsWith("/")) return "/"
  if (/^[A-Za-z]:\//.test(v)) return v.slice(0, 3)
  return ""
}

function parentOf(input: string) {
  const v = trimTrailing(input)
  if (v === "/") return v
  if (v === "//") return v
  if (/^[A-Za-z]:\/$/.test(v)) return v

  const i = v.lastIndexOf("/")
  if (i <= 0) return "/"
  if (i === 2 && /^[A-Za-z]:/.test(v)) return v.slice(0, 3)
  return v.slice(0, i)
}

function modeOf(input: string) {
  const raw = normalizeDriveRoot(input.trim())
  if (!raw) return "relative" as const
  if (raw.startsWith("~")) return "tilde" as const
  if (rootOf(raw)) return "absolute" as const
  return "relative" as const
}

function tildeOf(absolute: string, home: string) {
  const full = trimTrailing(absolute)
  if (!home) return ""

  const hn = trimTrailing(home)
  const lc = full.toLowerCase()
  const hc = hn.toLowerCase()
  if (lc === hc) return "~"
  if (lc.startsWith(hc + "/")) return "~" + full.slice(hn.length)
  return ""
}

function displayPath(path: string, input: string, home: string) {
  const full = trimTrailing(path)
  if (modeOf(input) === "absolute") return full
  return tildeOf(full, home) || full
}

function toRow(absolute: string, home: string, group: Row["group"]): Row {
  const full = trimTrailing(absolute)
  const tilde = tildeOf(full, home)
  const withSlash = (value: string) => {
    if (!value) return ""
    if (value.endsWith("/")) return value
    return value + "/"
  }

  const search = Array.from(
    new Set([full, withSlash(full), tilde, withSlash(tilde), getFilename(full)].filter(Boolean)),
  ).join("\n")
  return { absolute: full, search, group }
}

function uniqueRows(rows: Row[]) {
  const seen = new Set<string>()
  return rows.filter((row) => {
    if (seen.has(row.absolute)) return false
    seen.add(row.absolute)
    return true
  })
}

function useDirectorySearch(args: {
  sdk: ReturnType<typeof useGlobalSDK>
  start: () => string | undefined
  home: () => string
}) {
  const cache = new Map<string, Promise<Array<{ name: string; absolute: string }>>>()
  let current = 0

  const scoped = (value: string) => {
    const base = args.start()
    if (!base) return

    const raw = normalizeDriveRoot(value)
    if (!raw) return { directory: trimTrailing(base), path: "" }

    const h = args.home()
    if (raw === "~") return { directory: trimTrailing(h || base), path: "" }
    if (raw.startsWith("~/")) return { directory: trimTrailing(h || base), path: raw.slice(2) }

    const root = rootOf(raw)
    if (root) return { directory: trimTrailing(root), path: raw.slice(root.length) }
    return { directory: trimTrailing(base), path: raw }
  }

  const dirs = async (dir: string) => {
    const key = trimTrailing(dir)
    const existing = cache.get(key)
    if (existing) return existing

    const request = args.sdk.client.file
      .list({ directory: key, path: "" })
      .then((x) => x.data ?? [])
      .catch(() => [])
      .then((nodes) =>
        nodes
          .filter((n) => n.type === "directory")
          .map((n) => ({
            name: n.name,
            absolute: trimTrailing(normalizeDriveRoot(n.absolute)),
          })),
      )

    cache.set(key, request)
    return request
  }

  const match = async (dir: string, query: string, limit: number) => {
    const items = await dirs(dir)
    if (!query) return items.slice(0, limit).map((x) => x.absolute)
    return fuzzysort.go(query, items, { key: "name", limit }).map((x) => x.obj.absolute)
  }

  return async (filter: string) => {
    const token = ++current
    const active = () => token === current

    const value = cleanInput(filter)
    const scopedInput = scoped(value)
    if (!scopedInput) return [] as string[]

    const raw = normalizeDriveRoot(value)
    const isPath = raw.startsWith("~") || !!rootOf(raw) || raw.includes("/")
    const query = normalizeDriveRoot(scopedInput.path)

    const find = () =>
      args.sdk.client.find
        .files({ directory: scopedInput.directory, query, type: "directory", limit: 50 })
        .then((x) => x.data ?? [])
        .catch(() => [])

    if (!isPath) {
      const results = await find()
      if (!active()) return []
      return results.map((rel) => joinPath(scopedInput.directory, rel)).slice(0, 50)
    }

    const segments = query.replace(/^\/+/, "").split("/")
    const head = segments.slice(0, segments.length - 1).filter((x) => x && x !== ".")
    const tail = segments[segments.length - 1] ?? ""

    const cap = 12
    const branch = 4
    let paths = [scopedInput.directory]
    for (const part of head) {
      if (!active()) return []
      if (part === "..") {
        paths = paths.map(parentOf)
        continue
      }

      const next = (await Promise.all(paths.map((p) => match(p, part, branch)))).flat()
      if (!active()) return []
      paths = Array.from(new Set(next)).slice(0, cap)
      if (paths.length === 0) return [] as string[]
    }

    const out = (await Promise.all(paths.map((p) => match(p, tail, 50)))).flat()
    if (!active()) return []
    const deduped = Array.from(new Set(out))
    const base = raw.startsWith("~") ? trimTrailing(scopedInput.directory) : ""
    const expand = !raw.endsWith("/")
    if (!expand || !tail) {
      const items = base ? Array.from(new Set([base, ...deduped])) : deduped
      return items.slice(0, 50)
    }

    const needle = tail.toLowerCase()
    const exact = deduped.filter((p) => getFilename(p).toLowerCase() === needle)
    const target = exact[0]
    if (!target) return deduped.slice(0, 50)

    const children = await match(target, "", 30)
    if (!active()) return []
    const items = Array.from(new Set([...deduped, ...children]))
    return (base ? Array.from(new Set([base, ...items])) : items).slice(0, 50)
  }
}

export function DialogSelectDirectory(props: DialogSelectDirectoryProps) {
  const sync = useGlobalSync()
  const sdk = useGlobalSDK()
  const layout = useLayout()
  const dialog = useDialog()
  const language = useLanguage()

  const [filter, setFilter] = createSignal("")
  let list: ListRef | undefined

  const missingBase = createMemo(() => !(sync.data.path.home || sync.data.path.directory))
  const [fallbackPath] = createResource(
    () => (missingBase() ? true : undefined),
    async () => {
      return sdk.client.path
        .get()
        .then((x) => x.data)
        .catch(() => undefined)
    },
    { initialValue: undefined },
  )

  const home = createMemo(() => sync.data.path.home || fallbackPath()?.home || "")
  const start = createMemo(
    () => sync.data.path.home || sync.data.path.directory || fallbackPath()?.home || fallbackPath()?.directory,
  )

  const directories = useDirectorySearch({
    sdk,
    home,
    start,
  })

  const recentProjects = createMemo(() => {
    const projects = layout.projects.list()
    const byProject = new Map<string, number>()

    for (const project of projects) {
      let at = 0
      const dirs = [project.worktree, ...(project.sandboxes ?? [])]
      for (const directory of dirs) {
        const sessions = sync.child(directory, { bootstrap: false })[0].session
        for (const session of sessions) {
          if (session.time.archived) continue
          const updated = session.time.updated ?? session.time.created
          if (updated > at) at = updated
        }
      }
      byProject.set(project.worktree, at)
    }

    return projects
      .map((project, index) => ({ project, at: byProject.get(project.worktree) ?? 0, index }))
      .sort((a, b) => b.at - a.at || a.index - b.index)
      .slice(0, 5)
      .map(({ project }) => {
        const row = toRow(project.worktree, home(), "recent")
        const name = project.name || getFilename(project.worktree)
        return {
          ...row,
          search: `${row.search}\n${name}`,
        }
      })
  })

  const items = async (value: string) => {
    const results = await directories(value)
    const directoryRows = results.map((absolute) => toRow(absolute, home(), "folders"))
    return uniqueRows([...recentProjects(), ...directoryRows])
  }

  const [activeTab, setActiveTab] = createSignal<"search" | "tree">("tree")
  const [selectedPath, setSelectedPath] = createSignal(start() || home())

  const roots = createMemo(() => {
    const list = []
    const homeDir = home()
    const startDir = start()
    if (homeDir) list.push({ name: "Home (User)", absolute: homeDir.replaceAll("\\", "/") })
    if (startDir && startDir !== homeDir) list.push({ name: "Start (Project)", absolute: startDir.replaceAll("\\", "/") })
    
    if (homeDir.match(/^[A-Za-z]:/)) {
      list.push({ name: "Local Disk (C:)", absolute: "C:/" })
      list.push({ name: "Local Disk (D:)", absolute: "D:/" })
    } else {
      list.push({ name: "Root (/) ", absolute: "/" })
    }
    const seen = new Set<string>()
    return list.filter(r => {
      const normalized = r.absolute.replaceAll("\\", "/")
      if (seen.has(normalized)) return false
      seen.add(normalized)
      return true
    })
  })

  function resolve(absolute: string) {
    props.onSelect(props.multiple ? [absolute] : absolute)
    dialog.close()
  }

  return (
    <Dialog title={props.title ?? language.t("command.project.open")}>
      <div class="flex items-center gap-x-2 border-b border-border-base pb-3 mb-3 shrink-0">
        <button
          type="button"
          class="px-4 py-1.5 rounded-lg text-14-medium transition"
          classList={{
            "bg-v2-background-bg-deep border border-border-base text-text-strong font-semibold shadow-sm": activeTab() === "tree",
            "text-text-weak hover:text-text-strong": activeTab() !== "tree"
          }}
          onClick={() => setActiveTab("tree")}
        >
          {language.t("dialog.directory.tab.tree") || "폴더 트리 탐색"}
        </button>
        <button
          type="button"
          class="px-4 py-1.5 rounded-lg text-14-medium transition"
          classList={{
            "bg-v2-background-bg-deep border border-border-base text-text-strong font-semibold shadow-sm": activeTab() === "search",
            "text-text-weak hover:text-text-strong": activeTab() !== "search"
          }}
          onClick={() => setActiveTab("search")}
        >
          {language.t("dialog.directory.tab.search") || "검색 및 직접 입력"}
        </button>
      </div>

      <Show when={activeTab() === "tree"}>
        <div class="flex flex-col gap-y-3 h-[420px] min-h-0">
          <div class="flex-1 overflow-y-auto border border-border-base rounded-lg bg-v2-background-bg-deep no-scrollbar p-2 flex flex-col gap-y-0.5">
            <For each={roots()}>
              {(root) => (
                <FolderTreeNode
                  name={root.name}
                  absolute={root.absolute}
                  level={0}
                  selectedPath={selectedPath()}
                  onSelect={setSelectedPath}
                  sdk={sdk}
                />
              )}
            </For>
          </div>
          
          <div class="flex flex-col gap-y-2 shrink-0">
            <div class="flex items-center gap-x-2 bg-background-base border border-border-base p-2 rounded-lg">
              <span class="text-12-medium text-text-weak whitespace-nowrap">선택된 경로:</span>
              <input
                type="text"
                class="flex-1 bg-transparent border-0 text-14-regular text-text-strong focus:outline-none"
                value={selectedPath()}
                onInput={(e) => setSelectedPath(e.currentTarget.value)}
              />
            </div>
            <div class="flex justify-end gap-x-2">
              <Button size="large" variant="neutral" onClick={() => dialog.close()}>
                {language.t("common.cancel") || "취소"}
              </Button>
              <Button size="large" onClick={() => resolve(selectedPath())} disabled={!selectedPath()}>
                {language.t("common.select") || "선택 완료"}
              </Button>
            </div>
          </div>
        </div>
      </Show>

      <Show when={activeTab() === "search"}>
        <List
          search={{ placeholder: language.t("dialog.directory.search.placeholder"), autofocus: true }}
          emptyMessage={language.t("dialog.directory.empty")}
          loadingMessage={language.t("common.loading")}
          items={items}
          key={(x) => x.absolute}
          filterKeys={["search"]}
          groupBy={(item) => item.group}
          sortGroupsBy={(a, b) => {
            if (a.category === b.category) return 0
            return a.category === "recent" ? -1 : 1
          }}
          groupHeader={(group) =>
            group.category === "recent" ? language.t("home.recentProjects") : language.t("command.project.open")
          }
          ref={(r) => (list = r)}
          onFilter={(value) => setFilter(cleanInput(value))}
          onKeyEvent={(e, item) => {
            if (e.key !== "Tab") return
            if (e.shiftKey) return
            if (!item) return

            e.preventDefault()
            e.stopPropagation()

            const value = displayPath(item.absolute, filter(), home())
            list?.setFilter(value.endsWith("/") ? value : value + "/")
          }}
          onSelect={(path) => {
            if (!path) return
            resolve(path.absolute)
          }}
        >
          {(item) => {
            const path = displayPath(item.absolute, filter(), home())
            if (path === "~") {
              return (
                <div class="w-full flex items-center justify-between rounded-md">
                  <div class="flex items-center gap-x-3 grow min-w-0">
                    <FileIcon node={{ path: item.absolute, type: "directory" }} class="shrink-0 size-4" />
                    <div class="flex items-center text-14-regular min-w-0">
                      <span class="text-text-strong whitespace-nowrap">~</span>
                      <span class="text-text-weak whitespace-nowrap">/</span>
                    </div>
                  </div>
                </div>
              )
            }
            return (
              <div class="w-full flex items-center justify-between rounded-md">
                <div class="flex items-center gap-x-3 grow min-w-0">
                  <FileIcon node={{ path: item.absolute, type: "directory" }} class="shrink-0 size-4" />
                  <div class="flex items-center text-14-regular min-w-0">
                    <span class="text-text-weak whitespace-nowrap overflow-hidden overflow-ellipsis truncate min-w-0">
                      {getDirectory(path)}
                    </span>
                    <span class="text-text-strong whitespace-nowrap">{getFilename(path)}</span>
                    <span class="text-text-weak whitespace-nowrap">/</span>
                  </div>
                </div>
              </div>
            )
          }}
        </List>
      </Show>
    </Dialog>
  )
}
