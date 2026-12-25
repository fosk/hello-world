import Test.Hspec

main :: IO ()
main = hspec $
  describe "Hello, world!" $
    it "is a greeting" $
      length "Hello, world!" `shouldBe` 13
