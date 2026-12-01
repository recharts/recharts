import{R as t}from"./iframe-_edrTKo7.js";import{g as y}from"./utils-ePvtT4un.js";import{Y as m}from"./YAxisArgs-I2w3cHIn.js";import{Y as s}from"./YAxis-DevdFCaj.js";import{R as h}from"./zIndexSlice-CY3VzQSB.js";import{L as A}from"./LineChart-BqqTKrmR.js";import{c as w}from"./Coordinate-geWwP0Ct.js";import{C as x}from"./CartesianGrid-BWKX9rjc.js";import{X as f}from"./XAxis-BzyJJJcB.js";import{L as E}from"./Legend-9U1zvKcb.js";import{L as i}from"./Line-Ds9T5NA9.js";import{T as v}from"./Tooltip-DqRPgL1Z.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D5wU5R1X.js";import"./get-CjriyByo.js";import"./Label-C3gg6IX0.js";import"./Text-BVXPpqb-.js";import"./ZIndexLayer-DrZ_hTPq.js";import"./index-CzOP-yrG.js";import"./index-SVtwDsGa.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DX0nC5Da.js";import"./redux-toolkit.esm-DG8fPjoI.js";import"./axisSelectors-hL14Rc6a.js";import"./diverging-CUcZ0OFm.js";import"./CartesianAxis-DdUgF-Fs.js";import"./Layer-DjLdTxe5.js";import"./types-CmeI-AS8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Bgkkj0Eo.js";import"./index-BiI984_a.js";import"./index-BSkVJan1.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-CWOoipnq.js";import"./index-DH32WBOU.js";import"./fillDefinitions-CqZrwjM2.js";import"./CartesianChart-BhARzeBg.js";import"./chartDataContext-DkP3BqKL.js";import"./CategoricalChart-V8psX928.js";import"./Symbols-C0J6xNmi.js";import"./symbol-D2i6Ibgb.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DWhMk_2z.js";import"./uniqBy-B7qa-xJ6.js";import"./iteratee-lgyAkCig.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-Bfcsa0tj.js";import"./Curve-B9ZkGiZ2.js";import"./step-F0oGY-UO.js";import"./dataEntryStyles-Bdzhhwkz.js";import"./ActivePoints-R3dw3pQw.js";import"./Dot-DwvdcTfe.js";import"./activeStyles-gBpV9a92.js";import"./useAnimationId-BKW7o6wV.js";import"./ErrorBarContext-QQ7M9WvC.js";import"./SetGraphicalItem-DwS6UZko.js";import"./ActiveShapeUtils-BkFKfXEe.js";import"./useEffectiveDataKey-AoLjMwr0.js";import"./Cross-C6BtrKUB.js";import"./Rectangle-ZHWOC6D5.js";import"./util-Dxo8gN5i.js";import"./Sector-DphuxndL.js";const Ot={component:s,argTypes:m},b=r=>{if(r==="auto"||typeof r=="number")return r;const a=parseInt(r,10);return Number.isNaN(a)?120:a},o={render:r=>{const a=b(r.width);return t.createElement(h,{width:"100%",height:500},t.createElement(A,{width:600,height:300,data:w},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,null),t.createElement(s,{...r,width:a}),t.createElement(E,null),t.createElement(i,{dataKey:"y"}),t.createElement(v,null)))},args:{...y(m),dataKey:"pv",domain:[0,300],type:"number",allowDataOverflow:!0,tickMargin:20,angle:45,width:"120",label:{value:"The Axis Label",position:"center",angle:90}}},L=r=>{const{x:a,y:k,payload:C,padding:e}=r;return t.createElement("g",{transform:`translate(${a},${k})`},t.createElement("text",{x:0,y:0,dy:5,textAnchor:"end",fill:"#666",fontSize:"12"},C.value),e&&typeof e=="object"&&"top"in e&&t.createElement("text",{x:-5,y:0,dy:5,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},"T:",e.top," B:",e.bottom),e&&typeof e=="object"&&"top"in e&&e.top>10&&t.createElement("circle",{cx:-30,cy:0,r:3,fill:"#e74c3c",opacity:.7}),e&&typeof e=="string"&&t.createElement("text",{x:-5,y:0,dy:15,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},e))},n={render:r=>{const a=[{category:"Product A",value:400,target:450},{category:"Product B",value:300,target:350},{category:"Product C",value:200,target:250},{category:"Product D",value:278,target:300},{category:"Product E",value:189,target:220}];return t.createElement(h,{width:"100%",height:500},t.createElement(A,{data:a},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,{dataKey:"category"}),t.createElement(s,{...r,tick:t.createElement(L,null),width:100}),t.createElement(i,{type:"monotone",dataKey:"value",stroke:"#3498db",name:"Actual"}),t.createElement(i,{type:"monotone",dataKey:"target",stroke:"#e74c3c",strokeDasharray:"5 5",name:"Target"}),t.createElement(v,null),t.createElement(E,null)))},args:{...y(m),padding:{top:25,bottom:35},width:100,tickMargin:10}},jt=["API","YAxisCustomTickWithPadding"];var p,c,l;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: (args: Args) => {
    const width = getWidth(args.width);
    return <ResponsiveContainer width="100%" height={500}>
        <LineChart width={600} height={300} data={coordinateWithValueData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis />
          <YAxis {...args} width={width} />
          <Legend />
          <Line dataKey="y" />
          <Tooltip />
        </LineChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(YAxisArgs),
    dataKey: 'pv',
    domain: [0, 300],
    type: 'number',
    allowDataOverflow: true,
    tickMargin: 20,
    angle: 45,
    width: '120',
    label: {
      value: 'The Axis Label',
      position: 'center',
      angle: 90
    }
  }
}`,...(l=(c=o.parameters)==null?void 0:c.docs)==null?void 0:l.source}}};var d,g,u;n.parameters={...n.parameters,docs:{...(d=n.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: (args: Args) => {
    const sampleData = [{
      category: 'Product A',
      value: 400,
      target: 450
    }, {
      category: 'Product B',
      value: 300,
      target: 350
    }, {
      category: 'Product C',
      value: 200,
      target: 250
    }, {
      category: 'Product D',
      value: 278,
      target: 300
    }, {
      category: 'Product E',
      value: 189,
      target: 220
    }];
    return <ResponsiveContainer width="100%" height={500}>
        <LineChart data={sampleData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="category" />
          <YAxis {...args} tick={<CustomYAxisTickWithPadding />} width={100} />
          <Line type="monotone" dataKey="value" stroke="#3498db" name="Actual" />
          <Line type="monotone" dataKey="target" stroke="#e74c3c" strokeDasharray="5 5" name="Target" />
          <Tooltip />
          <Legend />
        </LineChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(YAxisArgs),
    padding: {
      top: 25,
      bottom: 35
    },
    width: 100,
    tickMargin: 10
  }
}`,...(u=(g=n.parameters)==null?void 0:g.docs)==null?void 0:u.source}}};export{o as API,n as YAxisCustomTickWithPadding,jt as __namedExportsOrder,Ot as default};
