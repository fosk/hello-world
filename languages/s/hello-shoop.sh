#!/bin/sh
# Shell Object-Oriented Programming library
. /usr/share/shoop/shoop.sh

OBJECT . new GREETER
GREETER . text : ' echo "Hello, world!" '
GREETER . text
