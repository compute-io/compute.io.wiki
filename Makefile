
#############
# VARIABLES #


# MAIN LIBRARY #

LIB ?= compute.io


# NOTES #

NOTES ?= 'TODO|FIXME|WARNING|HACK|NOTE'


# FILES #

# Source files:
SOURCES ?= lib/*.js



###########
# TARGETS #


# NOTES #

.PHONY: notes

notes:
	grep -Ern $(NOTES) $(SOURCES)



# INSTALL #

.PHONY: install

install: install-node

# Install node dependencies:
.PHONY: install-node

install-node:
	npm install



# UPDATE #

.PHONY: update

update: update-lib

# Update the main library:
.PHONY: update-lib

update-lib:
	npm uninstall $(LIB) --save
	npm install $(LIB) --save



# CLEAN #

.PHONY: clean

clean: clean-node

# Remove node dependencies:
.PHONY: clean-node

clean-node:
	rm -rf node_modules
