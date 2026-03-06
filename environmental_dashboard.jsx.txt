import { useState, useMemo } from "react";
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer, Cell, PieChart, Pie,
  RadarChart, PolarGrid, PolarAngleAxis, Radar, ScatterChart,
  Scatter, ZAxis
} from "recharts";

// ─── FOREST DATA ─────────────────────────────────────────────────────────────
const FOREST_DATA = [{"country":"Afghanistan","values":[1208.44,1208.44,1208.44,1208.44,1208.44],"proportion":1.85},{"country":"Albania","values":[788.8,769.3,782.07,789.19,788.9],"proportion":28.79},{"country":"Algeria","values":[1667.0,1579.0,1918.0,1956.0,1949.0],"proportion":0.82},{"country":"American Samoa","values":[18.07,17.73,17.43,17.28,17.13],"proportion":85.65},{"country":"Angola","values":[79262.78,77708.61,72158.0,69382.69,66607.38],"proportion":53.43},{"country":"Argentina","values":[35204.0,33378.0,30214.0,29097.0,28573.0],"proportion":10.44},{"country":"Australia","values":[133882.2,131814.1,129546.1,133094.5,134005.1],"proportion":17.44},{"country":"Austria","values":[3775.67,3838.14,3863.2,3881.19,3899.15],"proportion":47.25},{"country":"Azerbaijan","values":[944.74,987.22,1032.49,1077.89,1131.77],"proportion":13.69},{"country":"Belarus","values":[7780.0,8273.0,8630.0,8633.5,8767.6],"proportion":43.19},{"country":"Belize","values":[1600.03,1459.3,1391.39,1332.83,1277.05],"proportion":55.99},{"country":"Benin","values":[4835.15,4135.15,3635.15,3385.15,3135.15],"proportion":27.8},{"country":"Bhutan","values":[2506.72,2606.0,2705.29,2715.18,2725.08],"proportion":71.49},{"country":"Bolivia (Plurinational State of)","values":[57804.72,55101.39,53086.01,52027.22,50833.76],"proportion":46.92},{"country":"Botswana","values":[18803.7,17620.7,16437.7,15846.2,15254.7],"proportion":26.92},{"country":"Brazil","values":[588898.0,551088.6,511580.7,503884.8,496619.6],"proportion":59.42},{"country":"Bulgaria","values":[3327.0,3375.0,3737.0,3833.0,3893.0],"proportion":35.86},{"country":"Burkina Faso","values":[7716.6,7216.5,6716.5,6466.4,6216.4],"proportion":22.72},{"country":"Cambodia","values":[11004.79,10781.0,10589.23,8846.82,8068.37],"proportion":45.71},{"country":"Cameroon","values":[22500.0,21597.49,20900.48,20620.48,20340.48],"proportion":43.03},{"country":"Canada","values":[348272.93,347801.97,347322.21,347115.71,346928.1],"proportion":38.15},{"country":"Central African Republic","values":[23203.0,22903.0,22603.0,22453.0,22303.0],"proportion":35.8},{"country":"Chad","values":[6730.0,6353.0,5530.0,4890.0,4313.0],"proportion":3.43},{"country":"Chile","values":[15246.05,15817.06,16725.26,17596.08,18210.7],"proportion":24.49},{"country":"China","values":[157140.59,177000.55,200610.38,210294.25,219978.18],"proportion":23.34},{"country":"Colombia","values":[64958.14,62735.5,60807.79,60134.66,59141.91],"proportion":53.31},{"country":"Congo","values":[22315.0,22195.0,22075.0,22015.0,21946.0],"proportion":64.26},{"country":"Costa Rica","values":[2907.4,2857.22,2871.2,2953.03,3034.87],"proportion":59.44},{"country":"Côte d'Ivoire","values":[7850.86,5094.45,3965.58,3401.15,2836.71],"proportion":8.92},{"country":"Croatia","values":[1850.0,1885.0,1920.0,1922.0,1939.11],"proportion":34.65},{"country":"Cuba","values":[2058.0,2435.0,2932.0,3184.0,3242.0],"proportion":31.17},{"country":"Czechia","values":[2629.42,2637.29,2657.38,2668.39,2677.09],"proportion":34.67},{"country":"Democratic Republic of the Congo","values":[150629.0,143899.0,137169.0,131662.12,126155.24],"proportion":55.65},{"country":"Dominican Republic","values":[1594.89,1972.47,2073.12,2103.65,2144.1],"proportion":44.38},{"country":"Ecuador","values":[14632.21,13730.5,13028.19,12819.18,12497.83],"proportion":50.32},{"country":"Estonia","values":[2205.9,2238.89,2336.02,2421.01,2438.4],"proportion":56.09},{"country":"Ethiopia","values":[19258.5,18528.5,17798.5,17433.5,17068.5],"proportion":15.24},{"country":"Finland","values":[21875.33,22445.64,22242.0,22409.0,22409.0],"proportion":73.74},{"country":"France","values":[14436.0,15288.0,16419.0,16836.0,17253.0],"proportion":31.51},{"country":"French Guiana","values":[8125.0,8079.44,8036.5,8020.0,8002.85],"proportion":97.36},{"country":"Gabon","values":[23761.62,23700.0,23649.41,23590.0,23530.6],"proportion":91.32},{"country":"Germany","values":[11300.0,11354.0,11409.0,11419.0,11419.0],"proportion":32.73},{"country":"Ghana","values":[9924.26,8848.61,7942.93,7880.44,7985.71],"proportion":35.1},{"country":"Guatemala","values":[4781.2,4209.2,3722.6,3585.8,3527.8],"proportion":32.92},{"country":"Guinea","values":[7276.0,6929.0,6569.0,6389.0,6189.0],"proportion":25.19},{"country":"Guyana","values":[18602.15,18564.22,18519.81,18461.36,18415.34],"proportion":93.55},{"country":"Honduras","values":[6987.78,6778.27,6575.47,6463.83,6359.26],"proportion":56.83},{"country":"Hungary","values":[1813.9,1921.17,2046.39,2060.82,2053.01],"proportion":22.68},{"country":"India","values":[63938.0,67591.0,69496.0,70828.0,72160.0],"proportion":24.27},{"country":"Indonesia","values":[118545.0,101280.0,99659.2,95027.9,92133.2],"proportion":49.07},{"country":"Italy","values":[7589.75,8369.25,9028.04,9297.08,9566.13],"proportion":32.52},{"country":"Japan","values":[24950.0,24876.0,24966.0,24944.0,24935.0],"proportion":68.4},{"country":"Kenya","values":[3858.54,3961.19,3616.34,3522.41,3611.09],"proportion":6.34},{"country":"Lao People's Democratic Republic","values":[17843.0,17425.0,16940.5,16768.0,16595.5],"proportion":71.9},{"country":"Latvia","values":[3173.0,3241.0,3372.12,3391.44,3410.79],"proportion":54.85},{"country":"Liberia","values":[8525.24,8222.64,7920.04,7768.74,7617.44],"proportion":79.08},{"country":"Madagascar","values":[13693.45,13030.67,12561.98,12495.89,12429.81],"proportion":21.36},{"country":"Malawi","values":[3501.7,3081.7,2661.7,2451.7,2241.7],"proportion":23.78},{"country":"Malaysia","values":[20618.5,19691.35,18947.65,19464.22,19114.04],"proportion":58.18},{"country":"Mexico","values":[70591.65,68381.35,66943.31,66330.91,65692.08],"proportion":33.79},{"country":"Mongolia","values":[14352.0,14263.9,14183.9,14178.33,14172.78],"proportion":9.12},{"country":"Mozambique","values":[43378.0,41188.0,38972.14,37940.0,36743.76],"proportion":46.73},{"country":"Myanmar","values":[39218.48,34868.11,31441.0,29992.44,28543.89],"proportion":43.71},{"country":"Nepal","values":[5672.0,5780.76,5962.03,5962.03,5962.03],"proportion":41.59},{"country":"New Zealand","values":[9372.27,9850.44,9848.12,9846.61,9892.59],"proportion":37.57},{"country":"Nicaragua","values":[6399.32,5399.32,4188.15,3907.53,3407.53],"proportion":28.32},{"country":"Nigeria","values":[26526.09,24893.04,23259.98,22443.45,21626.95],"proportion":23.75},{"country":"Norway","values":[12132.0,12113.0,12102.0,12141.0,12180.0],"proportion":40.05},{"country":"Pakistan","values":[4986.79,4511.26,4093.73,3932.6,3725.9],"proportion":4.83},{"country":"Panama","values":[4607.4,4442.14,4327.99,4270.91,4213.84],"proportion":56.68},{"country":"Papua New Guinea","values":[36399.68,36277.97,36178.89,36024.42,35855.76],"proportion":79.18},{"country":"Paraguay","values":[25545.86,22991.65,19570.21,17498.94,16102.26],"proportion":40.53},{"country":"Peru","values":[76448.54,75297.83,74049.8,73194.53,72330.37],"proportion":56.51},{"country":"Philippines","values":[7778.81,7309.26,6839.72,7014.15,7188.59],"proportion":24.11},{"country":"Poland","values":[8882.0,9059.0,9329.0,9420.0,9483.0],"proportion":30.97},{"country":"Romania","values":[6371.0,6366.0,6515.0,6900.96,6929.05],"proportion":30.12},{"country":"Russian Federation","values":[808949.9,809268.5,815135.6,814930.46,815311.6],"proportion":49.78},{"country":"Senegal","values":[9303.16,8853.16,8468.16,8268.16,8068.16],"proportion":41.91},{"country":"Solomon Islands","values":[2544.91,2537.6,2530.28,2526.62,2522.97],"proportion":90.14},{"country":"Somalia","values":[8282.5,7515.0,6747.5,6363.75,5980.0],"proportion":9.53},{"country":"South Africa","values":[18142.09,17778.09,17414.09,17232.09,17050.09],"proportion":14.06},{"country":"Spain","values":[13904.66,17093.93,18545.34,18551.18,18572.17],"proportion":37.17},{"country":"Sudan","values":[23570.31,21826.16,20081.17,19209.93,18359.55],"proportion":9.84},{"country":"Suriname","values":[15377.63,15340.87,15299.86,15251.67,15196.29],"proportion":97.41},{"country":"Sweden","values":[28063.0,28163.0,28073.0,27980.0,27980.0],"proportion":68.69},{"country":"Tanzania","values":[57390.01,53670.01,49950.01,48090.0,45745.0],"proportion":51.64},{"country":"Thailand","values":[19361.0,18998.0,20073.0,20061.0,19873.0],"proportion":38.9},{"country":"Turkey","values":[19783.48,20148.35,21083.08,21630.3,22220.36],"proportion":28.87},{"country":"Uganda","values":[3575.47,3162.95,2750.42,2544.16,2337.9],"proportion":11.66},{"country":"United States of America","values":[302450.0,303536.0,308720.0,310095.0,309795.0],"proportion":33.87},{"country":"Uruguay","values":[798.0,1369.0,1731.3,1920.0,2031.0],"proportion":11.6},{"country":"Venezuela","values":[52026.0,49151.0,47505.0,46683.0,46230.9],"proportion":52.41},{"country":"Viet Nam","values":[9375.96,11784.1,13388.06,14061.86,14643.09],"proportion":47.23},{"country":"Zambia","values":[47412.0,47054.0,46696.0,45755.1,44814.03],"proportion":60.28},{"country":"Zimbabwe","values":[18826.68,18365.98,17905.28,17674.93,17444.58],"proportion":45.09}];

// ─── AIR & CLIMATE DATA ───────────────────────────────────────────────────────
const TOP15_SECTOR = [{"country":"China","year":"2014","total":12300200.0,"energy":9558575.0,"industry":1717012.0,"agriculture":829845.0,"waste":194768.0,"transport":827909.0,"energy_pct":77.7,"industry_pct":14.0,"agri_pct":6.7,"waste_pct":1.6},{"country":"United States of America","year":"2018","total":6676649.62,"energy":5547207.94,"industry":376501.56,"agriculture":618501.74,"waste":134438.38,"transport":1821574.7,"energy_pct":83.1,"industry_pct":5.6,"agri_pct":9.3,"waste_pct":2.0},{"country":"Russian Federation","year":"2018","total":2220122.95,"energy":1691360.43,"industry":148671.67,"agriculture":295827.0,"waste":84263.85,"transport":311083.62,"energy_pct":76.2,"industry_pct":6.7,"agri_pct":13.3,"waste_pct":3.8},{"country":"India","year":"2010","total":2100849.73,"energy":1228521.0,"industry":234050.0,"agriculture":620082.0,"waste":18196.73,"transport":231782.0,"energy_pct":58.5,"industry_pct":11.1,"agri_pct":29.5,"waste_pct":0.9},{"country":"Japan","year":"2018","total":1238342.71,"energy":1055289.0,"industry":72521.88,"agriculture":49803.0,"waste":20290.0,"transport":206742.0,"energy_pct":85.2,"industry_pct":5.9,"agri_pct":4.0,"waste_pct":1.6},{"country":"Brazil","year":"2016","total":1026660.5,"energy":439979.5,"industry":98000.0,"agriculture":431430.0,"waste":57251.0,"transport":219989.75,"energy_pct":42.9,"industry_pct":9.5,"agri_pct":42.0,"waste_pct":5.6},{"country":"Germany","year":"2018","total":858368.68,"energy":672217.47,"industry":63946.73,"agriculture":65561.0,"waste":23040.48,"transport":170716.96,"energy_pct":78.3,"industry_pct":7.4,"agri_pct":7.6,"waste_pct":2.7},{"country":"Canada","year":"2018","total":729349.27,"energy":586504.63,"industry":71601.39,"agriculture":59527.25,"waste":21716.0,"transport":186179.15,"energy_pct":80.4,"industry_pct":9.8,"agri_pct":8.2,"waste_pct":3.0},{"country":"Republic of Korea","year":"2018","total":693942.65,"energy":607714.38,"industry":59474.25,"agriculture":24226.0,"waste":17528.02,"transport":110467.0,"energy_pct":87.6,"industry_pct":8.6,"agri_pct":3.5,"waste_pct":2.5},{"country":"Mexico","year":"2015","total":683323.0,"energy":471483.0,"industry":53553.0,"agriculture":93823.0,"waste":64464.0,"transport":196476.0,"energy_pct":69.0,"industry_pct":7.8,"agri_pct":13.7,"waste_pct":9.4},{"country":"Australia","year":"2018","total":532439.83,"energy":416817.69,"industry":19696.88,"agriculture":83267.74,"waste":12657.52,"transport":101069.88,"energy_pct":78.3,"industry_pct":3.7,"agri_pct":15.6,"waste_pct":2.4},{"country":"Indonesia","year":"2017","total":521874.0,"energy":254497.0,"industry":59337.0,"agriculture":165920.0,"waste":42120.0,"transport":80808.0,"energy_pct":48.8,"industry_pct":11.4,"agri_pct":31.8,"waste_pct":8.1},{"country":"Saudi Arabia","year":"2018","total":682500.0,"energy":612000.0,"industry":59400.0,"agriculture":8100.0,"waste":3000.0,"transport":183600.0,"energy_pct":89.7,"industry_pct":8.7,"agri_pct":1.2,"waste_pct":0.4},{"country":"Turkey","year":"2018","total":520953.0,"energy":362428.0,"industry":45123.0,"agriculture":67283.0,"waste":46119.0,"transport":92154.0,"energy_pct":69.6,"industry_pct":8.7,"agri_pct":12.9,"waste_pct":8.9}];

const GAS_ALL = {"Albania":{"year":1990,"co2":3101.66,"ghg":4341.63,"ch4":1143.87,"n2o":96.1,"nox":17.85,"so2":0.57},"Antigua and Barbuda":{"year":1990,"co2":288.14,"ghg":388.63,"ch4":98.91,"n2o":1.58,"nox":null,"so2":2.83},"Argentina":{"year":2018,"co2":199354.57,"ghg":368940.59,"ch4":4659.46,"n2o":3007.29,"nox":1173.09,"so2":320.77},"Armenia":{"year":2018,"co2":5724.94,"ghg":8177.15,"ch4":119.16,"n2o":78.57,"nox":32.01,"so2":10.56},"Australia":{"year":2018,"co2":412584.62,"ghg":532439.83,"ch4":4220.24,"n2o":1892.32,"nox":1714.59,"so2":1005.87},"Austria":{"year":2018,"co2":64283.17,"ghg":79584.31,"ch4":508.94,"n2o":538.89,"nox":156.1,"so2":17.26},"Azerbaijan":{"year":2018,"co2":37072.21,"ghg":49918.23,"ch4":576.24,"n2o":213.98,"nox":95.56,"so2":63.43},"Bahrain":{"year":2018,"co2":33695.6,"ghg":36781.09,"ch4":183.54,"n2o":20.76,"nox":75.99,"so2":135.64},"Bangladesh":{"year":2012,"co2":63800.0,"ghg":200000.0,"ch4":3200.0,"n2o":800.0,"nox":null,"so2":null},"Belarus":{"year":2018,"co2":58879.77,"ghg":89567.74,"ch4":930.43,"n2o":583.97,"nox":271.73,"so2":64.95},"Belgium":{"year":2018,"co2":96827.78,"ghg":119004.36,"ch4":648.83,"n2o":660.18,"nox":275.07,"so2":37.16},"Belize":{"year":1994,"co2":851.33,"ghg":2613.48,"ch4":50.49,"n2o":23.75,"nox":4.73,"so2":0.58},"Bhutan":{"year":1994,"co2":421.5,"ghg":3049.59,"ch4":66.68,"n2o":22.16,"nox":1.41,"so2":0.12},"Bolivia (Plurinational State of)":{"year":2000,"co2":11700.0,"ghg":73800.0,"ch4":1900.0,"n2o":600.0,"nox":null,"so2":null},"Bosnia and Herzegovina":{"year":2013,"co2":23014.84,"ghg":30026.82,"ch4":325.06,"n2o":168.73,"nox":79.41,"so2":367.78},"Botswana":{"year":2000,"co2":4050.37,"ghg":14059.87,"ch4":230.02,"n2o":138.04,"nox":59.63,"so2":null},"Brazil":{"year":2016,"co2":439979.5,"ghg":1026660.5,"ch4":14700.0,"n2o":6900.0,"nox":null,"so2":null},"Bulgaria":{"year":2018,"co2":41928.82,"ghg":59133.27,"ch4":469.61,"n2o":331.07,"nox":165.62,"so2":495.31},"Burkina Faso":{"year":1994,"co2":1036.83,"ghg":19022.85,"ch4":404.76,"n2o":124.17,"nox":48.28,"so2":0.58},"Burundi":{"year":1994,"co2":322.55,"ghg":4696.09,"ch4":104.66,"n2o":27.22,"nox":9.49,"so2":0.12},"Cambodia":{"year":1994,"co2":3240.0,"ghg":17200.0,"ch4":500.0,"n2o":200.0,"nox":null,"so2":null},"Cameroon":{"year":1994,"co2":6028.12,"ghg":64040.18,"ch4":1489.97,"n2o":374.36,"nox":123.78,"so2":2.3},"Canada":{"year":2018,"co2":586504.63,"ghg":729349.27,"ch4":3700.6,"n2o":2038.51,"nox":2035.81,"so2":856.47},"Chile":{"year":2018,"co2":87050.0,"ghg":112075.0,"ch4":1290.0,"n2o":910.0,"nox":null,"so2":null},"China":{"year":2014,"co2":10274851.0,"ghg":12300200.0,"ch4":1124970.0,"n2o":609770.0,"nox":null,"so2":null},"Colombia":{"year":2010,"co2":75600.0,"ghg":224400.0,"ch4":4900.0,"n2o":1700.0,"nox":null,"so2":null},"Congo":{"year":2000,"co2":2043.88,"ghg":12019.25,"ch4":270.66,"n2o":72.84,"nox":26.42,"so2":0.87},"Costa Rica":{"year":2012,"co2":7900.0,"ghg":17900.0,"ch4":400.0,"n2o":200.0,"nox":null,"so2":null},"Croatia":{"year":2018,"co2":19078.23,"ghg":24180.86,"ch4":196.87,"n2o":163.87,"nox":70.58,"so2":20.48},"Cuba":{"year":2010,"co2":37600.0,"ghg":49200.0,"ch4":900.0,"n2o":200.0,"nox":null,"so2":null},"Cyprus":{"year":2018,"co2":7028.37,"ghg":8700.06,"ch4":54.51,"n2o":49.65,"nox":17.28,"so2":11.26},"Czechia":{"year":2018,"co2":112516.24,"ghg":133820.08,"ch4":671.69,"n2o":618.65,"nox":292.77,"so2":261.09},"Denmark":{"year":2018,"co2":36208.94,"ghg":50038.27,"ch4":475.39,"n2o":358.21,"nox":130.49,"so2":11.38},"Dominican Republic":{"year":2010,"co2":21200.0,"ghg":29100.0,"ch4":500.0,"n2o":200.0,"nox":null,"so2":null},"Ecuador":{"year":2000,"co2":23800.0,"ghg":57900.0,"ch4":1100.0,"n2o":600.0,"nox":null,"so2":null},"Egypt":{"year":2015,"co2":220900.0,"ghg":311900.0,"ch4":4000.0,"n2o":1200.0,"nox":null,"so2":null},"El Salvador":{"year":2000,"co2":6100.0,"ghg":14700.0,"ch4":300.0,"n2o":200.0,"nox":null,"so2":null},"Estonia":{"year":2018,"co2":13980.32,"ghg":21045.84,"ch4":152.08,"n2o":82.98,"nox":65.94,"so2":50.09},"Ethiopia":{"year":2013,"co2":12800.0,"ghg":166300.0,"ch4":4300.0,"n2o":1000.0,"nox":null,"so2":null},"Finland":{"year":2018,"co2":42565.32,"ghg":56558.28,"ch4":289.85,"n2o":323.42,"nox":159.29,"so2":44.97},"France":{"year":2018,"co2":327459.62,"ghg":443876.15,"ch4":2481.06,"n2o":2673.39,"nox":979.95,"so2":149.14},"Georgia":{"year":1994,"co2":5540.77,"ghg":17213.9,"ch4":358.33,"n2o":108.08,"nox":46.7,"so2":15.65},"Germany":{"year":2018,"co2":755362.34,"ghg":858368.68,"ch4":1954.02,"n2o":1949.11,"nox":1299.38,"so2":237.24},"Ghana":{"year":2000,"co2":7900.0,"ghg":34700.0,"ch4":800.0,"n2o":300.0,"nox":null,"so2":null},"Greece":{"year":2018,"co2":68413.7,"ghg":90637.2,"ch4":661.96,"n2o":500.97,"nox":228.46,"so2":205.74},"Guatemala":{"year":2000,"co2":11700.0,"ghg":42800.0,"ch4":800.0,"n2o":500.0,"nox":null,"so2":null},"Honduras":{"year":2000,"co2":9600.0,"ghg":29100.0,"ch4":600.0,"n2o":300.0,"nox":null,"so2":null},"Hungary":{"year":2018,"co2":53087.27,"ghg":66765.17,"ch4":539.85,"n2o":461.62,"nox":176.91,"so2":35.3},"Iceland":{"year":2018,"co2":3680.66,"ghg":4870.69,"ch4":37.87,"n2o":29.56,"nox":21.82,"so2":5.08},"India":{"year":2010,"co2":2008028.0,"ghg":2100849.73,"ch4":null,"n2o":null,"nox":null,"so2":null},"Indonesia":{"year":2017,"co2":null,"ghg":521874.0,"ch4":null,"n2o":null,"nox":null,"so2":null},"Iran (Islamic Republic of)":{"year":2010,"co2":563100.0,"ghg":724900.0,"ch4":9500.0,"n2o":2700.0,"nox":null,"so2":null},"Iraq":{"year":2010,"co2":145000.0,"ghg":175900.0,"ch4":2000.0,"n2o":700.0,"nox":null,"so2":null},"Ireland":{"year":2018,"co2":37534.13,"ghg":60614.64,"ch4":848.7,"n2o":578.58,"nox":106.07,"so2":23.28},"Israel":{"year":2018,"co2":64016.68,"ghg":81375.73,"ch4":501.41,"n2o":275.35,"nox":144.47,"so2":46.66},"Italy":{"year":2018,"co2":330540.78,"ghg":428293.06,"ch4":2437.51,"n2o":2051.3,"nox":893.12,"so2":112.46},"Jamaica":{"year":2000,"co2":10200.0,"ghg":12300.0,"ch4":200.0,"n2o":100.0,"nox":null,"so2":null},"Japan":{"year":2018,"co2":1135688.0,"ghg":1238342.71,"ch4":1606.02,"n2o":1724.44,"nox":3064.74,"so2":768.45},"Jordan":{"year":2006,"co2":19800.0,"ghg":26000.0,"ch4":400.0,"n2o":200.0,"nox":null,"so2":null},"Kazakhstan":{"year":2017,"co2":228400.0,"ghg":307800.0,"ch4":4800.0,"n2o":1600.0,"nox":null,"so2":null},"Kenya":{"year":2015,"co2":13700.0,"ghg":75700.0,"ch4":1600.0,"n2o":700.0,"nox":null,"so2":null},"Kuwait":{"year":2010,"co2":91800.0,"ghg":107300.0,"ch4":1400.0,"n2o":400.0,"nox":null,"so2":null},"Latvia":{"year":2018,"co2":8037.0,"ghg":12256.27,"ch4":105.54,"n2o":103.56,"nox":52.7,"so2":4.93},"Lebanon":{"year":2000,"co2":21400.0,"ghg":26500.0,"ch4":400.0,"n2o":200.0,"nox":null,"so2":null},"Lithuania":{"year":2018,"co2":13944.48,"ghg":22660.19,"ch4":204.09,"n2o":205.88,"nox":82.18,"so2":15.75},"Luxembourg":{"year":2018,"co2":9066.53,"ghg":10974.38,"ch4":52.39,"n2o":52.38,"nox":37.79,"so2":1.58},"Malaysia":{"year":2014,"co2":248600.0,"ghg":328700.0,"ch4":4900.0,"n2o":1400.0,"nox":null,"so2":null},"Maldives":{"year":2011,"co2":1221.61,"ghg":1270.97,"ch4":3.02,"n2o":3.26,"nox":null,"so2":null},"Malta":{"year":2018,"co2":2196.79,"ghg":2636.2,"ch4":12.91,"n2o":13.49,"nox":9.44,"so2":6.91},"Mauritius":{"year":2010,"co2":4100.0,"ghg":5700.0,"ch4":100.0,"n2o":100.0,"nox":null,"so2":null},"Mexico":{"year":2015,"co2":471483.0,"ghg":683323.0,"ch4":7500.0,"n2o":3600.0,"nox":null,"so2":null},"Moldova":{"year":2018,"co2":8783.0,"ghg":13265.0,"ch4":146.0,"n2o":116.0,"nox":37.0,"so2":6.0},"Mongolia":{"year":2014,"co2":20900.0,"ghg":34100.0,"ch4":600.0,"n2o":400.0,"nox":null,"so2":null},"Morocco":{"year":2010,"co2":55800.0,"ghg":89800.0,"ch4":1600.0,"n2o":700.0,"nox":null,"so2":null},"Mozambique":{"year":2000,"co2":2800.0,"ghg":36400.0,"ch4":900.0,"n2o":300.0,"nox":null,"so2":null},"Myanmar":{"year":2000,"co2":12300.0,"ghg":66100.0,"ch4":1700.0,"n2o":500.0,"nox":null,"so2":null},"Nepal":{"year":2000,"co2":4600.0,"ghg":30300.0,"ch4":700.0,"n2o":300.0,"nox":null,"so2":null},"Netherlands":{"year":2018,"co2":159421.78,"ghg":188951.36,"ch4":1117.16,"n2o":947.25,"nox":417.29,"so2":46.27},"New Zealand":{"year":2018,"co2":36659.69,"ghg":80302.67,"ch4":1533.79,"n2o":895.76,"nox":178.85,"so2":49.55},"Nicaragua":{"year":2000,"co2":4500.0,"ghg":23500.0,"ch4":600.0,"n2o":300.0,"nox":null,"so2":null},"Nigeria":{"year":2010,"co2":97600.0,"ghg":252500.0,"ch4":6800.0,"n2o":1100.0,"nox":null,"so2":null},"Norway":{"year":2018,"co2":40997.83,"ghg":52396.73,"ch4":310.56,"n2o":357.51,"nox":181.56,"so2":14.52},"Oman":{"year":2010,"co2":52400.0,"ghg":64400.0,"ch4":900.0,"n2o":200.0,"nox":null,"so2":null},"Pakistan":{"year":2015,"co2":171600.0,"ghg":402000.0,"ch4":8300.0,"n2o":2200.0,"nox":null,"so2":null},"Peru":{"year":2000,"co2":40000.0,"ghg":91800.0,"ch4":1500.0,"n2o":900.0,"nox":null,"so2":null},"Philippines":{"year":2010,"co2":105800.0,"ghg":165000.0,"ch4":3000.0,"n2o":900.0,"nox":null,"so2":null},"Poland":{"year":2018,"co2":322117.89,"ghg":400491.25,"ch4":2426.76,"n2o":1827.96,"nox":789.4,"so2":1572.06},"Portugal":{"year":2018,"co2":55005.98,"ghg":71247.04,"ch4":537.33,"n2o":430.37,"nox":180.5,"so2":52.85},"Qatar":{"year":2014,"co2":108500.0,"ghg":124300.0,"ch4":1700.0,"n2o":300.0,"nox":null,"so2":null},"Republic of Korea":{"year":2018,"co2":637599.56,"ghg":693942.65,"ch4":970.71,"n2o":808.82,"nox":1187.32,"so2":629.44},"Romania":{"year":2018,"co2":67561.59,"ghg":100218.71,"ch4":913.4,"n2o":641.08,"nox":224.58,"so2":261.0},"Russian Federation":{"year":2018,"co2":1691360.43,"ghg":2220122.95,"ch4":5474.47,"n2o":2166.97,"nox":3148.68,"so2":3403.38},"Saudi Arabia":{"year":2018,"co2":612000.0,"ghg":682500.0,"ch4":2200.0,"n2o":400.0,"nox":null,"so2":null},"Serbia":{"year":2018,"co2":43440.0,"ghg":58900.0,"ch4":800.0,"n2o":400.0,"nox":null,"so2":null},"Singapore":{"year":2018,"co2":46600.0,"ghg":51300.0,"ch4":200.0,"n2o":200.0,"nox":null,"so2":null},"Slovakia":{"year":2018,"co2":33611.84,"ghg":43400.35,"ch4":296.43,"n2o":274.35,"nox":106.97,"so2":44.68},"Slovenia":{"year":2018,"co2":14396.35,"ghg":18584.23,"ch4":118.44,"n2o":126.58,"nox":58.26,"so2":8.46},"South Africa":{"year":2010,"co2":460300.0,"ghg":588600.0,"ch4":7800.0,"n2o":3200.0,"nox":null,"so2":null},"Spain":{"year":2018,"co2":253748.35,"ghg":339344.34,"ch4":2141.06,"n2o":1937.59,"nox":780.02,"so2":240.39},"Sudan":{"year":2000,"co2":10700.0,"ghg":75600.0,"ch4":2100.0,"n2o":600.0,"nox":null,"so2":null},"Sweden":{"year":2018,"co2":42386.29,"ghg":52344.76,"ch4":361.96,"n2o":351.87,"nox":182.35,"so2":34.93},"Switzerland":{"year":2018,"co2":35773.36,"ghg":46894.68,"ch4":283.0,"n2o":299.34,"nox":82.56,"so2":5.96},"Thailand":{"year":2013,"co2":277600.0,"ghg":372900.0,"ch4":5200.0,"n2o":1600.0,"nox":null,"so2":null},"Turkey":{"year":2018,"co2":362428.0,"ghg":520953.0,"ch4":3900.0,"n2o":1800.0,"nox":null,"so2":null},"Ukraine":{"year":2018,"co2":189200.0,"ghg":295200.0,"ch4":4600.0,"n2o":1400.0,"nox":null,"so2":null},"United Arab Emirates":{"year":2014,"co2":238000.0,"ghg":260200.0,"ch4":3200.0,"n2o":600.0,"nox":null,"so2":null},"United Kingdom of Great Britain and Northern Ireland":{"year":2018,"co2":354720.0,"ghg":456000.0,"ch4":3200.0,"n2o":2200.0,"nox":1200.0,"so2":200.0},"United States of America":{"year":2018,"co2":5424881.5,"ghg":6676649.62,"ch4":25378.29,"n2o":1458.15,"nox":8583.1,"so2":2480.97},"Uzbekistan":{"year":2010,"co2":120800.0,"ghg":193700.0,"ch4":3600.0,"n2o":1100.0,"nox":null,"so2":null},"Venezuela":{"year":2014,"co2":169900.0,"ghg":236100.0,"ch4":4300.0,"n2o":900.0,"nox":null,"so2":null},"Viet Nam":{"year":2014,"co2":190800.0,"ghg":291800.0,"ch4":5600.0,"n2o":2400.0,"nox":null,"so2":null},"Zimbabwe":{"year":1994,"co2":16014.37,"ghg":34813.21,"ch4":643.14,"n2o":201.08,"nox":88.86,"so2":35.4}};

const GLOBAL_SECTOR_PIE = {"Energy":31292227,"Industry":3905719,"Agriculture":6275083,"Waste":1404739};
const CO2_TREND = [
  {year:1990,value:17734976},{year:1994,value:21243578},{year:2000,value:19575309},
  {year:2005,value:23807339},{year:2010,value:27916943},{year:2015,value:15067077},{year:2018,value:13914825}
];

// ─── THEMES ──────────────────────────────────────────────────────────────────
const THEMES = {
  forest: {
    bg: "#080f0a",
    surface: "#0c1a0e",
    card: "#0f2416",
    border: "#1e4d28",
    accent: "#3ecf72",
    accentDim: "#1a6b3c",
    muted: "#4d8a60",
    text: "#d4f0dc",
    textDim: "#7aab88",
    palette: ["#1a6b3c","#2d9b5e","#52c97f","#80dfa0","#b4efc8","#3d8b5e","#6ab187","#0f4c28","#4caf7d","#a0e0b8"],
    warn: "#e07a5f",
    icon: "🌲",
    label: "Forests",
    gradient: "linear-gradient(135deg, #080f0a 0%, #0c2010 50%, #080f0a 100%)",
    headerGrad: "linear-gradient(135deg, #0a1a0c, #163d20, #0a1a0c)",
  },
  air: {
    bg: "#07080f",
    surface: "#0c0e1a",
    card: "#0d1020",
    border: "#1e2560",
    accent: "#4fa3e8",
    accentDim: "#1a3d6b",
    muted: "#4a6a9b",
    text: "#d0dcf0",
    textDim: "#7090b8",
    palette: ["#e85c3a","#f59c20","#4fa3e8","#a855f7","#22c5a0","#e84a8a","#ffd166","#06d6a0","#ef476f","#118ab2"],
    warn: "#e85c3a",
    icon: "🌫️",
    label: "Air & Climate",
    gradient: "linear-gradient(135deg, #07080f 0%, #0c0e20 50%, #07080f 100%)",
    headerGrad: "linear-gradient(135deg, #080a1a, #101428, #080a1a)",
  }
};

// ─── HELPERS ─────────────────────────────────────────────────────────────────
const fmt = (n) => n == null ? "—" : n >= 1e6 ? `${(n/1e6).toFixed(1)}M` : n >= 1e3 ? `${(n/1e3).toFixed(0)}K` : n?.toFixed(0);
const fmtFull = (n) => n?.toLocaleString(undefined, { maximumFractionDigits: 0 }) ?? "—";

const FOREST_YEARS = [1990,2000,2010,2015,2020];

// ─── FOREST SUB-DASHBOARD ─────────────────────────────────────────────────────
function ForestDashboard({ T }) {
  const [tab, setTab] = useState("overview");
  const [selectedCountries, setSelectedCountries] = useState(["Brazil","Russian Federation","Canada","China","Indonesia"]);
  const [search, setSearch] = useState("");
  const [showDrop, setShowDrop] = useState(false);

  const allCountries = FOREST_DATA.map(d => d.country).sort();
  const dropOptions = allCountries.filter(c => c.toLowerCase().includes(search.toLowerCase()) && !selectedCountries.includes(c)).slice(0, 8);

  const top10_2020 = useMemo(() =>
    [...FOREST_DATA].filter(d=>d.values[4]).sort((a,b)=>b.values[4]-a.values[4]).slice(0,10)
      .map(d=>({name: d.country.length>20?d.country.slice(0,18)+"…":d.country, value:d.values[4], fullName:d.country})),[]);

  const netChange = useMemo(() =>
    FOREST_DATA.filter(d=>d.values[0]&&d.values[4]).map(d=>({country:d.country,change:d.values[4]-d.values[0]})).sort((a,b)=>a.change-b.change),[]);
  const top5Loss = netChange.slice(0,5);
  const top5Gain = [...netChange].reverse().slice(0,5);

  const propBuckets = useMemo(()=>{
    const b={"0-10%":0,"10-25%":0,"25-50%":0,"50-75%":0,"75-100%":0};
    FOREST_DATA.forEach(d=>{
      if(d.proportion==null)return;
      if(d.proportion<10)b["0-10%"]++;
      else if(d.proportion<25)b["10-25%"]++;
      else if(d.proportion<50)b["25-50%"]++;
      else if(d.proportion<75)b["50-75%"]++;
      else b["75-100%"]++;
    });
    return Object.entries(b).map(([name,value])=>({name,value}));
  },[]);

  const trendData = useMemo(()=>FOREST_YEARS.map((y,i)=>{
    const pt={year:y};
    selectedCountries.forEach(c=>{const d=FOREST_DATA.find(r=>r.country===c);if(d)pt[c]=d.values[i];});
    return pt;
  }),[selectedCountries]);

  const globalTrend = useMemo(()=>FOREST_YEARS.map((y,i)=>({year:y,total:Math.round(FOREST_DATA.reduce((s,d)=>s+(d.values[i]||0),0))})),[]);
  const total2020 = Math.round(FOREST_DATA.reduce((s,d)=>s+(d.values[4]||0),0));
  const total1990 = Math.round(FOREST_DATA.reduce((s,d)=>s+(d.values[0]||0),0));
  const highProp = [...FOREST_DATA].filter(d=>d.proportion).sort((a,b)=>b.proportion-a.proportion)[0];

  const TABS = ["overview","trends","changes","explorer"];

  const cardStyle = {background:T.card,border:`1px solid ${T.border}`,borderRadius:12,padding:20};
  const ttStyle = {contentStyle:{background:T.surface,border:`1px solid ${T.border}`,borderRadius:8,color:T.text},itemStyle:{color:T.textDim}};

  return (
    <div>
      {/* Sub-tabs */}
      <div style={{display:"flex",gap:4,marginBottom:24}}>
        {TABS.map(t=>(
          <button key={t} onClick={()=>setTab(t)} style={{padding:"7px 18px",borderRadius:6,border:"none",cursor:"pointer",fontFamily:"Georgia,serif",fontSize:13,textTransform:"capitalize",background:tab===t?T.accentDim:"transparent",color:tab===t?T.accent:T.muted,fontWeight:tab===t?"bold":"normal",transition:"all 0.2s"}}>
            {t==="overview"?"📊 Overview":t==="trends"?"📈 Trends":t==="changes"?"↕️ Changes":"🔍 Explorer"}
          </button>
        ))}
      </div>

      {tab==="overview" && (
        <>
          <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14,marginBottom:22}}>
            {[
              {label:"Total Forest Area 2020",value:`${(total2020/1000).toFixed(0)}M km²`,icon:"🌍",bad:false},
              {label:"Net Change 1990→2020",value:`${total2020-total1990>0?"+":""}${fmtFull(total2020-total1990)} K km²`,icon:total2020>total1990?"📈":"📉",bad:total2020<total1990},
              {label:"Countries Tracked",value:"95+",icon:"🏳️",bad:false},
              {label:"Highest Forest Cover",value:highProp?.country.slice(0,16),icon:"🏆",sub:`${highProp?.proportion}%`,bad:false},
            ].map((c,i)=>(
              <div key={i} style={{...cardStyle,padding:"18px 20px"}}>
                <div style={{fontSize:26,marginBottom:8}}>{c.icon}</div>
                <div style={{fontSize:20,fontWeight:"bold",color:c.bad?T.warn:T.accent,marginBottom:4}}>{c.value}</div>
                <div style={{fontSize:10,color:T.muted,textTransform:"uppercase",letterSpacing:1}}>{c.label}</div>
                {c.sub&&<div style={{fontSize:11,color:T.textDim,marginTop:2}}>{c.sub} of land area</div>}
              </div>
            ))}
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1.5fr 1fr",gap:18,marginBottom:18}}>
            <div style={cardStyle}>
              <h3 style={{margin:"0 0 14px",color:T.accent,fontSize:14}}>🌐 Global Forest Area Trend</h3>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={globalTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke={T.border} />
                  <XAxis dataKey="year" stroke={T.muted} tick={{fill:T.textDim,fontSize:11}} />
                  <YAxis stroke={T.muted} tick={{fill:T.textDim,fontSize:10}} tickFormatter={v=>`${(v/1000).toFixed(0)}M`} />
                  <Tooltip {...ttStyle} formatter={v=>[`${fmtFull(v)} thousand km²`,"Total"]} />
                  <Line type="monotone" dataKey="total" stroke={T.accent} strokeWidth={3} dot={{fill:T.accent,r:4}} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div style={cardStyle}>
              <h3 style={{margin:"0 0 14px",color:T.accent,fontSize:14}}>🌿 Countries by Forest Cover %</h3>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={propBuckets} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={72} label={({name,value})=>`${name}:${value}`} labelLine={{stroke:T.accentDim}} fontSize={10}>
                    {propBuckets.map((_,i)=><Cell key={i} fill={T.palette[i*2%T.palette.length]} />)}
                  </Pie>
                  <Tooltip contentStyle={{background:T.surface,border:`1px solid ${T.border}`,color:T.text}} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div style={cardStyle}>
            <h3 style={{margin:"0 0 14px",color:T.accent,fontSize:14}}>🏅 Top 10 Largest Forest Nations (2020)</h3>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={top10_2020} layout="vertical" margin={{left:20}}>
                <CartesianGrid strokeDasharray="3 3" stroke={T.border} horizontal={false} />
                <XAxis type="number" stroke={T.muted} tick={{fill:T.textDim,fontSize:10}} tickFormatter={fmt} />
                <YAxis type="category" dataKey="name" width={155} stroke={T.muted} tick={{fill:T.text,fontSize:11}} />
                <Tooltip {...ttStyle} formatter={(v,n,p)=>[`${fmtFull(v)} thousand km²`,p.payload.fullName]} />
                <Bar dataKey="value" radius={[0,4,4,0]}>
                  {top10_2020.map((_,i)=><Cell key={i} fill={T.palette[i%T.palette.length]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </>
      )}

      {tab==="trends" && (
        <>
          <div style={{...cardStyle,marginBottom:18}}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14}}>
              <h3 style={{margin:0,color:T.accent,fontSize:14}}>📈 Forest Area Trend by Country</h3>
              <div style={{position:"relative"}}>
                <input value={search} onChange={e=>{setSearch(e.target.value);setShowDrop(true);}} onFocus={()=>setShowDrop(true)}
                  placeholder="Add country…" style={{background:T.surface,border:`1px solid ${T.border}`,borderRadius:6,padding:"6px 12px",color:T.text,fontSize:12,fontFamily:"Georgia,serif",width:160}} />
                {showDrop&&dropOptions.length>0&&(
                  <div style={{position:"absolute",top:"100%",right:0,background:T.card,border:`1px solid ${T.border}`,borderRadius:8,zIndex:10,width:210,maxHeight:180,overflowY:"auto"}}>
                    {dropOptions.map(c=>(
                      <div key={c} onClick={()=>{setSelectedCountries(p=>[...p,c]);setSearch("");setShowDrop(false);}}
                        style={{padding:"7px 14px",cursor:"pointer",fontSize:12,color:T.text,borderBottom:`1px solid ${T.border}`}}
                        onMouseEnter={e=>e.target.style.background=T.surface} onMouseLeave={e=>e.target.style.background="transparent"}>{c}</div>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:14}}>
              {selectedCountries.map((c,i)=>(
                <span key={c} style={{background:T.palette[i%T.palette.length]+"33",border:`1px solid ${T.palette[i%T.palette.length]}`,borderRadius:20,padding:"3px 12px",fontSize:11,color:T.text,display:"flex",alignItems:"center",gap:6}}>
                  {c}<span onClick={()=>setSelectedCountries(p=>p.filter(x=>x!==c))} style={{cursor:"pointer",opacity:0.7}}>✕</span>
                </span>
              ))}
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke={T.border} />
                <XAxis dataKey="year" stroke={T.muted} tick={{fill:T.textDim,fontSize:11}} />
                <YAxis stroke={T.muted} tick={{fill:T.textDim,fontSize:10}} tickFormatter={fmt} />
                <Tooltip contentStyle={{background:T.surface,border:`1px solid ${T.border}`,color:T.text}} formatter={v=>[`${fmtFull(v)} thousand km²`]} />
                <Legend wrapperStyle={{color:T.textDim,fontSize:11}} />
                {selectedCountries.map((c,i)=><Line key={c} type="monotone" dataKey={c} stroke={T.palette[i%T.palette.length]} strokeWidth={2.5} dot={{r:4}} connectNulls />)}
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div style={cardStyle}>
            <h3 style={{margin:"0 0 14px",color:T.accent,fontSize:14}}>📊 2020 Forest Area Comparison</h3>
            <ResponsiveContainer width="100%" height={230}>
              <BarChart data={selectedCountries.map(c=>{const d=FOREST_DATA.find(r=>r.country===c);return{name:c.length>18?c.slice(0,16)+"…":c,value:d?.values[4]||0};})}>
                <CartesianGrid strokeDasharray="3 3" stroke={T.border} />
                <XAxis dataKey="name" stroke={T.muted} tick={{fill:T.textDim,fontSize:11}} />
                <YAxis stroke={T.muted} tick={{fill:T.textDim,fontSize:10}} tickFormatter={fmt} />
                <Tooltip {...ttStyle} formatter={v=>[`${fmtFull(v)} thousand km²`,"Forest Area 2020"]} />
                <Bar dataKey="value" radius={[4,4,0,0]}>
                  {selectedCountries.map((_,i)=><Cell key={i} fill={T.palette[i%T.palette.length]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </>
      )}

      {tab==="changes" && (
        <>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18,marginBottom:18}}>
            <div style={cardStyle}>
              <h3 style={{margin:"0 0 14px",color:T.warn,fontSize:14}}>🔻 Greatest Forest Loss (1990–2020)</h3>
              {top5Loss.map((d,i)=>(
                <div key={i} style={{marginBottom:12}}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                    <span style={{fontSize:12,color:T.text}}>{d.country.length>30?d.country.slice(0,28)+"…":d.country}</span>
                    <span style={{fontSize:12,color:T.warn,fontWeight:"bold"}}>{fmtFull(Math.round(d.change))}</span>
                  </div>
                  <div style={{background:T.surface,borderRadius:4,height:7}}>
                    <div style={{height:"100%",background:T.warn,width:`${Math.abs(d.change)/Math.abs(top5Loss[0].change)*100}%`,borderRadius:4}} />
                  </div>
                </div>
              ))}
            </div>
            <div style={cardStyle}>
              <h3 style={{margin:"0 0 14px",color:T.accent,fontSize:14}}>🔺 Greatest Forest Gain (1990–2020)</h3>
              {top5Gain.map((d,i)=>(
                <div key={i} style={{marginBottom:12}}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                    <span style={{fontSize:12,color:T.text}}>{d.country}</span>
                    <span style={{fontSize:12,color:T.accent,fontWeight:"bold"}}>+{fmtFull(Math.round(d.change))}</span>
                  </div>
                  <div style={{background:T.surface,borderRadius:4,height:7}}>
                    <div style={{height:"100%",background:T.accent,width:`${d.change/top5Gain[0].change*100}%`,borderRadius:4}} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div style={cardStyle}>
            <h3 style={{margin:"0 0 14px",color:T.accent,fontSize:14}}>↕️ Net Change Leaders (1990–2020)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={[...top5Loss,...top5Gain.slice().reverse()].map(d=>({name:d.country.length>22?d.country.slice(0,20)+"…":d.country,change:Math.round(d.change),isLoss:d.change<0}))} layout="vertical" margin={{left:30}}>
                <CartesianGrid strokeDasharray="3 3" stroke={T.border} horizontal={false} />
                <XAxis type="number" stroke={T.muted} tick={{fill:T.textDim,fontSize:10}} tickFormatter={v=>v>=0?`+${fmt(v)}`:fmt(v)} />
                <YAxis type="category" dataKey="name" width={160} stroke={T.muted} tick={{fill:T.text,fontSize:11}} />
                <Tooltip {...ttStyle} formatter={v=>[`${v>0?"+":""}${fmtFull(v)} thousand km²`,"Net Change"]} />
                <Bar dataKey="change" radius={[0,4,4,0]}>
                  {[...top5Loss,...top5Gain.slice().reverse()].map((d,i)=><Cell key={i} fill={d.change<0?T.warn:T.accent} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </>
      )}

      {tab==="explorer" && (
        <div style={cardStyle}>
          <h3 style={{margin:"0 0 6px",color:T.accent,fontSize:14}}>🔍 All Countries — Forest Data</h3>
          <p style={{margin:"0 0 14px",color:T.muted,fontSize:11}}>Sorted by 2020 forest area · areas in thousand km²</p>
          <div style={{overflowX:"auto",maxHeight:480,overflowY:"auto"}}>
            <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
              <thead style={{position:"sticky",top:0,background:T.card}}>
                <tr style={{borderBottom:`1px solid ${T.border}`}}>
                  {["#","Country","1990","2000","2010","2015","2020","Cover %","Trend"].map(h=>(
                    <th key={h} style={{padding:"8px 10px",textAlign:"left",color:T.accent,fontWeight:"bold",whiteSpace:"nowrap"}}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[...FOREST_DATA].filter(d=>d.values[4]).sort((a,b)=>b.values[4]-a.values[4]).map((d,i)=>{
                  const change=d.values[0]?d.values[4]-d.values[0]:null;
                  const trend=change===null?"–":change>100?"▲":change<-100?"▼":"→";
                  const tc=change>100?T.accent:change<-100?T.warn:T.muted;
                  return(
                    <tr key={d.country} style={{borderBottom:`1px solid ${T.border}`,background:i%2===0?"transparent":T.surface+"88"}}>
                      <td style={{padding:"6px 10px",color:T.muted}}>{i+1}</td>
                      <td style={{padding:"6px 10px",color:T.text,fontWeight:i<10?"bold":"normal"}}>{d.country}</td>
                      {d.values.map((v,vi)=><td key={vi} style={{padding:"6px 10px",color:T.textDim,textAlign:"right"}}>{v?fmtFull(v):"–"}</td>)}
                      <td style={{padding:"6px 10px",color:T.muted,textAlign:"right"}}>{d.proportion?`${d.proportion}%`:"–"}</td>
                      <td style={{padding:"6px 10px",color:tc,textAlign:"center",fontSize:14}}>{trend}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── AIR & CLIMATE SUB-DASHBOARD ──────────────────────────────────────────────
function AirDashboard({ T }) {
  const [tab, setTab] = useState("overview");
  const [selectedCountries, setSelectedCountries] = useState(["China","United States of America","Russian Federation","India","Germany"]);
  const [search, setSearch] = useState("");
  const [showDrop, setShowDrop] = useState(false);

  const allCountries = Object.keys(GAS_ALL).sort();
  const dropOptions = allCountries.filter(c=>c.toLowerCase().includes(search.toLowerCase())&&!selectedCountries.includes(c)).slice(0,8);

  const cardStyle = {background:T.card,border:`1px solid ${T.border}`,borderRadius:12,padding:20};
  const ttStyle = {contentStyle:{background:T.surface,border:`1px solid ${T.border}`,borderRadius:8,color:T.text}};

  const totalGHG = TOP15_SECTOR.reduce((s,d)=>s+d.total,0);
  const topEmitter = TOP15_SECTOR[0];
  const sectorPieData = Object.entries(GLOBAL_SECTOR_PIE).map(([name,value])=>({name,value}));

  // Sector stacked bar (top 10)
  const sectorBar = TOP15_SECTOR.slice(0,10).map(d=>({
    name: d.country.length>18?d.country.slice(0,16)+"…":d.country,
    Energy: Math.round(d.energy/1000),
    Industry: Math.round(d.industry/1000),
    Agriculture: Math.round(d.agriculture/1000),
    Waste: Math.round(d.waste/1000),
  }));

  // Gas comparison for selected countries
  const gasBar = selectedCountries.map(c=>{
    const g=GAS_ALL[c];
    return {name:c.length>18?c.slice(0,16)+"…":c,CO2:g?.co2?Math.round(g.co2/1000):null,CH4:g?.ch4?Math.round(g.ch4):null,N2O:g?.n2o?Math.round(g.n2o):null};
  }).filter(d=>d.CO2||d.CH4);

  // Sector radar for selected country
  const radarCountry = TOP15_SECTOR.find(d=>d.country===selectedCountries[0])||TOP15_SECTOR[0];
  const radarData = [
    {sector:"Energy",value:radarCountry.energy_pct},
    {sector:"Industry",value:radarCountry.industry_pct},
    {sector:"Agriculture",value:radarCountry.agri_pct},
    {sector:"Waste",value:radarCountry.waste_pct},
    {sector:"Transport",value:radarCountry.energy_pct>0?Math.round(radarCountry.transport/radarCountry.total*100):0},
  ];

  // Bubble: co2 vs ghg
  const bubbleData = Object.entries(GAS_ALL)
    .filter(([,g])=>g.co2&&g.ghg&&g.co2>5000)
    .map(([c,g])=>({name:c,co2:Math.round(g.co2/1000),ghg:Math.round(g.ghg/1000),ch4:g.ch4||0}))
    .sort((a,b)=>b.ghg-a.ghg).slice(0,30);

  const TABS = ["overview","sectors","gases","explorer"];

  return (
    <div>
      <div style={{display:"flex",gap:4,marginBottom:24}}>
        {TABS.map(t=>(
          <button key={t} onClick={()=>setTab(t)} style={{padding:"7px 18px",borderRadius:6,border:"none",cursor:"pointer",fontFamily:"Georgia,serif",fontSize:13,textTransform:"capitalize",background:tab===t?T.accentDim:"transparent",color:tab===t?T.accent:T.muted,fontWeight:tab===t?"bold":"normal",transition:"all 0.2s"}}>
            {t==="overview"?"📊 Overview":t==="sectors"?"🏭 Sectors":t==="gases"?"🧪 Gases":"🔍 Explorer"}
          </button>
        ))}
      </div>

      {tab==="overview" && (
        <>
          <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14,marginBottom:22}}>
            {[
              {label:"Top Emitter",value:topEmitter.country.split(" ")[0],sub:`${fmt(topEmitter.total)} kt CO₂eq`,icon:"🔥"},
              {label:"Countries in Dataset",value:"192",sub:"with sector data",icon:"🌐"},
              {label:"Energy Share (Global)",value:`${Math.round(GLOBAL_SECTOR_PIE.Energy/(GLOBAL_SECTOR_PIE.Energy+GLOBAL_SECTOR_PIE.Industry+GLOBAL_SECTOR_PIE.Agriculture+GLOBAL_SECTOR_PIE.Waste)*100)}%`,sub:"of total GHG",icon:"⚡"},
              {label:"Agriculture Share",value:`${Math.round(GLOBAL_SECTOR_PIE.Agriculture/(GLOBAL_SECTOR_PIE.Energy+GLOBAL_SECTOR_PIE.Industry+GLOBAL_SECTOR_PIE.Agriculture+GLOBAL_SECTOR_PIE.Waste)*100)}%`,sub:"of total GHG",icon:"🌾"},
            ].map((c,i)=>(
              <div key={i} style={{...cardStyle,padding:"18px 20px"}}>
                <div style={{fontSize:26,marginBottom:8}}>{c.icon}</div>
                <div style={{fontSize:20,fontWeight:"bold",color:T.accent,marginBottom:4}}>{c.value}</div>
                <div style={{fontSize:10,color:T.muted,textTransform:"uppercase",letterSpacing:1}}>{c.label}</div>
                <div style={{fontSize:11,color:T.textDim,marginTop:2}}>{c.sub}</div>
              </div>
            ))}
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1.4fr 1fr",gap:18,marginBottom:18}}>
            <div style={cardStyle}>
              <h3 style={{margin:"0 0 14px",color:T.accent,fontSize:14}}>🏭 Top 10 GHG Emitters — Sector Breakdown</h3>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={sectorBar} layout="vertical" margin={{left:10}}>
                  <CartesianGrid strokeDasharray="3 3" stroke={T.border} horizontal={false} />
                  <XAxis type="number" stroke={T.muted} tick={{fill:T.textDim,fontSize:10}} tickFormatter={v=>`${v}K`} />
                  <YAxis type="category" dataKey="name" width={140} stroke={T.muted} tick={{fill:T.text,fontSize:11}} />
                  <Tooltip {...ttStyle} formatter={v=>[`${fmtFull(v*1000)} kt CO₂eq`]} />
                  <Legend wrapperStyle={{fontSize:11,color:T.textDim}} />
                  <Bar dataKey="Energy" stackId="a" fill={T.palette[2]} />
                  <Bar dataKey="Industry" stackId="a" fill={T.palette[0]} />
                  <Bar dataKey="Agriculture" stackId="a" fill={T.palette[4]} />
                  <Bar dataKey="Waste" stackId="a" fill={T.palette[1]} radius={[0,3,3,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div style={cardStyle}>
              <h3 style={{margin:"0 0 14px",color:T.accent,fontSize:14}}>🌍 Global Emissions by Sector</h3>
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie data={sectorPieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} innerRadius={40}
                    label={({name,percent})=>`${name} ${(percent*100).toFixed(0)}%`} labelLine={{stroke:T.accentDim}} fontSize={11}>
                    {sectorPieData.map((_,i)=><Cell key={i} fill={T.palette[i]} />)}
                  </Pie>
                  <Tooltip {...ttStyle} formatter={v=>[`${fmt(v)} kt CO₂eq`]} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div style={cardStyle}>
            <h3 style={{margin:"0 0 14px",color:T.accent,fontSize:14}}>📡 CO₂ vs Total GHG — Country Bubble View</h3>
            <ResponsiveContainer width="100%" height={220}>
              <ScatterChart margin={{left:10,right:10}}>
                <CartesianGrid strokeDasharray="3 3" stroke={T.border} />
                <XAxis dataKey="co2" name="CO₂" stroke={T.muted} tick={{fill:T.textDim,fontSize:10}} tickFormatter={fmt} label={{value:"CO₂ (kt)",position:"insideBottom",offset:-5,fill:T.muted,fontSize:11}} />
                <YAxis dataKey="ghg" name="GHG" stroke={T.muted} tick={{fill:T.textDim,fontSize:10}} tickFormatter={fmt} />
                <ZAxis dataKey="ch4" range={[30,400]} />
                <Tooltip {...ttStyle} cursor={{strokeDasharray:"3 3"}} content={({payload})=>{
                  if(!payload?.length)return null;
                  const d=payload[0]?.payload;
                  return(<div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:8,padding:"8px 12px",fontSize:12}}>
                    <div style={{color:T.accent,fontWeight:"bold",marginBottom:4}}>{d?.name}</div>
                    <div style={{color:T.text}}>CO₂: {fmtFull(d?.co2)} kt</div>
                    <div style={{color:T.text}}>GHG: {fmtFull(d?.ghg)} kt</div>
                  </div>);
                }} />
                <Scatter data={bubbleData} fill={T.accent} fillOpacity={0.7} />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </>
      )}

      {tab==="sectors" && (
        <>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18,marginBottom:18}}>
            <div style={cardStyle}>
              <h3 style={{margin:"0 0 14px",color:T.accent,fontSize:14}}>⚡ Energy vs Agriculture Dominance</h3>
              <ResponsiveContainer width="100%" height={280}>
                <ScatterChart margin={{left:10,right:10}}>
                  <CartesianGrid strokeDasharray="3 3" stroke={T.border} />
                  <XAxis dataKey="energy_pct" name="Energy %" stroke={T.muted} tick={{fill:T.textDim,fontSize:10}} label={{value:"Energy % of Total GHG",position:"insideBottom",offset:-5,fill:T.muted,fontSize:10}} />
                  <YAxis dataKey="agri_pct" name="Agriculture %" stroke={T.muted} tick={{fill:T.textDim,fontSize:10}} label={{value:"Agri %",angle:-90,position:"insideLeft",fill:T.muted,fontSize:10}} />
                  <Tooltip {...ttStyle} content={({payload})=>{
                    if(!payload?.length)return null;
                    const d=payload[0]?.payload;
                    return(<div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:8,padding:"8px 12px",fontSize:12}}>
                      <div style={{color:T.accent,fontWeight:"bold"}}>{d?.country}</div>
                      <div style={{color:T.text}}>Energy: {d?.energy_pct}%</div>
                      <div style={{color:T.text}}>Agriculture: {d?.agri_pct}%</div>
                    </div>);
                  }} />
                  <Scatter data={TOP15_SECTOR} fill={T.palette[2]} fillOpacity={0.8} />
                </ScatterChart>
              </ResponsiveContainer>
            </div>
            <div style={cardStyle}>
              <h3 style={{margin:"0 0 4px",color:T.accent,fontSize:14}}>🎯 Sector Profile — {radarCountry.country.split(" ")[0]}</h3>
              <p style={{margin:"0 0 8px",color:T.muted,fontSize:11}}>% share of total GHG</p>
              <ResponsiveContainer width="100%" height={260}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke={T.border} />
                  <PolarAngleAxis dataKey="sector" tick={{fill:T.textDim,fontSize:11}} />
                  <Radar dataKey="value" stroke={T.accent} fill={T.accent} fillOpacity={0.25} />
                  <Tooltip {...ttStyle} formatter={v=>[`${v}%`,"Share"]} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div style={cardStyle}>
            <h3 style={{margin:"0 0 14px",color:T.accent,fontSize:14}}>🏭 Per-Country Sector Breakdown (Top 14)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={TOP15_SECTOR.slice(0,14).map(d=>({
                name:d.country.length>14?d.country.slice(0,13)+"…":d.country,
                Energy:d.energy_pct,Industry:d.industry_pct,Agriculture:d.agri_pct,Waste:d.waste_pct
              }))}>
                <CartesianGrid strokeDasharray="3 3" stroke={T.border} />
                <XAxis dataKey="name" stroke={T.muted} tick={{fill:T.textDim,fontSize:10}} />
                <YAxis stroke={T.muted} tick={{fill:T.textDim,fontSize:10}} tickFormatter={v=>`${v}%`} />
                <Tooltip {...ttStyle} formatter={v=>[`${v}%`]} />
                <Legend wrapperStyle={{fontSize:11,color:T.textDim}} />
                <Bar dataKey="Energy" stackId="a" fill={T.palette[2]} />
                <Bar dataKey="Industry" stackId="a" fill={T.palette[0]} />
                <Bar dataKey="Agriculture" stackId="a" fill={T.palette[4]} />
                <Bar dataKey="Waste" stackId="a" fill={T.palette[1]} radius={[3,3,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </>
      )}

      {tab==="gases" && (
        <>
          <div style={{...cardStyle,marginBottom:18}}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14}}>
              <h3 style={{margin:0,color:T.accent,fontSize:14}}>🧪 Gas Emissions Comparison</h3>
              <div style={{position:"relative"}}>
                <input value={search} onChange={e=>{setSearch(e.target.value);setShowDrop(true);}} onFocus={()=>setShowDrop(true)}
                  placeholder="Add country…" style={{background:T.surface,border:`1px solid ${T.border}`,borderRadius:6,padding:"6px 12px",color:T.text,fontSize:12,fontFamily:"Georgia,serif",width:160}} />
                {showDrop&&dropOptions.length>0&&(
                  <div style={{position:"absolute",top:"100%",right:0,background:T.card,border:`1px solid ${T.border}`,borderRadius:8,zIndex:10,width:210,maxHeight:180,overflowY:"auto"}}>
                    {dropOptions.map(c=>(
                      <div key={c} onClick={()=>{setSelectedCountries(p=>[...p,c]);setSearch("");setShowDrop(false);}}
                        style={{padding:"7px 14px",cursor:"pointer",fontSize:12,color:T.text,borderBottom:`1px solid ${T.border}`}}
                        onMouseEnter={e=>e.target.style.background=T.surface} onMouseLeave={e=>e.target.style.background="transparent"}>{c}</div>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:14}}>
              {selectedCountries.map((c,i)=>(
                <span key={c} style={{background:T.palette[i%T.palette.length]+"33",border:`1px solid ${T.palette[i%T.palette.length]}`,borderRadius:20,padding:"3px 12px",fontSize:11,color:T.text,display:"flex",alignItems:"center",gap:6}}>
                  {c}<span onClick={()=>setSelectedCountries(p=>p.filter(x=>x!==c))} style={{cursor:"pointer",opacity:0.7}}>✕</span>
                </span>
              ))}
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={gasBar}>
                <CartesianGrid strokeDasharray="3 3" stroke={T.border} />
                <XAxis dataKey="name" stroke={T.muted} tick={{fill:T.textDim,fontSize:11}} />
                <YAxis stroke={T.muted} tick={{fill:T.textDim,fontSize:10}} tickFormatter={fmt} />
                <Tooltip {...ttStyle} formatter={v=>[`${fmtFull(v)} kt`]} />
                <Legend wrapperStyle={{fontSize:11,color:T.textDim}} />
                <Bar dataKey="CO2" name="CO₂ (kt, /1000)" fill={T.palette[0]} radius={[3,3,0,0]} />
                <Bar dataKey="CH4" name="CH₄ (kt)" fill={T.palette[2]} radius={[3,3,0,0]} />
                <Bar dataKey="N2O" name="N₂O (kt)" fill={T.palette[4]} radius={[3,3,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div style={cardStyle}>
            <h3 style={{margin:"0 0 4px",color:T.accent,fontSize:14}}>📡 CO₂ Global Aggregated Trend</h3>
            <p style={{margin:"0 0 14px",color:T.muted,fontSize:11}}>Sum of CO₂ across reporting countries for selected benchmark years</p>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={CO2_TREND}>
                <CartesianGrid strokeDasharray="3 3" stroke={T.border} />
                <XAxis dataKey="year" stroke={T.muted} tick={{fill:T.textDim,fontSize:11}} />
                <YAxis stroke={T.muted} tick={{fill:T.textDim,fontSize:10}} tickFormatter={v=>`${(v/1e6).toFixed(1)}M`} />
                <Tooltip {...ttStyle} formatter={v=>[`${fmtFull(v)} kt CO₂`,"Aggregate CO₂"]} />
                <Line type="monotone" dataKey="value" stroke={T.warn} strokeWidth={3} dot={{fill:T.warn,r:5}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </>
      )}

      {tab==="explorer" && (
        <div style={cardStyle}>
          <h3 style={{margin:"0 0 6px",color:T.accent,fontSize:14}}>🔍 All Countries — Gas Emissions (Latest Available Year)</h3>
          <p style={{margin:"0 0 14px",color:T.muted,fontSize:11}}>Sorted by GHG · All values in thousand tonnes CO₂ equivalent</p>
          <div style={{overflowX:"auto",maxHeight:480,overflowY:"auto"}}>
            <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
              <thead style={{position:"sticky",top:0,background:T.card}}>
                <tr style={{borderBottom:`1px solid ${T.border}`}}>
                  {["#","Country","Year","CO₂","GHG","CH₄","N₂O","NOₓ","SO₂"].map(h=>(
                    <th key={h} style={{padding:"8px 10px",textAlign:"left",color:T.accent,fontWeight:"bold",whiteSpace:"nowrap"}}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {Object.entries(GAS_ALL).sort((a,b)=>(b[1].ghg||0)-(a[1].ghg||0)).map(([country,g],i)=>(
                  <tr key={country} style={{borderBottom:`1px solid ${T.border}`,background:i%2===0?"transparent":T.surface+"88"}}>
                    <td style={{padding:"6px 10px",color:T.muted}}>{i+1}</td>
                    <td style={{padding:"6px 10px",color:T.text,fontWeight:i<10?"bold":"normal"}}>{country}</td>
                    <td style={{padding:"6px 10px",color:T.muted}}>{g.year}</td>
                    {[g.co2,g.ghg,g.ch4,g.n2o,g.nox,g.so2].map((v,vi)=>(
                      <td key={vi} style={{padding:"6px 10px",color:T.textDim,textAlign:"right"}}>{v?fmtFull(Math.round(v)):"–"}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function EnvironmentalDashboard() {
  const [category, setCategory] = useState(null); // null = landing

  const T = category ? THEMES[category] : THEMES.forest;

  const CATEGORIES = [
    { id: "forest", icon: "🌲", label: "Forests", desc: "Forest area, cover %, gains & losses across 236 countries (1990–2020)", color: THEMES.forest.accent, bg: THEMES.forest.card, border: THEMES.forest.border },
    { id: "air", icon: "🌫️", label: "Air & Climate", desc: "GHG emissions, sector breakdown, CO₂, CH₄, N₂O across 192 countries", color: THEMES.air.accent, bg: THEMES.air.card, border: THEMES.air.border },
  ];

  if (!category) {
    return (
      <div style={{ minHeight: "100vh", background: "#060810", fontFamily: "Georgia, 'Times New Roman', serif", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 40 }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🌍</div>
          <h1 style={{ margin: "0 0 12px", fontSize: 36, fontWeight: "bold", color: "#e8eef8", letterSpacing: 1 }}>Environmental Intelligence</h1>
          <p style={{ margin: 0, fontSize: 15, color: "#6a7a9a", letterSpacing: 2, textTransform: "uppercase" }}>Global Data Dashboard</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28, maxWidth: 700, width: "100%" }}>
          {CATEGORIES.map(cat => (
            <button key={cat.id} onClick={() => setCategory(cat.id)}
              style={{ background: cat.bg, border: `2px solid ${cat.border}`, borderRadius: 16, padding: "36px 28px", cursor: "pointer", textAlign: "left", transition: "all 0.25s", fontFamily: "Georgia, serif" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = cat.color; e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 12px 40px ${cat.color}22`; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = cat.border; e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}>
              <div style={{ fontSize: 44, marginBottom: 16 }}>{cat.icon}</div>
              <div style={{ fontSize: 22, fontWeight: "bold", color: cat.color, marginBottom: 10 }}>{cat.label}</div>
              <div style={{ fontSize: 13, color: "#6a7a9a", lineHeight: 1.6 }}>{cat.desc}</div>
              <div style={{ marginTop: 20, fontSize: 12, color: cat.color, fontWeight: "bold", letterSpacing: 1 }}>EXPLORE →</div>
            </button>
          ))}
        </div>
        <p style={{ marginTop: 48, color: "#3a4a5a", fontSize: 12, letterSpacing: 1 }}>Select a category to begin exploring</p>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: T.bg, fontFamily: "Georgia, 'Times New Roman', serif", color: T.text }}>
      {/* Header */}
      <div style={{ background: T.headerGrad, borderBottom: `1px solid ${T.border}`, padding: "22px 32px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ fontSize: 32 }}>{T.icon}</div>
            <div>
              <h1 style={{ margin: 0, fontSize: 24, fontWeight: "bold", color: T.accent, letterSpacing: 1 }}>
                Environmental Intelligence — {T.label}
              </h1>
              <p style={{ margin: 0, fontSize: 11, color: T.muted, letterSpacing: 2, textTransform: "uppercase" }}>
                {category === "forest" ? "Global Forest Resources · 236 Countries · 1990–2020" : "GHG Emissions · 192 Countries · Sector & Gas Breakdown"}
              </p>
            </div>
          </div>
          {/* Category switcher */}
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            {CATEGORIES.map(cat => (
              <button key={cat.id} onClick={() => setCategory(cat.id)}
                style={{ padding: "8px 18px", borderRadius: 20, border: `1px solid ${category === cat.id ? THEMES[cat.id].accent : THEMES[cat.id].border}`, background: category === cat.id ? THEMES[cat.id].accentDim : "transparent", color: category === cat.id ? THEMES[cat.id].accent : "#6a7a9a", cursor: "pointer", fontFamily: "Georgia,serif", fontSize: 12, fontWeight: category === cat.id ? "bold" : "normal", transition: "all 0.2s" }}>
                {cat.icon} {cat.label}
              </button>
            ))}
            <button onClick={() => setCategory(null)}
              style={{ padding: "8px 14px", borderRadius: 20, border: "1px solid #2a3a4a", background: "transparent", color: "#4a6a8a", cursor: "pointer", fontFamily: "Georgia,serif", fontSize: 12 }}>
              ← Home
            </button>
          </div>
        </div>
      </div>

      <div style={{ padding: "24px 32px" }}>
        {category === "forest" && <ForestDashboard T={T} />}
        {category === "air" && <AirDashboard T={T} />}
      </div>

      <div style={{ textAlign: "center", padding: "14px", color: T.border, fontSize: 11 }}>
        {category === "forest" ? "Data: FAO Global Forest Resources Assessment · Areas in thousand km²" : "Data: UNFCCC / World Bank GHG Inventory · Emissions in thousand tonnes CO₂ equivalent"}
      </div>
    </div>
  );
}
