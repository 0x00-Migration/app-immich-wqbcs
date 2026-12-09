/*
 * pgpathshim —— 把 PostgreSQL 的编译期绝对路径重定向到随包目录。
 *
 * 背景：官方 Debian 版 PG 把 datadir 与 pkglibdir 编译死为
 *   /usr/share/postgresql 与 /usr/lib/postgresql/14
 * 而 Dopame 上应用不能往 /usr 写。本垫片在用户态拦截文件系统调用，把这两个前缀
 * 改写到 $PG_SHIM_ROOT 之下，无需 root、无需 mount、无需 ptrace。
 *
 * 用法：
 *   LD_PRELOAD=./libpgpathshim.so PG_SHIM_ROOT=/path/to/vendor/pg postgres ...
 *   PG_SHIM_ROOT 下需存在 usr/share/postgresql 与 usr/lib/postgresql/14
 *
 * 只重写读路径；不改变任何写语义，不做路径穿越判断（调用方全是我们自己的进程）。
 */
#define _GNU_SOURCE
#include <dlfcn.h>
#include <errno.h>
#include <fcntl.h>
#include <stdarg.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/stat.h>
#include <sys/types.h>
#include <dirent.h>

#define MAX_PATH 4096

static const char *kFrom[] = {
    "/usr/share/postgresql",
    "/usr/lib/postgresql/14",
};
#define FROM_COUNT (sizeof(kFrom) / sizeof(kFrom[0]))

static __thread char tls_buf[MAX_PATH];

/* 把 path 改写进 tls_buf；不需要改写时返回原指针。线程安全（每线程一个缓冲）。 */
static const char *rewrite(const char *path) {
    if (path == NULL || path[0] != '/') return path;

    const char *root = getenv("PG_SHIM_ROOT");
    if (root == NULL || root[0] == '\0') return path;

    for (size_t i = 0; i < FROM_COUNT; i++) {
        const size_t n = strlen(kFrom[i]);
        if (strncmp(path, kFrom[i], n) != 0) continue;
        /* 必须是完整目录前缀：下一个字符是结尾或 '/' */
        if (path[n] != '\0' && path[n] != '/') continue;

        const int written = snprintf(tls_buf, sizeof(tls_buf), "%s%s", root, path);
        if (written < 0 || (size_t)written >= sizeof(tls_buf)) return path;
        return tls_buf;
    }
    return path;
}

/* ---------- 函数指针 ---------- */
#define REAL(name) \
    static __typeof__(name) *real_##name; \
    if (real_##name == NULL) real_##name = (__typeof__(name) *)dlsym(RTLD_NEXT, #name);

int open(const char *path, int flags, ...) {
    mode_t mode = 0;
    if (flags & O_CREAT) {
        va_list ap;
        va_start(ap, flags);
        mode = (mode_t)va_arg(ap, int);
        va_end(ap);
    }
    REAL(open)
    return real_open(rewrite(path), flags, mode);
}

int open64(const char *path, int flags, ...) {
    mode_t mode = 0;
    if (flags & O_CREAT) {
        va_list ap;
        va_start(ap, flags);
        mode = (mode_t)va_arg(ap, int);
        va_end(ap);
    }
    REAL(open64)
    return real_open64(rewrite(path), flags, mode);
}

int openat(int dirfd, const char *path, int flags, ...) {
    mode_t mode = 0;
    if (flags & O_CREAT) {
        va_list ap;
        va_start(ap, flags);
        mode = (mode_t)va_arg(ap, int);
        va_end(ap);
    }
    REAL(openat)
    return real_openat(dirfd, rewrite(path), flags, mode);
}

FILE *fopen(const char *path, const char *mode) {
    REAL(fopen)
    return real_fopen(rewrite(path), mode);
}

FILE *fopen64(const char *path, const char *mode) {
    REAL(fopen64)
    return real_fopen64(rewrite(path), mode);
}

int stat(const char *path, struct stat *buf) {
    REAL(stat)
    return real_stat(rewrite(path), buf);
}

int lstat(const char *path, struct stat *buf) {
    REAL(lstat)
    return real_lstat(rewrite(path), buf);
}

int stat64(const char *path, struct stat64 *buf) {
    REAL(stat64)
    return real_stat64(rewrite(path), buf);
}

int lstat64(const char *path, struct stat64 *buf) {
    REAL(lstat64)
    return real_lstat64(rewrite(path), buf);
}

int access(const char *path, int mode) {
    REAL(access)
    return real_access(rewrite(path), mode);
}

int faccessat(int dirfd, const char *path, int mode, int flags) {
    REAL(faccessat)
    return real_faccessat(dirfd, rewrite(path), mode, flags);
}

DIR *opendir(const char *path) {
    REAL(opendir)
    return real_opendir(rewrite(path));
}

char *realpath(const char *path, char *resolved) {
    REAL(realpath)
    return real_realpath(rewrite(path), resolved);
}

ssize_t readlink(const char *path, char *buf, size_t size) {
    REAL(readlink)
    return real_readlink(rewrite(path), buf, size);
}