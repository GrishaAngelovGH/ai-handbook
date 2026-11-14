### 9.2 Tool permissions

Not every tool should have unrestricted access.

For example:

- Reading source files is generally low risk.
- Editing source files changes the project.
- Running commands can have broader consequences.
- Deleting database records can be destructive.
- Deploying to production can affect real users.

This is why permissions and approval mechanisms matter.

An agent should only receive the access required to perform its responsibilities.