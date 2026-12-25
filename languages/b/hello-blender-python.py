import bpy

text = bpy.data.curves.new(name="Hello", type="FONT")
text.body = "Hello, world!"
bpy.context.collection.objects.link(bpy.data.objects.new("Hello", text))
