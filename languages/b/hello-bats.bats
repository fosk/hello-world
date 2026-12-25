#!/usr/bin/env bats

@test "greeting" {
  echo 'Hello, world!' >&3
}
