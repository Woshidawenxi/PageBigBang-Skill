import unittest
from app import build, prepare, apply


class BlockMappingTests(unittest.TestCase):
    def setUp(self):
        self.source = "<main>🎈\r\n<h1>Title</h1><p>Body</p></main>"
        self.blocks, self.preview, _ = build(self.source)

    def batch(self, tags):
        return prepare(self.source, self.blocks, [
            dict(id=key, comment="change", move=[3, 4], images=[])
            for key, (_, _, tag) in self.blocks.items() if tag in tags
        ])[0]

    def test_unrelated_bytes_survive(self):
        request = self.batch({"h1", "p"})
        edits = [dict(id=b["id"], replacement=b["source"].replace("Title","New").replace("Body","Copy")) for b in request["blocks"]]
        self.assertEqual(apply(self.source, self.blocks, request, edits), self.source.replace("Title","New").replace("Body","Copy"))
        self.assertNotIn("data-pbb", self.source)
        self.assertIn("data-pbb", self.preview)

    def test_overlapping_edits_rejected(self):
        with self.assertRaises(ValueError):
            self.batch({"main","h1"})

    def test_incomplete_response_rejected(self):
        with self.assertRaises(ValueError):
            apply(self.source,self.blocks,self.batch({"h1","p"}),[])

    def test_wrong_outer_element_rejected(self):
        request=self.batch({"p"})
        with self.assertRaises(ValueError):
            apply(self.source,self.blocks,request,[dict(id=request["blocks"][0]["id"],replacement="<h1>Text</h1>")])

    def test_image_mapping(self):
        key=next(k for k,v in self.blocks.items() if v[2]=="h1")
        request,images=prepare(self.source,self.blocks,[dict(id=key,comment="看截图",move=[2,3],images=["data:image/png;base64,AQID"])])
        self.assertEqual(images,[(request["blocks"][0]["images"][0],bytes([1,2,3]))])
        self.assertEqual(request["blocks"][0]["source"],"<h1>Title</h1>")


class ReorderTests(unittest.TestCase):
    def test_reorder_after_text_edit(self):
        source="<main><article>A</article> <!-- gap --> <article>B</article></main>"
        blocks,_,_=build(source)
        slots=[k for k,b in blocks.items() if b[2]=="article"]
        notes=[dict(id=slots[0],comment="A2",move=[0,0])]
        request,_=prepare(source,blocks,notes,[dict(slots=slots,sequence=slots[::-1])])
        result=apply(source,blocks,request,[dict(id=slots[0],replacement="<article>A2</article>")])
        self.assertEqual(result,"<main><article>B</article> <!-- gap --> <article>A2</article></main>")

    def test_cannot_move_across_containers(self):
        source="<div><article>A</article></div><div><article>B</article></div>"
        blocks,_,_=build(source)
        slots=[k for k,b in blocks.items() if b[2]=="article"]
        request,_=prepare(source,blocks,[],[dict(slots=slots,sequence=slots[::-1])])
        with self.assertRaises(ValueError):
            apply(source,blocks,request,[])


if __name__ == "__main__":
    unittest.main()
