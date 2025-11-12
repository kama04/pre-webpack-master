import $ from 'jquery'
import '@css/style.css'
import Post from '@model/post'
import data from '@assets/data'
import logo from '@assets/icon-square-big.png'
import xml from '@assets/data.xml'
import csv from '@/assets/data.csv'


const post = new Post('Webpack Post Title', logo);
$('pre').html(post.toString())

console.log('JSON data' , data)
console.log('XML:', xml)
console.log('CSV:', csv)