"""Initial migration baseline. Application tables will be added in later milestones."""

from alembic import op

revision = "0001_initial"
down_revision = None
branch_labels = None
depends_on = None


def upgrade() -> None:
    # No domain tables in Milestone 1. This establishes the migration baseline.
    pass


def downgrade() -> None:
    pass
