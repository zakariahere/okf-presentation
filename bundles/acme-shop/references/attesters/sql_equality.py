"""Toy attester (deterministic, no LLM): the SQL that ran must equal the sanctioned SQL.

Usage: python sql_equality.py <computation.md> <receipt.json>
Receipt: {"query_id": "...", "executed_sql": "...", "result": ...}
"""
import json, re, sys


def sanctioned_sql(md_path):
    text = open(md_path, encoding="utf-8").read()
    body = text.split("---", 2)[2]
    section = body.split("# Computation", 1)[1]
    return re.search(r"```[a-z]*\n(.*?)```", section, re.S).group(1)


def norm(sql):
    return " ".join(sql.split()).rstrip(";").lower()


def attest(md_path, receipt):
    if norm(sanctioned_sql(md_path)) == norm(receipt.get("executed_sql", "")):
        return {"ok": True, "reason": f"query {receipt.get('query_id')} ran the sanctioned SQL"}
    return {"ok": False, "reason": "executed SQL differs from the sanctioned computation"}


if __name__ == "__main__":
    receipt = json.load(open(sys.argv[2], encoding="utf-8"))
    print(json.dumps(attest(sys.argv[1], receipt)))
