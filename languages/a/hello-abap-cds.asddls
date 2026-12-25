define view entity Z_Hello
  as select from t000
{
  key mandt,
      'Hello, world!' as Greeting
}
