import { View, Text, ScrollView, Button } from 'react-native';
import Header from './header'
import Product from './product'


function ProductWrapper({ navigation }) {

  const products = [
    {
      name: "Mobile",
      price: 30000,
      sold: 3,
      remaining: 4
    },
    {
      name: "Laptop",
      price: 40000,
      sold: 10,
      remaining: 2
    },
    {
      name: "Watch",
      price: 3000,
      sold: 20,
      remaining: 1
    },
    {
      name: "AirPods",
      price: 5000,
      sold: 3,
      remaining: 10
    }

  ]

  return (


    <View style={{ flex: 1, backgroundColor: 'white' }}>


      <View style={{ marginTop: 50, margin: 10, backgroundColor: 'green' }}>

        

        {
          <Header length={products.length} navigation={navigation} />
        }

        {
          products.map((item) =>
            <Product item={item} />
          )
        }



      </View>


    </View>


  );
}



export default ProductWrapper;
