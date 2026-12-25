require 'camping'

Camping.goes :Hello

module Hello::Controllers
  class Index < R '/'
    def get
      'Hello, world!'
    end
  end
end
